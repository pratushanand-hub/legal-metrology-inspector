import { OCRResult } from '@/types/ocr';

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
