export const APP_CONFIG = {
  appName: 'LegalMetrology Guard',
  version: '2.0-SIH2026',
  department: 'Department of Consumer Affairs',
  ministry: 'Ministry of Consumer Affairs, Food & Public Distribution',
  government: 'Government of India',
  problemStatement: 'PS SIH26034',
  actTitle: 'Legal Metrology Act, 2009 & Packaged Commodities Rules, 2011',
  disclaimer: 'DISCLAIMER: This system is a functional prototype built for Smart India Hackathon 2026 demonstrations. Compliance rules are configurable. In official legal enforcement, all findings must be verified against current Gazette notifications and statutory inspection procedures.',
};

export const DEFAULT_INSPECTOR = {
  id: 'INS-DEL-4082',
  name: 'Vikramaditya Sharma',
  role: 'INSPECTOR' as const,
  badgeNumber: 'LM-DEL-2024-88',
  jurisdiction: 'District Central Delhi, Zone IV',
  department: 'Weights & Measures / Legal Metrology Wing',
  avatarUrl: '/images/inspector-avatar.png'
};

export const MOCK_USERS = [
  {
    id: 'INS-DEL-4082',
    name: 'Vikramaditya Sharma',
    role: 'INSPECTOR' as const,
    badgeNumber: 'LM-DEL-2024-88',
    jurisdiction: 'District Central Delhi, Zone IV',
    department: 'Legal Metrology Enforcement Directorate'
  },
  {
    id: 'ADM-HQ-001',
    name: 'Dr. Anita Roy, IAS',
    role: 'ADMIN' as const,
    badgeNumber: 'LM-HQ-ADMIN-01',
    jurisdiction: 'National Central Directorate',
    department: 'Directorate of Legal Metrology, New Delhi'
  },
  {
    id: 'REV-JD-109',
    name: 'Rajeev Menon',
    role: 'VIEWER' as const,
    badgeNumber: 'LM-AUDIT-09',
    jurisdiction: 'Judicial & Review Cell',
    department: 'Consumer Disputes & Appellate Forum'
  }
];

export const COMMODITY_CATEGORIES = [
  'Grains & Pulses',
  'Edible Oils & Fats',
  'Packaged Food & Snacks',
  'Beverages & Juices',
  'Personal Care & Cosmetics',
  'Detergents & Cleaners',
  'Pharmaceuticals / OTC',
  'Electronic & Hardware'
];
