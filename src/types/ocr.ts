export interface BoundingBox {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  label?: string;
}

export type FieldStatus = 'detected' | 'uncertain' | 'missing' | 'edited';

export interface ExtractedField {
  key: string;
  label: string;
  value: string;
  confidence: number; // 0 to 100
  status: FieldStatus;
  boundingBox?: BoundingBox;
  category: 'identity' | 'quantity' | 'pricing' | 'origin' | 'contact' | 'dates' | 'regulatory';
  statutoryRuleRef?: string;
}

export interface ExtractedDeclarations {
  productName: ExtractedField;
  commodityName: ExtractedField;
  manufacturerName: ExtractedField;
  manufacturerAddress: ExtractedField;
  packerName: ExtractedField;
  packerAddress: ExtractedField;
  importerName: ExtractedField;
  importerAddress: ExtractedField;
  countryOfOrigin: ExtractedField;
  netQuantity: ExtractedField;
  netQuantityUnit: ExtractedField;
  mrp: ExtractedField;
  mrpInclusiveTax: ExtractedField;
  unitSalePrice: ExtractedField;
  consumerCareName: ExtractedField;
  consumerCarePhone: ExtractedField;
  consumerCareEmail: ExtractedField;
  consumerCareAddress: ExtractedField;
  mfgMonthYear: ExtractedField;
  expiryDate: ExtractedField;
  batchNumber: ExtractedField;
  barcode: ExtractedField;
  fssaiNumber: ExtractedField;
  dimensions: ExtractedField;
  fontHeightMm: ExtractedField;
}

export interface OCRResult {
  rawText: string;
  declarations: ExtractedDeclarations;
  confidenceAverage: number;
  processingTimeMs: number;
  imageDimensions?: { width: number; height: number };
  boundingBoxes: BoundingBox[];
}
