import { IOCRService } from './IOCRService';
import { OCRResult, ExtractedDeclarations, BoundingBox } from '@/types/ocr';
import { MOCK_PRODUCTS } from '@/data/mockProducts';

export class MockOCRService implements IOCRService {
  async extractDeclarations(
    imageSource: File | Blob | string,
    options?: { preferredLanguage?: string; enhanceContrast?: boolean; selectedScenarioId?: string }
  ): Promise<OCRResult> {
    // Realistic OCR delay simulation
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Match scenario if provided or pick default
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
      .map((f) => fieldToText(f.label, f.value))
      .join('\n');

    return {
      rawText,
      declarations,
      confidenceAverage: 94.2,
      processingTimeMs: 840,
      imageDimensions: { width: 800, height: 1000 },
      boundingBoxes
    };
  }
}

function fieldToText(label: string, value: string): string {
  return label + ': ' + value;
}

export const ocrService = new MockOCRService();
