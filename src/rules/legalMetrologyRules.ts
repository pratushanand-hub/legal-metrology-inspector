import { ComplianceRule } from '@/types/rule';

export const DEFAULT_COMPLIANCE_RULES: ComplianceRule[] = [
  {
    rule_id: 'LM-RULE-001',
    rule_name: 'Manufacturer / Packer / Importer Identity & Complete Address',
    statutory_ref: 'Rule 6(1)(a) & Rule 6(1)(b), LM (PC) Rules, 2011',
    description: 'Every package shall bear the name and complete physical address of the manufacturer, or where the manufacturer is not the packer, the name and address of the manufacturer and packer, or if imported, the importer.',
    category: 'manufacturer_packer_importer',
    severity_on_failure: 'CRITICAL',
    weight: 10,
    enabled: true,
    remedyAction: 'Issue statutory notice under Section 36 of Legal Metrology Act, 2009 for non-declaration of manufacturer/packer address.'
  },
  {
    rule_id: 'LM-RULE-002',
    rule_name: 'Country of Origin Declaration (For Imported Commodities)',
    statutory_ref: 'Rule 6(1)(b), LM (PC) Rules, 2011 (as amended 2017)',
    description: 'The name of the country of origin or manufacture or assembly in case of imported products shall be mentioned on the package in clear conspicuous letters.',
    category: 'country_of_origin',
    severity_on_failure: 'CRITICAL',
    weight: 9,
    enabled: true,
    remedyAction: 'Verify customs bill of entry and issue notice for failure to declare Country of Origin.'
  },
  {
    rule_id: 'LM-RULE-003',
    rule_name: 'Generic / Common Commodity Name Declaration',
    statutory_ref: 'Rule 6(1)(c), LM (PC) Rules, 2011',
    description: 'The common or generic name of the commodity contained in the package must be prominently declared on the principal display panel.',
    category: 'mandatory_declarations',
    severity_on_failure: 'WARNING',
    weight: 6,
    enabled: true,
    remedyAction: 'Advise manufacturer to clearly print the generic commodity descriptor.'
  },
  {
    rule_id: 'LM-RULE-004',
    rule_name: 'Standard Metric Net Quantity Declaration',
    statutory_ref: 'Rule 6(1)(d) & Rule 12, LM (PC) Rules, 2011 & Schedule II',
    description: 'The net quantity in terms of standard unit of weight (g, kg) or measure (ml, l) or number must be declared. Non-standard symbols (e.g., gms, kgs, ltr, cc) are strictly prohibited.',
    category: 'quantity_declarations',
    severity_on_failure: 'CRITICAL',
    weight: 10,
    enabled: true,
    remedyAction: 'Issue show cause notice under Rule 12 for non-standard units of weights and measures.'
  },
  {
    rule_id: 'LM-RULE-005',
    rule_name: 'Month and Year of Manufacture / Packing / Import',
    statutory_ref: 'Rule 6(1)(d), LM (PC) Rules, 2011',
    description: 'The month and year in which the commodity is manufactured or packed or imported shall be declared in standard MM/YYYY, MM/YY or Month & Year format.',
    category: 'date_declarations',
    severity_on_failure: 'WARNING',
    weight: 8,
    enabled: true,
    remedyAction: 'Inspect batch records and verify date legibility on outer carton/wrapper.'
  },
  {
    rule_id: 'LM-RULE-006',
    rule_name: 'Maximum Retail Price (MRP) & Tax Inclusivity Declaration',
    statutory_ref: 'Rule 6(1)(e), LM (PC) Rules, 2011',
    description: 'MRP must be stated in Indian Rupees (₹ or Rs.) followed by the mandatory phrase "inclusive of all taxes" or "incl. of all taxes". No overriding stickers are permissible without authorization.',
    category: 'mrp_declarations',
    severity_on_failure: 'CRITICAL',
    weight: 10,
    enabled: true,
    remedyAction: 'Prosecute under Section 36(1) of LM Act for misleading or non-compliant pricing declaration.'
  },
  {
    rule_id: 'LM-RULE-007',
    rule_name: 'Unit Sale Price (USP) for Packages > 100g / 100ml',
    statutory_ref: 'Rule 6(1)(ea), LM (PC) Rules, 2011 (Gazette GSR 779(E) w.e.f. 2022)',
    description: 'For packages containing more than 100g or 100ml, unit sale price (e.g. ₹ per g, ₹ per kg, ₹ per ml, ₹ per litre) must be declared alongside MRP to ensure fair consumer comparison.',
    category: 'mrp_declarations',
    severity_on_failure: 'CRITICAL',
    weight: 9,
    enabled: true,
    remedyAction: 'Issue notice under GSR 779(E) for failure to print Unit Sale Price on packaged commodity.'
  },
  {
    rule_id: 'LM-RULE-008',
    rule_name: 'Consumer Care Contact Details (Name, Phone, Email, Address)',
    statutory_ref: 'Rule 6(1)(n), LM (PC) Rules, 2011',
    description: 'The name, address, telephone number, and email address of the designated officer or grievance cell for consumer complaints must be clearly indicated.',
    category: 'consumer_complaint',
    severity_on_failure: 'WARNING',
    weight: 7,
    enabled: true,
    remedyAction: 'Direct manufacturer to update consumer grievance redressing contacts within 30 days.'
  },
  {
    rule_id: 'LM-RULE-009',
    rule_name: 'Batch / Lot / Identification Code for Traceability',
    statutory_ref: 'Rule 6(1)(g) / FSSAI Regulations & Quality Control Orders',
    description: 'A batch number or code mark distinguishing the commodity from other lots must be visibly stamped on the package.',
    category: 'mandatory_declarations',
    severity_on_failure: 'WARNING',
    weight: 5,
    enabled: true,
    remedyAction: 'Verify batch traceability in factory inspection.'
  },
  {
    rule_id: 'LM-RULE-010',
    rule_name: 'FSSAI License Declaration (Food & Edible Commodities)',
    statutory_ref: 'Food Safety and Standards (Packaging and Labelling) & Rule 6 Harmonization',
    description: 'For food and edible commodities, the 14-digit FSSAI registration/license number must be displayed alongside the FSSAI logo.',
    category: 'product_specific',
    severity_on_failure: 'WARNING',
    weight: 6,
    enabled: true,
    remedyAction: 'Cross-reference license number with FoSCoS portal and alert FSSAI enforcement.'
  },
  {
    rule_id: 'LM-RULE-011',
    rule_name: 'Best Before / Expiry / Use By Date Declaration',
    statutory_ref: 'Rule 6(1)(d) & Allied Perishable Product Directives',
    description: 'Perishable, pharmaceutical, cosmetic, or edible goods must specify expiration timeframe ("Best before X months from packing" or "Expiry Date").',
    category: 'date_declarations',
    severity_on_failure: 'WARNING',
    weight: 7,
    enabled: true,
    remedyAction: 'Verify expiry date compliance for consumer protection.'
  },
  {
    rule_id: 'LM-RULE-012',
    rule_name: 'Minimum Declaration Font Size & Principal Display Area Standard',
    statutory_ref: 'Rule 9 & Schedule I, LM (PC) Rules, 2011',
    description: 'Declarations on the principal display panel must satisfy minimum letter height standards (e.g. 1mm to 6mm depending on package net quantity and area).',
    category: 'packaging_label_requirements',
    severity_on_failure: 'INFO',
    weight: 4,
    enabled: true,
    remedyAction: 'Check optical micrometry or digital font measurement on physical specimen.'
  }
];
