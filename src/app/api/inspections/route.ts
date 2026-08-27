import { NextRequest, NextResponse } from 'next/server';
import { MOCK_INSPECTIONS } from '@/data/mockInspections';

export async function GET(req: NextRequest) {
  return NextResponse.json({
    success: true,
    data: MOCK_INSPECTIONS
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      data: {
        id: 'INSP-' + Date.now(),
        ...body,
        createdAt: new Date().toISOString()
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
