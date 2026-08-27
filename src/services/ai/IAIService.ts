import { AISummary } from '@/types/inspection';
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
