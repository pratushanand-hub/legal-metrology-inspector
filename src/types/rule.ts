export type RuleCategory =
  | 'mandatory_declarations'
  | 'quantity_declarations'
  | 'mrp_declarations'
  | 'manufacturer_packer_importer'
  | 'consumer_complaint'
  | 'date_declarations'
  | 'country_of_origin'
  | 'packaging_label_requirements'
  | 'product_specific';

export type RuleSeverity = 'PASS' | 'INFO' | 'WARNING' | 'CRITICAL';

export interface ComplianceRule {
  rule_id: string;
  rule_name: string;
  statutory_ref: string; // e.g. "Rule 6(1)(a), Legal Metrology Rules, 2011"
  description: string;
  category: RuleCategory;
  severity_on_failure: 'WARNING' | 'CRITICAL' | 'INFO';
  weight: number; // 1 to 10 for score calculation
  enabled: boolean;
  applicableCommodities?: string[]; // all or specific
  remedyAction: string;
  legalProvisionUrl?: string;
}

export interface RuleValidationResult {
  rule_id: string;
  rule_name: string;
  statutory_ref: string;
  category: RuleCategory;
  severity: RuleSeverity;
  passed: boolean;
  detected_value: string;
  expected_condition: string;
  explanation: string;
  recommended_action: string;
  confidence: number;
  weight: number;
}
