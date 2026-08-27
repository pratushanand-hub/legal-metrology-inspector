import { IAIService } from './IAIService';
import { AISummary } from '@/types/inspection';
import { ExtractedDeclarations } from '@/types/ocr';
import { RuleValidationResult } from '@/types/rule';

export class MockAIService implements IAIService {
  async generateInspectionSummary(
    declarations: ExtractedDeclarations,
    validationResults: RuleValidationResult[],
    productName: string
  ): Promise<AISummary> {
    // Simulate LLM inference delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const failures = validationResults.filter((r) => !r.passed);
    const criticals = failures.filter((r) => r.severity === 'CRITICAL');
    const warnings = failures.filter((r) => r.severity === 'WARNING');
    const passed = validationResults.filter((r) => r.passed);

    let riskAssessment: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
    if (criticals.length > 0) {
      riskAssessment = 'HIGH';
    } else if (warnings.length > 0) {
      riskAssessment = 'MEDIUM';
    }

    const keyViolations = failures.map(
      (f) => '[' + f.severity + '] ' + f.rule_name + ' (' + f.statutory_ref + '): ' + f.explanation
    );

    const compliantHighlights = passed.slice(0, 4).map((p) => p.rule_name + ': ' + p.detected_value);

    let executiveSummary = '';
    const inspectorNextSteps: string[] = [];

    if (criticals.length === 0 && warnings.length === 0) {
      executiveSummary = 'Full statutory compliance confirmed for "' + productName + '". All mandatory declarations prescribed under Rule 6 of Legal Metrology (Packaged Commodities) Rules, 2011 are legibly printed, including complete manufacturer details, metric net quantity, Unit Sale Price (USP), and active consumer redressal channels.';
      inspectorNextSteps.push('Issue Certificate of Physical Inspection Clearance.');
      inspectorNextSteps.push('Schedule routine market audit in 6 months.');
    } else if (criticals.length > 0) {
      executiveSummary = 'CRITICAL NON-COMPLIANCE DETECTED for "' + productName + '". The package fails ' + criticals.length + ' statutory mandate(s) under Legal Metrology (Packaged Commodities) Rules, 2011. Key non-compliances include: ' + criticals.map((c) => c.rule_name).join(', ') + '. Selling non-standard packages is an offense under Section 36 of the Legal Metrology Act, 2009.';
      inspectorNextSteps.push('Issue Statutory Form 1 Notice to Manufacturer / Importer under Section 36.');
      inspectorNextSteps.push('Demand written compounding representation or rectification within 15 working days.');
      inspectorNextSteps.push('Issue interim stop-sale directive to wholesale distributor if unrectified.');
    } else {
      executiveSummary = 'PACKAGING REQUIRES REVIEW for "' + productName + '". While core mandatory declarations (MRP, Net Qty, Manufacturer Name) are present, ' + warnings.length + ' warning(s) were flagged: ' + warnings.map((w) => w.rule_name).join(', ') + '. These should be rectified to maintain full statutory transparency.';
      inspectorNextSteps.push('Issue Advisory Notice to brand owner to rectify label clarity in subsequent packaging lots.');
      inspectorNextSteps.push('No immediate compounding fee required if primary declarations are genuine.');
    }

    const promptUsed = '[System: Senior Legal Metrology Officer AI]\nEvaluate following extracted declarations against LM(PC) Rules 2011:\nProduct: ' + productName + '\nDeclarations:\n' + JSON.stringify(declarations, null, 2);

    return {
      executiveSummary,
      riskAssessment,
      keyViolations,
      compliantHighlights,
      inspectorNextSteps,
      promptUsed,
      generatedAt: new Date().toISOString()
    };
  }
}

export const aiService = new MockAIService();
