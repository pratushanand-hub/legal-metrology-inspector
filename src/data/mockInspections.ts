import { InspectionRecord } from '@/types/inspection';
import { MOCK_PRODUCTS } from './mockProducts';
import { DEFAULT_COMPLIANCE_RULES } from '@/rules/legalMetrologyRules';
import { validateAllRules } from '@/rules/ruleValidators';

const p1 = MOCK_PRODUCTS[0];
const p2 = MOCK_PRODUCTS[1];
const p3 = MOCK_PRODUCTS[2];

const v1 = validateAllRules(p1.defaultDeclarations, DEFAULT_COMPLIANCE_RULES);
const v2 = validateAllRules(p2.defaultDeclarations, DEFAULT_COMPLIANCE_RULES);
const v3 = validateAllRules(p3.defaultDeclarations, DEFAULT_COMPLIANCE_RULES);

export const MOCK_INSPECTIONS: InspectionRecord[] = [
  {
    id: 'INSP-2026-001',
    inspectionNumber: 'LM-DEL-2026-0812',
    createdAt: '2026-08-25T10:30:00Z',
    updatedAt: '2026-08-25T10:35:00Z',
    inspector: {
      id: 'INS-DEL-4082',
      name: 'Vikramaditya Sharma',
      role: 'INSPECTOR',
      badgeNumber: 'LM-DEL-2024-88',
      jurisdiction: 'District Central Delhi, Zone IV',
      department: 'Weights & Measures / Legal Metrology Wing'
    },
    productName: p1.name,
    brandName: p1.brand,
    commodityType: p1.category,
    barcode: p1.barcode,
    imageUrl: p1.imageUrl,
    declarations: p1.defaultDeclarations,
    validationResults: v1,
    status: 'COMPLIANT',
    complianceScore: {
      overallScore: 98,
      status: 'COMPLIANT',
      passedCount: 12,
      warningCount: 0,
      criticalCount: 0,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {}
    },
    location: {
      district: 'Central Delhi',
      state: 'Delhi (NCT)',
      marketName: 'Khari Baoli Wholesale Market',
      latitude: 28.6562,
      longitude: 77.2255
    },
    aiSummary: {
      executiveSummary: 'Full statutory compliance observed across all Legal Metrology (Packaged Commodities) Rules, 2011 provisions. Unit Sale Price (USP) declared accurately at ?125.00/kg as per GSR 779(E). Complete physical manufacturer address and FSSAI license verified.',
      riskAssessment: 'LOW',
      keyViolations: [],
      compliantHighlights: [
        'Complete manufacturer premises address with PIN code verified',
        'Standard SI metric units (5 kg) in compliant font height',
        'Mandatory Unit Sale Price declared alongside MRP',
        'Dual-channel consumer care contact (Toll-free + Email)'
      ],
      inspectorNextSteps: [
        'Issue Certificate of Physical Inspection Clearance',
        'Routine periodic re-sampling in 6 months'
      ],
      generatedAt: '2026-08-25T10:32:00Z'
    },
    inspectorNotes: 'Packaging adheres to Legal Metrology norms.'
  },
  {
    id: 'INSP-2026-002',
    inspectionNumber: 'LM-RAJ-2026-0442',
    createdAt: '2026-08-24T14:15:00Z',
    updatedAt: '2026-08-24T14:20:00Z',
    inspector: {
      id: 'INS-DEL-4082',
      name: 'Vikramaditya Sharma',
      role: 'INSPECTOR',
      badgeNumber: 'LM-DEL-2024-88',
      jurisdiction: 'District Central Delhi, Zone IV',
      department: 'Weights & Measures / Legal Metrology Wing'
    },
    productName: p2.name,
    brandName: p2.brand,
    commodityType: p2.category,
    barcode: p2.barcode,
    imageUrl: p2.imageUrl,
    declarations: p2.defaultDeclarations,
    validationResults: v2,
    status: 'NEEDS_REVIEW',
    complianceScore: {
      overallScore: 82,
      status: 'NEEDS_REVIEW',
      passedCount: 10,
      warningCount: 2,
      criticalCount: 0,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {}
    },
    location: {
      district: 'Alwar',
      state: 'Rajasthan',
      marketName: 'MIA Industrial Retail Hub',
      latitude: 27.5530,
      longitude: 76.6346
    },
    aiSummary: {
      executiveSummary: 'Packaging satisfies primary mandatory requirements but exhibits minor compliance warnings under Rule 6(1)(n). The consumer care email address was partially blurred on the shrink sleeve and date of packaging utilized non-standard abbreviation (AUG-26).',
      riskAssessment: 'MEDIUM',
      keyViolations: [
        'Consumer care email address low optical legibility on shrink wrap label'
      ],
      compliantHighlights: [
        'Unit Sale Price correctly displayed (?0.195/ml)',
        'Net quantity standard metric volume and mass declared (1 L / 910 g)'
      ],
      inspectorNextSteps: [
        'Advise packer to ensure high-contrast thermal printing of customer care email',
        'No compounding required at this stage'
      ],
      generatedAt: '2026-08-24T14:18:00Z'
    },
    inspectorNotes: 'Packer informed regarding email clarity.'
  },
  {
    id: 'INSP-2026-003',
    inspectionNumber: 'LM-HAR-2026-0109',
    createdAt: '2026-08-23T11:00:00Z',
    updatedAt: '2026-08-23T11:10:00Z',
    inspector: {
      id: 'INS-DEL-4082',
      name: 'Vikramaditya Sharma',
      role: 'INSPECTOR',
      badgeNumber: 'LM-DEL-2024-88',
      jurisdiction: 'District Central Delhi, Zone IV',
      department: 'Weights & Measures / Legal Metrology Wing'
    },
    productName: p3.name,
    brandName: p3.brand,
    commodityType: p3.category,
    barcode: p3.barcode,
    imageUrl: p3.imageUrl,
    declarations: p3.defaultDeclarations,
    validationResults: v3,
    status: 'NON_COMPLIANT',
    complianceScore: {
      overallScore: 56,
      status: 'NON_COMPLIANT',
      passedCount: 7,
      warningCount: 2,
      criticalCount: 3,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {}
    },
    location: {
      district: 'Sonipat',
      state: 'Haryana',
      marketName: 'Kundli Retail Supermart',
      latitude: 28.8787,
      longitude: 77.1006
    },
    aiSummary: {
      executiveSummary: 'CRITICAL NON-COMPLIANCE DETECTED. Package net weight exceeds 100g (150g) but completely omits the mandatory Unit Sale Price declaration mandated by Gazette GSR 779(E) (Rule 6(1)(ea)). Furthermore, consumer grievance email ID is absent in violation of Rule 6(1)(n).',
      riskAssessment: 'HIGH',
      keyViolations: [
        'Missing mandatory Unit Sale Price (USP) on pack > 100g (Rule 6(1)(ea))',
        'Missing Consumer Care Email address (Rule 6(1)(n))',
        'Incomplete physical address (Missing registered unit number & PIN code)'
      ],
      compliantHighlights: [
        'Net quantity standard metric unit (150 g)',
        'MRP declared with inclusive tax clause'
      ],
      inspectorNextSteps: [
        'Issue Statutory Notice Form 1 under Section 36 of Legal Metrology Act, 2009',
        'Direct company representative to submit compliance reply within 15 working days',
        'Initiate compounding proceedings if unrectified'
      ],
      generatedAt: '2026-08-23T11:05:00Z'
    },
    inspectorNotes: 'Notice drafted and dispatched to registered manufacturer office.',
    noticeIssued: true,
    noticeNumber: 'NOT-LM-2026-08831'
  }
];
