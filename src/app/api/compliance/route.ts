import { NextRequest, NextResponse } from 'next/server';
import { complianceEngine } from '@/services/compliance/ComplianceEngine';
import { ExtractedDeclarations } from '@/types/ocr';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { declarations, productName } = body;

    if (!declarations) {
      return NextResponse.json(
        { success: false, error: 'Missing declarations payload' },
        { status: 400 }
      );
    }

    const result = await complianceEngine.runFullAnalysis(
      declarations as ExtractedDeclarations,
      productName || 'Packaged Commodity'
    );

    return NextResponse.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Compliance evaluation failed' },
      { status: 500 }
    );
  }
}
