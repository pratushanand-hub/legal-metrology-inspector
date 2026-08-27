/**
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
