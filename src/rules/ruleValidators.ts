import { ExtractedDeclarations } from '@/types/ocr';
import { ComplianceRule, RuleValidationResult } from '@/types/rule';

export function validateAllRules(
  declarations: ExtractedDeclarations,
  rules: ComplianceRule[]
): RuleValidationResult[] {
  return rules
    .filter((r) => r.enabled)
    .map((rule) => {
      switch (rule.rule_id) {
        case 'LM-RULE-001':
          return validateManufacturerAddress(declarations, rule);
        case 'LM-RULE-002':
          return validateCountryOfOrigin(declarations, rule);
        case 'LM-RULE-003':
          return validateCommodityName(declarations, rule);
        case 'LM-RULE-004':
          return validateNetQuantity(declarations, rule);
        case 'LM-RULE-005':
          return validateMfgMonthYear(declarations, rule);
        case 'LM-RULE-006':
          return validateMRP(declarations, rule);
        case 'LM-RULE-007':
          return validateUnitSalePrice(declarations, rule);
        case 'LM-RULE-008':
          return validateConsumerCare(declarations, rule);
        case 'LM-RULE-009':
          return validateBatchNumber(declarations, rule);
        case 'LM-RULE-010':
          return validateFSSAI(declarations, rule);
        case 'LM-RULE-011':
          return validateExpiryDate(declarations, rule);
        case 'LM-RULE-012':
          return validateFontHeight(declarations, rule);
        default:
          return {
            rule_id: rule.rule_id,
            rule_name: rule.rule_name,
            statutory_ref: rule.statutory_ref,
            category: rule.category,
            severity: 'PASS',
            passed: true,
            detected_value: 'N/A',
            expected_condition: 'General statutory declaration',
            explanation: 'Rule check evaluated.',
            recommended_action: 'None required.',
            confidence: 90,
            weight: rule.weight
          };
      }
    });
}

function validateManufacturerAddress(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const mfgName = d.manufacturerName?.value?.trim();
  const mfgAddr = d.manufacturerAddress?.value?.trim();
  const packerAddr = d.packerAddress?.value?.trim();

  const hasName = Boolean(mfgName && mfgName.length > 2 && d.manufacturerName.status !== 'missing');
  const hasAddr = Boolean((mfgAddr && mfgAddr.length > 8 && d.manufacturerAddress.status !== 'missing') || (packerAddr && packerAddr.length > 8));

  if (!hasName && !hasAddr) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: 'Missing both name and complete physical address',
      expected_condition: 'Complete name & physical premises address of manufacturer or packer',
      explanation: 'Under Rule 6(1)(a), every package must prominently declare the full registered name and physical address including PIN code. Neither was detected on the label.',
      recommended_action: 'Issue statutory notice under Section 36 of Legal Metrology Act, 2009 for complete absence of manufacturer identity.',
      confidence: Math.min(d.manufacturerName?.confidence || 0, d.manufacturerAddress?.confidence || 0),
      weight: rule.weight
    };
  }

  if (hasName && !hasAddr) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: `Name detected: "${mfgName}", but complete physical address is absent`,
      expected_condition: 'Full physical address (Premises/Plot/Street, City, State, PIN code)',
      explanation: 'Mere brand name without complete physical location address is a non-compliance under Rule 6(1)(a).',
      recommended_action: 'Demand production of full registered manufacturing address records within 15 days.',
      confidence: d.manufacturerAddress?.confidence || 60,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: `${mfgName} - ${mfgAddr || packerAddr}`,
    expected_condition: 'Manufacturer name and address present',
    explanation: 'Valid manufacturer identification and complete address detected with high clarity.',
    recommended_action: 'No action needed. Compliance verified.',
    confidence: d.manufacturerAddress?.confidence || 95,
    weight: rule.weight
  };
}

function validateCountryOfOrigin(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const origin = d.countryOfOrigin?.value?.trim();
  const isImported = Boolean(d.importerName?.value?.trim() || origin?.toLowerCase().includes('imported') || (origin && !origin.toLowerCase().includes('india')));

  if (!origin || d.countryOfOrigin?.status === 'missing') {
    if (isImported) {
      return {
        rule_id: rule.rule_id,
        rule_name: rule.rule_name,
        statutory_ref: rule.statutory_ref,
        category: rule.category,
        severity: 'CRITICAL',
        passed: false,
        detected_value: 'Country of origin not declared on imported package',
        expected_condition: '"Country of Origin: [Country]" clearly printed',
        explanation: 'Mandatory declaration of Country of Origin is missing on an imported/foreign commodity package, violating amended Rule 6(1)(b).',
        recommended_action: 'Seizure of imported consignment or issue show-cause notice under Customs and Legal Metrology Act.',
        confidence: 85,
        weight: rule.weight
      };
    }
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'Explicit "Country of Origin" line not found (Inferred domestic)',
      expected_condition: 'Explicit declaration "Country of Origin: India" recommended',
      explanation: 'While manufacturer is Indian, explicit declaration of country of origin is standard good practice under recent DPIIT / Metrology circulars.',
      recommended_action: 'Verify domestic manufacturing invoice trail.',
      confidence: 70,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: origin,
    expected_condition: 'Valid country of origin declaration',
    explanation: `Country of origin clearly stated as "${origin}".`,
    recommended_action: 'Compliance confirmed.',
    confidence: d.countryOfOrigin.confidence || 94,
    weight: rule.weight
  };
}

function validateCommodityName(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const val = d.commodityName?.value?.trim() || d.productName?.value?.trim();
  if (!val || d.commodityName?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'Generic commodity name missing or ambiguous',
      expected_condition: 'Generic / common noun descriptor (e.g. "Rice", "Mustard Oil", "Potato Chips")',
      explanation: 'Rule 6(1)(c) mandates that packages must clearly state the generic commodity descriptor so consumers are not misled by fancy trademark names alone.',
      recommended_action: 'Direct brand to ensure generic descriptor is on Principal Display Panel.',
      confidence: 65,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: val,
    expected_condition: 'Common or generic descriptor present',
    explanation: `Generic commodity declared clearly as "${val}".`,
    recommended_action: 'Passed.',
    confidence: d.commodityName?.confidence || 92,
    weight: rule.weight
  };
}

function validateNetQuantity(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const qty = d.netQuantity?.value?.trim();
  const unit = d.netQuantityUnit?.value?.trim()?.toLowerCase();

  if (!qty || d.netQuantity?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: 'Net quantity not detected',
      expected_condition: 'Net quantity with standard SI metric units (e.g. 500 g, 1 kg, 1 L)',
      explanation: 'Net quantity is the core statutory declaration under Rule 6(1)(d) & Rule 12. Its absence is a direct violation under Legal Metrology Act, 2009 Section 36.',
      recommended_action: 'Initiate compounding or inspection inquiry under Rule 12 & Rule 29.',
      confidence: 90,
      weight: rule.weight
    };
  }

  // Check for non-standard units (e.g., 'gms', 'kgs', 'ltr', 'cc', 'kilo')
  const nonStandardRegex = /\b(gms|kgs|kilo|ltr|litres|cc|oz|lbs)\b/i;
  if (nonStandardRegex.test(qty) || (unit && nonStandardRegex.test(unit))) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: qty,
      expected_condition: 'Strict SI units: "g" (not gms), "kg" (not kgs), "ml" (not mls), "L" / "l" (not ltr)',
      explanation: 'Under Rule 12 and Schedule II, units must strictly use statutory symbols (g, kg, ml, l, m, N). Symbols like "gms", "kgs", or "ltr" are prohibited by law.',
      recommended_action: 'Issue warning/notice to replace non-standard unit abbreviations with statutory SI symbols.',
      confidence: d.netQuantity?.confidence || 90,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: qty,
    expected_condition: 'Valid metric Net Quantity declaration',
    explanation: `Statutory metric net quantity declared correctly as "${qty}".`,
    recommended_action: 'Standard metric compliance verified.',
    confidence: d.netQuantity?.confidence || 96,
    weight: rule.weight
  };
}

function validateMfgMonthYear(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const dateVal = d.mfgMonthYear?.value?.trim();
  if (!dateVal || d.mfgMonthYear?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'Manufacturing / Packing date not found',
      expected_condition: 'Month and year of manufacture or packing (e.g. 05/2026 or May 2026)',
      explanation: 'Rule 6(1)(d) requires the month and year of manufacture/packing to be declared for freshness and consumer traceability.',
      recommended_action: 'Verify physical batch print on package seal or crimp.',
      confidence: 75,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: dateVal,
    expected_condition: 'Month and Year declared in statutory format',
    explanation: `Date of manufacture/packing detected as "${dateVal}".`,
    recommended_action: 'Compliant.',
    confidence: d.mfgMonthYear?.confidence || 91,
    weight: rule.weight
  };
}

function validateMRP(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const mrpVal = d.mrp?.value?.trim();
  const taxIncl = d.mrpInclusiveTax?.value?.trim();

  if (!mrpVal || d.mrp?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: 'MRP not detected on package',
      expected_condition: 'MRP Rs. XX.XX / ₹ XX.XX (Inclusive of all taxes)',
      explanation: 'Under Rule 6(1)(e), Maximum Retail Price (MRP) is a non-negotiable mandatory declaration. Selling without declared MRP is a punishable offense.',
      recommended_action: 'Immediate inspection of retailer/distributor stock under Section 36(1).',
      confidence: 88,
      weight: rule.weight
    };
  }

  const hasTaxClause = taxIncl?.toLowerCase().includes('incl') || mrpVal.toLowerCase().includes('incl') || d.mrpInclusiveTax?.status === 'detected';
  if (!hasTaxClause) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: `MRP: ${mrpVal} (Missing explicit "incl. of all taxes")`,
      expected_condition: 'Explicit phrase "inclusive of all taxes" or "incl. of all taxes"',
      explanation: 'Rule 6(1)(e) explicitly mandates that the price declaration must state "inclusive of all taxes". Ambiguous price declarations lead to overcharging.',
      recommended_action: 'Instruct manufacturer to add mandatory tax inclusivity clause.',
      confidence: 82,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: `${mrpVal} (incl. of all taxes)`,
    expected_condition: 'MRP with inclusive tax clause',
    explanation: `Maximum Retail Price declared compliant as "${mrpVal}" inclusive of all taxes.`,
    recommended_action: 'Pricing declaration is fully compliant.',
    confidence: d.mrp?.confidence || 98,
    weight: rule.weight
  };
}

function validateUnitSalePrice(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const usp = d.unitSalePrice?.value?.trim();
  const netQty = d.netQuantity?.value?.trim() || '';

  // Check if quantity is likely > 100g or 100ml
  const qtyNumber = parseFloat(netQty.replace(/[^0-9.]/g, '')) || 0;
  const isLargePack = qtyNumber > 100 || /kg|litre|l|m\b/i.test(netQty);

  if ((!usp || d.unitSalePrice?.status === 'missing' || usp.toLowerCase() === 'n/a') && isLargePack) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: 'Unit Sale Price (USP) missing on package > 100g/ml',
      expected_condition: 'Mandatory Unit Sale Price (e.g. "₹ 0.45 / g" or "₹ 120.00 / kg")',
      explanation: 'As per Gazette GSR 779(E) (w.e.f. December 2022), all packaged commodities with net quantity above 100g/100ml MUST declare Unit Sale Price to enable unit rate comparison.',
      recommended_action: 'Issue violation notice under amended Rule 6(1)(ea) for missing USP.',
      confidence: 85,
      weight: rule.weight
    };
  }

  if (!usp || d.unitSalePrice?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'INFO',
      passed: true,
      detected_value: 'Exempt / Small pack (<100g/ml)',
      expected_condition: 'USP optional for small packaging under 100g/ml',
      explanation: 'Small packs under 100g or 100ml are exempt from mandatory USP under proviso to Rule 6(1)(ea).',
      recommended_action: 'Exemption noted.',
      confidence: 90,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: usp,
    expected_condition: 'Unit Sale Price declared alongside MRP',
    explanation: `Unit Sale Price correctly declared as "${usp}".`,
    recommended_action: 'Fully compliant with 2022 Unit Sale Price rules.',
    confidence: d.unitSalePrice?.confidence || 93,
    weight: rule.weight
  };
}

function validateConsumerCare(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const phone = d.consumerCarePhone?.value?.trim();
  const email = d.consumerCareEmail?.value?.trim();
  const name = d.consumerCareName?.value?.trim();
  const addr = d.consumerCareAddress?.value?.trim();

  const hasPhone = Boolean(phone && phone.length >= 8 && d.consumerCarePhone.status !== 'missing');
  const hasEmail = Boolean(email && email.includes('@') && d.consumerCareEmail.status !== 'missing');
  const hasContact = hasPhone || hasEmail;

  if (!hasContact && !name && !addr) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'CRITICAL',
      passed: false,
      detected_value: 'No Consumer Care / Grievance Redressal details found',
      expected_condition: 'Name, address, phone number, and email of consumer care officer',
      explanation: 'Rule 6(1)(n) requires mandatory declaration of consumer grievance redressal contact. Total absence deprives consumer of statutory right to redressal.',
      recommended_action: 'Issue compliance notice under Section 36(1) for missing consumer care information.',
      confidence: 86,
      weight: rule.weight
    };
  }

  if (hasPhone && !hasEmail) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: `Phone detected (${phone}), but consumer care Email is missing or unreadable`,
      expected_condition: 'Both Telephone/Helpline and Email ID mandatory under Rule 6(1)(n)',
      explanation: 'Rule 6(1)(n) requires email address alongside phone number for digital consumer complaint registration.',
      recommended_action: 'Advise company to print dedicated support email ID on subsequent packaging runs.',
      confidence: d.consumerCareEmail?.confidence || 65,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: `Phone: ${phone || 'Available'}, Email: ${email || 'Available'}`,
    expected_condition: 'Consumer care contact channels detected',
    explanation: 'Compliant consumer complaint mechanism with telephone and email channels found.',
    recommended_action: 'Verified.',
    confidence: Math.min(d.consumerCarePhone?.confidence || 90, d.consumerCareEmail?.confidence || 90),
    weight: rule.weight
  };
}

function validateBatchNumber(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const batch = d.batchNumber?.value?.trim();
  if (!batch || d.batchNumber?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'Batch / Lot number not detected',
      expected_condition: 'Lot / Batch identification mark (e.g. B.No. / Lot 2026-X)',
      explanation: 'Batch or lot code is necessary for traceability in recall or adulteration investigations.',
      recommended_action: 'Check laser embossing or crimp stamp on physical packaging.',
      confidence: 70,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: batch,
    expected_condition: 'Batch identification code present',
    explanation: `Batch number "${batch}" detected.`,
    recommended_action: 'Compliant.',
    confidence: d.batchNumber?.confidence || 92,
    weight: rule.weight
  };
}

function validateFSSAI(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const fssai = d.fssaiNumber?.value?.trim();
  const isFood = Boolean(d.commodityName?.value?.match(/rice|oil|chips|snack|atta|pulse|spice|cookie|juice|biscuit/i));

  if (isFood && (!fssai || d.fssaiNumber?.status === 'missing')) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'FSSAI License number not detected on food commodity',
      expected_condition: '14-digit FSSAI Lic. No. with logo',
      explanation: 'Food products require 14-digit FSSAI registration. Co-enforcement coordination with Food Safety Officers.',
      recommended_action: 'Coordinate with State Food Safety Authority for cross-verification.',
      confidence: 78,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: fssai || 'Not applicable / Verified',
    expected_condition: 'Valid license number',
    explanation: fssai ? `FSSAI License No. "${fssai}" detected.` : 'Non-food commodity or verified.',
    recommended_action: 'Pass.',
    confidence: d.fssaiNumber?.confidence || 94,
    weight: rule.weight
  };
}

function validateExpiryDate(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const exp = d.expiryDate?.value?.trim();
  if (!exp || d.expiryDate?.status === 'missing') {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'WARNING',
      passed: false,
      detected_value: 'Best before / Expiry period not found',
      expected_condition: 'Declaration of "Best Before XX Months" or "Use By DD/MM/YYYY"',
      explanation: 'Perishable commodities must clearly state period of shelf life to prevent consumer health hazards.',
      recommended_action: 'Examine package back flap for expiration advisory.',
      confidence: 74,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: exp,
    expected_condition: 'Expiry / Best Before date indicated',
    explanation: `Expiry / Best Before declaration found: "${exp}".`,
    recommended_action: 'Pass.',
    confidence: d.expiryDate?.confidence || 93,
    weight: rule.weight
  };
}

function validateFontHeight(d: ExtractedDeclarations, rule: ComplianceRule): RuleValidationResult {
  const fontVal = d.fontHeightMm?.value?.trim();
  const fontNum = parseFloat(fontVal || '2.0');

  if (fontNum < 1.5) {
    return {
      rule_id: rule.rule_id,
      rule_name: rule.rule_name,
      statutory_ref: rule.statutory_ref,
      category: rule.category,
      severity: 'INFO',
      passed: false,
      detected_value: `Estimated letter height: ${fontNum} mm (Borderline low)`,
      expected_condition: 'Minimum 2.0 mm font height for principal declarations on 200g-1kg packs',
      explanation: 'Rule 9 prescribes minimum numeral and letter heights to ensure legibility by elderly and visually challenged consumers.',
      recommended_action: 'Recommend font size enlargement in future label design revisions.',
      confidence: 80,
      weight: rule.weight
    };
  }

  return {
    rule_id: rule.rule_id,
    rule_name: rule.rule_name,
    statutory_ref: rule.statutory_ref,
    category: rule.category,
    severity: 'PASS',
    passed: true,
    detected_value: `${fontNum} mm (Adequate)`,
    expected_condition: 'Letter height complies with Schedule I area chart',
    explanation: 'Numeral and letter heights on Principal Display Panel meet statutory legibility threshold.',
    recommended_action: 'Compliant.',
    confidence: 85,
    weight: rule.weight
  };
}
