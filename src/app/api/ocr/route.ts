import { NextRequest, NextResponse } from 'next/server';
import { ocrService } from '@/services/ocr/MockOCRService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageSource, scenarioId } = body;

    const result = await ocrService.extractDeclarations(imageSource || '', {
      selectedScenarioId: scenarioId
    });

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'OCR extraction failed' },
      { status: 500 }
    );
  }
}
