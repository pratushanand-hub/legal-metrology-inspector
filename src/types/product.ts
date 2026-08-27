import { ExtractedDeclarations } from './ocr';

export interface PackagedProduct {
  id: string;
  name: string;
  category: string;
  brand: string;
  packageType: string;
  imageUrl: string;
  barcode: string;
  defaultDeclarations: ExtractedDeclarations;
  scenarioType: 'compliant' | 'warnings' | 'critical' | 'imported' | 'high_risk';
  description: string;
  testCaseRationale: string;
}
