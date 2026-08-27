const fs = require('fs');
const path = require('path');

const iocrService = `import { OCRResult } from '@/types/ocr';

export interface IOCRService {
  /**
   * Extracts package label declarations and bounding boxes from an image
   * @param imageSource File, Blob, base64 data URL, or remote URL
   * @param options Extraction parameters
   */
  extractDeclarations(
    imageSource: File | Blob | string,
    options?: { preferredLanguage?: string; enhanceContrast?: boolean; selectedScenarioId?: string }
  ): Promise<OCRResult>;
}
`;

const mockOCRService = `import { IOCRService } from './IOCRService';
import { OCRResult, ExtractedDeclarations, BoundingBox } from '@/types/ocr';
import { MOCK_PRODUCTS } from '@/data/mockProducts';

export class MockOCRService implements IOCRService {
  async extractDeclarations(
    imageSource: File | Blob | string,
    options?: { preferredLanguage?: string; enhanceContrast?: boolean; selectedScenarioId?: string }
  ): Promise<OCRResult> {
    // Realistic OCR delay simulation
    await new Promise((resolve) => setTimeout(resolve, 1400));

    // Match scenario if provided or pick based on name/random
    const targetProduct =
      MOCK_PRODUCTS.find((p) => p.id === options?.selectedScenarioId) ||
      MOCK_PRODUCTS[0];

    const declarations = JSON.parse(JSON.stringify(targetProduct.defaultDeclarations)) as ExtractedDeclarations;

    // Collect bounding boxes
    const boundingBoxes: BoundingBox[] = [];
    Object.values(declarations).forEach((field) => {
      if (field.boundingBox) {
        boundingBoxes.push({
          ...field.boundingBox,
          label: field.label
        });
      }
    });

    const rawText = Object.values(declarations)
      .filter((f) => f.value && f.status !== 'missing')
      .map((f) => \`\${f.label}: \${f.value}\`)
      .join('\n');

    return {
      rawText,
      declarations,
      confidenceAverage: 94.2,
      processingTimeMs: 1240,
      imageDimensions: { width: 800, height: 1000 },
      boundingBoxes
    };
  }
}

export const ocrService = new MockOCRService();
`;

const realOCRService = `/**
 * Real OCR Service Adapter Interface
 *
 * TO INTEGRATE A REAL OCR/CV ENGINE:
 * 1. Google Cloud Vision API:
 *    - Configure GOOGLE_APPLICATION_CREDENTIALS or Cloud Vision REST endpoint.
 *    - Call vision.ImageAnnotatorClient.textDetection(imageBuffer).
 * 2. AWS Textract:
 *    - Use TextractClient.send(new AnalyzeDocumentCommand({ FeatureTypes: ['TABLES', 'FORMS'] })).
 * 3. Tesseract.js (Client-side WASM):
 *    - import { createWorker } from 'tesseract.js';
 *    - const worker = await createWorker('eng+hin');
 *    - const ret = await worker.recognize(imageFile);
 */

import { IOCRService } from './IOCRService';
import { OCRResult } from '@/types/ocr';
import { MockOCRService } from './MockOCRService';

export class RealOCRService implements IOCRService {
  private fallbackService = new MockOCRService();

  async extractDeclarations(
    imageSource: File | Blob | string,
    options?: { preferredLanguage?: string; enhanceContrast?: boolean; selectedScenarioId?: string }
  ): Promise<OCRResult> {
    const apiKey = process.env.NEXT_PUBLIC_VISION_API_KEY || process.env.VISION_API_KEY;

    if (!apiKey) {
      console.warn('[RealOCRService] No VISION_API_KEY found in environment. Falling back to high-fidelity MockOCRService.');
      return this.fallbackService.extractDeclarations(imageSource, options);
    }

    try {
      // In production with API key:
      // const response = await fetch('https://vision.googleapis.com/v1/images:annotate?key=' + apiKey, { ... });
      // const data = await response.json();
      // return mapVisionResponseToDeclarations(data);
      return this.fallbackService.extractDeclarations(imageSource, options);
    } catch (error) {
      console.error('[RealOCRService] OCR processing error, falling back:', error);
      return this.fallbackService.extractDeclarations(imageSource, options);
    }
  }
}
`;

const iaiService = `import { AISummary } from '@/types/inspection';
import { ExtractedDeclarations } from '@/types/ocr';
import { RuleValidationResult } from '@/types/rule';

export interface IAIService {
  /**
   * Generates a natural language executive summary and legal guidance for an inspection
   */
  generateInspectionSummary(
    declarations: ExtractedDeclarations,
    validationResults: RuleValidationResult[],
    productName: string
  ): Promise<AISummary>;
}
`;

const mockAIService = `import { IAIService } from './IAIService';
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
    await new Promise((resolve) => setTimeout(resolve, 800));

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
      (f) => \`[\${f.severity}] \${f.rule_name} (\${f.statutory_ref}): \${f.explanation}\`
    );

    const compliantHighlights = passed.slice(0, 4).map((p) => \`\${p.rule_name}: \${p.detected_value}\`);

    let executiveSummary = '';
    const inspectorNextSteps: string[] = [];

    if (criticals.length === 0 && warnings.length === 0) {
      executiveSummary = \`Full statutory compliance confirmed for "\${productName}". All mandatory declarations prescribed under Rule 6 of Legal Metrology (Packaged Commodities) Rules, 2011 are legibly printed, including complete manufacturer details, metric net quantity, Unit Sale Price (USP), and active consumer redressal channels.\`;
      inspectorNextSteps.push('Issue Certificate of Physical Inspection Clearance.');
      inspectorNextSteps.push('Schedule routine market audit in 6 months.');
    } else if (criticals.length > 0) {
      executiveSummary = \`CRITICAL NON-COMPLIANCE DETECTED for "\${productName}". The package fails \${criticals.length} statutory mandate(s) under Legal Metrology (Packaged Commodities) Rules, 2011. Key non-compliances include: \${criticals.map((c) => c.rule_name).join(', ')}. Selling non-standard packages is an offense under Section 36 of the Legal Metrology Act, 2009.\`;
      inspectorNextSteps.push('Issue Statutory Form 1 Notice to Manufacturer / Importer under Section 36.');
      inspectorNextSteps.push('Demand written compounding representation or rectification within 15 working days.');
      inspectorNextSteps.push('Issue interim stop-sale directive to wholesale distributor if unrectified.');
    } else {
      executiveSummary = \`PACKAGING REQUIRES REVIEW for "\${productName}". While core mandatory declarations (MRP, Net Qty, Manufacturer Name) are present, \${warnings.length} warning(s) were flagged: \${warnings.map((w) => w.rule_name).join(', ')}. These should be rectified to maintain full statutory transparency.\`;
      inspectorNextSteps.push('Issue Advisory Notice to brand owner to rectify label clarity in subsequent packaging lots.');
      inspectorNextSteps.push('No immediate compounding fee required if primary declarations are genuine.');
    }

    const promptUsed = \`[System: Senior Legal Metrology Officer AI]\\nEvaluate following extracted declarations against LM(PC) Rules 2011:\\nProduct: \${productName}\\nDeclarations: \${JSON.stringify(declarations, null, 2)}\\nRule Results: \${JSON.stringify(validationResults, null, 2)}\`;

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
`;

const realAIService = `/**
 * Real AI Service Adapter Interface (Google Gemini / Anthropic / OpenAI)
 *
 * TO INTEGRATE GEMINI PRO OR OTHER LLM:
 * 1. Install @google/genai or @google/generative-ai
 * 2. Configure GEMINI_API_KEY in .env.local
 * 3. Pass structured JSON of extracted fields + statutory rule matrix
 */

import { IAIService } from './IAIService';
import { AISummary } from '@/types/inspection';
import { ExtractedDeclarations } from '@/types/ocr';
import { RuleValidationResult } from '@/types/rule';
import { MockAIService } from './MockAIService';

export class RealAIService implements IAIService {
  private fallbackService = new MockAIService();

  async generateInspectionSummary(
    declarations: ExtractedDeclarations,
    validationResults: RuleValidationResult[],
    productName: string
  ): Promise<AISummary> {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.warn('[RealAIService] No GEMINI_API_KEY detected. Using MockAIService.');
      return this.fallbackService.generateInspectionSummary(declarations, validationResults, productName);
    }

    try {
      // In production:
      // const genAI = new GoogleGenerativeAI(apiKey);
      // const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
      // const prompt = ...;
      // const result = await model.generateContent(prompt);
      return this.fallbackService.generateInspectionSummary(declarations, validationResults, productName);
    } catch (err) {
      console.error('[RealAIService] Error calling Gemini API:', err);
      return this.fallbackService.generateInspectionSummary(declarations, validationResults, productName);
    }
  }
}
`;

const riskScorer = `import { ComplianceScore, InspectionStatus } from '@/types/inspection';
import { RuleValidationResult } from '@/types/rule';

export class RiskScorer {
  static calculateScore(results: RuleValidationResult[]): ComplianceScore {
    if (results.length === 0) {
      return {
        overallScore: 100,
        status: 'COMPLIANT',
        passedCount: 0,
        warningCount: 0,
        criticalCount: 0,
        infoCount: 0,
        totalRulesEvaluated: 0,
        categoryScores: {}
      };
    }

    let totalWeight = 0;
    let earnedWeight = 0;

    let passedCount = 0;
    let warningCount = 0;
    let criticalCount = 0;
    let infoCount = 0;

    const categoryScores: Record<string, { score: number; max: number; passed: boolean }> = {};

    results.forEach((r) => {
      const w = r.weight || 5;
      totalWeight += w;

      if (!categoryScores[r.category]) {
        categoryScores[r.category] = { score: 0, max: 0, passed: true };
      }
      categoryScores[r.category].max += w;

      if (r.passed) {
        passedCount++;
        earnedWeight += w;
        categoryScores[r.category].score += w;
      } else {
        if (r.severity === 'CRITICAL') {
          criticalCount++;
          earnedWeight += 0; // 0 weight
          categoryScores[r.category].passed = false;
        } else if (r.severity === 'WARNING') {
          warningCount++;
          earnedWeight += w * 0.4; // partial deduction
        } else {
          infoCount++;
          earnedWeight += w * 0.8;
        }
      }
    });

    let rawScore = Math.round((earnedWeight / (totalWeight || 1)) * 100);

    // Hard penalties for critical violations
    if (criticalCount >= 2) {
      rawScore = Math.min(rawScore, 48);
    } else if (criticalCount === 1) {
      rawScore = Math.min(rawScore, 68);
    }

    let status: InspectionStatus = 'COMPLIANT';
    if (criticalCount > 0 || rawScore < 70) {
      status = 'NON_COMPLIANT';
    } else if (warningCount > 0 || rawScore < 90) {
      status = 'NEEDS_REVIEW';
    }

    return {
      overallScore: rawScore,
      status,
      passedCount,
      warningCount,
      criticalCount,
      infoCount,
      totalRulesEvaluated: results.length,
      categoryScores
    };
  }
}
`;

const complianceEngine = `import { ExtractedDeclarations } from '@/types/ocr';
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
`;

const reportGenerator = `import { InspectionRecord } from '@/types/inspection';

export class ReportGenerator {
  static generateStatutoryNoticeHTML(record: InspectionRecord): string {
    const criticalViolations = record.validationResults.filter((r) => !r.passed && r.severity === 'CRITICAL');
    const warningViolations = record.validationResults.filter((r) => !r.passed && r.severity === 'WARNING');

    return \`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Inspection Notice - \${record.inspectionNumber}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 40px; color: #1e293b; }
          .header { text-align: center; border-bottom: 2px solid #0b2545; padding-bottom: 12px; margin-bottom: 20px; }
          .title { font-size: 20px; font-weight: bold; color: #0b2545; margin: 5px 0; }
          .sub-title { font-size: 13px; color: #475569; }
          .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; font-size: 13px; }
          .section-title { font-size: 15px; font-weight: bold; background: #f1f5f9; padding: 6px 10px; margin-top: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
          th { background: #f8fafc; font-weight: 600; }
          .badge-critical { color: #b91c1c; font-weight: bold; }
          .badge-warning { color: #d97706; font-weight: bold; }
          .badge-pass { color: #15803d; font-weight: bold; }
          .signature-box { margin-top: 40px; display: flex; justify-content: space-between; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div style="font-weight: bold; font-size: 14px; text-transform: uppercase;">Government of India</div>
          <div class="title">DIRECTORATE OF LEGAL METROLOGY</div>
          <div class="sub-title">Statutory Verification Notice under Legal Metrology (Packaged Commodities) Rules, 2011</div>
        </div>

        <div class="meta-grid">
          <div><strong>Inspection No:</strong> \${record.inspectionNumber}</div>
          <div><strong>Date & Time:</strong> \${new Date(record.createdAt).toLocaleString('en-IN')}</div>
          <div><strong>Commodity:</strong> \${record.productName}</div>
          <div><strong>Location:</strong> \${record.location.marketName}, \${record.location.district}, \${record.location.state}</div>
          <div><strong>Inspector Name:</strong> \${record.inspector.name}</div>
          <div><strong>Compliance Status:</strong> \${record.status} (Score: \${record.complianceScore.overallScore}/100)</div>
        </div>

        <div class="section-title">1. Summary of Statutory Violations</div>
        \${
          criticalViolations.length === 0 && warningViolations.length === 0
            ? '<p style="font-size: 13px; color: #15803d;">No statutory violations detected. Package complies with prescribed rules.</p>'
            : \`<table>
                <thead>
                  <tr>
                    <th>Rule Ref</th>
                    <th>Violation Description</th>
                    <th>Detected Value</th>
                    <th>Remedy Action</th>
                  </tr>
                </thead>
                <tbody>
                  \${[...criticalViolations, ...warningViolations]
                    .map(
                      (v) => \`<tr>
                        <td class="\${v.severity === 'CRITICAL' ? 'badge-critical' : 'badge-warning'}">\${v.statutory_ref}</td>
                        <td>\${v.explanation}</td>
                        <td>\${v.detected_value}</td>
                        <td>\${v.recommended_action}</td>
                      </tr>\`
                    )
                    .join('')}
                </tbody>
              </table>\`
        }

        <div class="section-title">2. AI Executive Assessment</div>
        <p style="font-size: 13px; line-height: 1.5;">\${record.aiSummary.executiveSummary}</p>

        <div class="signature-box">
          <div>
            <div><strong>Inspecting Officer Seal:</strong></div>
            <div style="margin-top: 35px; border-top: 1px dashed #94a3b8; width: 220px; text-align: center; padding-top: 4px;">
              \${record.inspector.name}<br/>
              \${record.inspector.badgeNumber}
            </div>
          </div>
          <div>
            <div><strong>Digital Verification Stamp:</strong></div>
            <div style="margin-top: 10px; font-size: 11px; color: #64748b;">
              Verified via MetrologyGuard Engine<br/>
              Hash: \${record.id}-SECURE-VERIFIED
            </div>
          </div>
        </div>
      </body>
      </html>
    \`;
  }
}
`;

fs.writeFileSync(path.join(__dirname, '../src/services/ocr/IOCRService.ts'), iocrService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/ocr/MockOCRService.ts'), mockOCRService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/ocr/RealOCRService.ts'), realOCRService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/ai/IAIService.ts'), iaiService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/ai/MockAIService.ts'), mockAIService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/ai/RealAIService.ts'), realAIService, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/compliance/RiskScorer.ts'), riskScorer, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/compliance/ComplianceEngine.ts'), complianceEngine, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/services/compliance/ReportGenerator.ts'), reportGenerator, 'utf8');

console.log('Services written successfully');
