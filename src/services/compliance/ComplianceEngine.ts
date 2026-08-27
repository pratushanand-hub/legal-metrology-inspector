import { ExtractedDeclarations } from '@/types/ocr';
import { ComplianceRule, RuleValidationResult } from '@/types/rule';
import { ComplianceScore, AISummary } from '@/types/inspection';
import { DEFAULT_COMPLIANCE_RULES } from '@/rules/legalMetrologyRules';
import { validateAllRules } from '@/rules/ruleValidators';
import { RiskScorer } from './RiskScorer';
import { aiService } from '@/services/ai/MockAIService';

export class ComplianceEngine {
  private rules: ComplianceRule[];

  constructor(customRules?: ComplianceRule[]) {
    this.rules = customRules || DEFAULT_COMPLIANCE_RULES;
  }

  setRules(rules: ComplianceRule[]) {
    this.rules = rules;
  }

  getRules(): ComplianceRule[] {
    return this.rules;
  }

  evaluateDeclarations(declarations: ExtractedDeclarations): {
    validationResults: RuleValidationResult[];
    complianceScore: ComplianceScore;
  } {
    const validationResults = validateAllRules(declarations, this.rules);
    const complianceScore = RiskScorer.calculateScore(validationResults);
    return { validationResults, complianceScore };
  }

  async runFullAnalysis(
    declarations: ExtractedDeclarations,
    productName: string
  ): Promise<{
    validationResults: RuleValidationResult[];
    complianceScore: ComplianceScore;
    aiSummary: AISummary;
  }> {
    const { validationResults, complianceScore } = this.evaluateDeclarations(declarations);
    const aiSummary = await aiService.generateInspectionSummary(declarations, validationResults, productName);
    return { validationResults, complianceScore, aiSummary };
  }
}

export const complianceEngine = new ComplianceEngine();
