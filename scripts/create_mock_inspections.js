const fs = require('fs');
const path = require('path');

const inspections = [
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
    productName: 'Shree Annapurna Premium Basmati Rice (5 kg)',
    brandName: 'Shree Annapurna Agro',
    commodityType: 'Grains & Pulses',
    barcode: '8901030829104',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    status: 'COMPLIANT',
    complianceScore: {
      overallScore: 98,
      status: 'COMPLIANT',
      passedCount: 12,
      warningCount: 0,
      criticalCount: 0,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {
        mandatory_declarations: { score: 10, max: 10, passed: true },
        quantity_declarations: { score: 10, max: 10, passed: true },
        mrp_declarations: { score: 10, max: 10, passed: true },
        manufacturer_packer_importer: { score: 10, max: 10, passed: true },
        consumer_complaint: { score: 10, max: 10, passed: true },
        date_declarations: { score: 10, max: 10, passed: true },
        country_of_origin: { score: 10, max: 10, passed: true },
        packaging_label_requirements: { score: 10, max: 10, passed: true },
        product_specific: { score: 10, max: 10, passed: true }
      }
    },
    location: {
      district: 'Central Delhi',
      state: 'Delhi (NCT)',
      marketName: 'Khari Baoli Wholesale Market',
      latitude: 28.6562,
      longitude: 77.2255
    },
    aiSummary: {
      executiveSummary: 'Full statutory compliance observed across all Legal Metrology (Packaged Commodities) Rules, 2011 provisions. Unit Sale Price (USP) declared accurately at ₹125.00/kg as per GSR 779(E). Complete physical manufacturer address and FSSAI license verified.',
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
    inspectorNotes: 'Label print quality and barcode readability verified on portable scanner. Packaging adheres to Legal Metrology norms.'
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
    productName: 'FreshHarvest Cold-Pressed Mustard Oil (1 L)',
    brandName: 'FreshHarvest Naturals',
    commodityType: 'Edible Oils & Fats',
    barcode: '8902045199201',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    status: 'NEEDS_REVIEW',
    complianceScore: {
      overallScore: 82,
      status: 'NEEDS_REVIEW',
      passedCount: 10,
      warningCount: 2,
      criticalCount: 0,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {
        mandatory_declarations: { score: 10, max: 10, passed: true },
        quantity_declarations: { score: 10, max: 10, passed: true },
        mrp_declarations: { score: 10, max: 10, passed: true },
        manufacturer_packer_importer: { score: 10, max: 10, passed: true },
        consumer_complaint: { score: 6, max: 10, passed: false },
        date_declarations: { score: 7, max: 10, passed: true },
        country_of_origin: { score: 10, max: 10, passed: true },
        packaging_label_requirements: { score: 9, max: 10, passed: true },
        product_specific: { score: 10, max: 10, passed: true }
      }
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
        'Unit Sale Price correctly displayed (₹0.195/ml)',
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
    productName: 'CrispyBite Masala Potato Chips (150 g Pack)',
    brandName: 'CrispyBite Snacks India',
    commodityType: 'Packaged Food & Snacks',
    barcode: '8903348102934',
    imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80',
    status: 'NON_COMPLIANT',
    complianceScore: {
      overallScore: 56,
      status: 'NON_COMPLIANT',
      passedCount: 7,
      warningCount: 2,
      criticalCount: 3,
      infoCount: 0,
      totalRulesEvaluated: 12,
      categoryScores: {
        mandatory_declarations: { score: 8, max: 10, passed: true },
        quantity_declarations: { score: 10, max: 10, passed: true },
        mrp_declarations: { score: 3, max: 10, passed: false },
        manufacturer_packer_importer: { score: 7, max: 10, passed: true },
        consumer_complaint: { score: 2, max: 10, passed: false },
        date_declarations: { score: 9, max: 10, passed: true },
        country_of_origin: { score: 10, max: 10, passed: true },
        packaging_label_requirements: { score: 8, max: 10, passed: true },
        product_specific: { score: 10, max: 10, passed: true }
      }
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

const auditLogs = [
  {
    id: 'LOG-001',
    timestamp: '2026-08-25T10:35:00Z',
    userId: 'INS-DEL-4082',
    userName: 'Vikramaditya Sharma',
    userRole: 'INSPECTOR',
    action: 'INSPECTION_CREATED',
    targetId: 'INSP-2026-001',
    details: 'Completed inspection of Shree Annapurna Basmati Rice. Compliance score: 98/100 (Compliant).',
    ipAddress: '10.14.88.21'
  },
  {
    id: 'LOG-002',
    timestamp: '2026-08-24T14:20:00Z',
    userId: 'INS-DEL-4082',
    userName: 'Vikramaditya Sharma',
    userRole: 'INSPECTOR',
    action: 'INSPECTION_CREATED',
    targetId: 'INSP-2026-002',
    details: 'Completed inspection of FreshHarvest Mustard Oil. Status: Needs Review (Warnings: Customer care email).',
    ipAddress: '10.14.88.21'
  },
  {
    id: 'LOG-003',
    timestamp: '2026-08-23T11:10:00Z',
    userId: 'INS-DEL-4082',
    userName: 'Vikramaditya Sharma',
    userRole: 'INSPECTOR',
    action: 'NOTICE_GENERATED',
    targetId: 'INSP-2026-003',
    details: 'Generated Statutory Form 1 Notice for CrispyBite Potato Chips under Section 36 for missing Unit Sale Price.',
    ipAddress: '10.14.88.21'
  },
  {
    id: 'LOG-004',
    timestamp: '2026-08-22T09:00:00Z',
    userId: 'ADM-HQ-001',
    userName: 'Dr. Anita Roy, IAS',
    userRole: 'ADMIN',
    action: 'RULE_TOGGLED',
    targetId: 'LM-RULE-007',
    details: 'Configured Unit Sale Price (USP) rule severity to CRITICAL as per Gazette GSR 779(E).',
    ipAddress: '10.0.1.10'
  }
];

fs.writeFileSync(
  path.join(__dirname, '../src/data/mockInspections.ts'),
  "import { InspectionRecord } from '@/types/inspection';\n\nexport const MOCK_INSPECTIONS: InspectionRecord[] = " + JSON.stringify(inspections, null, 2) + ";\n",
  'utf8'
);

fs.writeFileSync(
  path.join(__dirname, '../src/data/mockAuditLogs.ts'),
  "import { AuditLogEntry } from '@/types/inspection';\n\nexport const MOCK_AUDIT_LOGS: AuditLogEntry[] = " + JSON.stringify(auditLogs, null, 2) + ";\n",
  'utf8'
);

console.log('mockInspections.ts and mockAuditLogs.ts generated successfully');
