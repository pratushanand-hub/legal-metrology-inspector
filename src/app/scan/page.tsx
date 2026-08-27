'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { PackagedProduct } from '@/types/product';
import { ExtractedDeclarations, OCRResult } from '@/types/ocr';
import { InspectionRecord, InspectionStatus } from '@/types/inspection';
import { RuleValidationResult } from '@/types/rule';
import { ocrService } from '@/services/ocr/MockOCRService';
import { complianceEngine } from '@/services/compliance/ComplianceEngine';
import { AppStorage } from '@/lib/storage';
import { Dropzone } from '@/components/scanner/Dropzone';
import { DemoProductPicker } from '@/components/scanner/DemoProductPicker';
import { ProcessingAnimation } from '@/components/scanner/ProcessingAnimation';
import { ExtractedFieldsForm } from '@/components/extraction/ExtractedFieldsForm';
import { BoundingBoxOverlay } from '@/components/extraction/BoundingBoxOverlay';
import { ScoreGauge } from '@/components/compliance/ScoreGauge';
import { ViolationCards } from '@/components/compliance/ViolationCards';
import { RuleMatrix } from '@/components/compliance/RuleMatrix';
import { AISummaryCard } from '@/components/ai/AISummaryCard';
import { OfficialInspectionNotice } from '@/components/reports/OfficialInspectionNotice';
import { 
  Sparkles, 
  Save, 
  FileText, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft,
  Share2,
  Printer
} from 'lucide-react';

function ScanPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Workflow State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [productName, setProductName] = useState<string>('Custom Packaged Commodity');
  const [commodityType, setCommodityType] = useState<string>('Packaged Food');
  const [barcode, setBarcode] = useState<string>('');
  const [currentProduct, setCurrentProduct] = useState<PackagedProduct | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isReevaluating, setIsReevaluating] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);
  const [showOfficialNotice, setShowOfficialNotice] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Analysis Data
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [declarations, setDeclarations] = useState<ExtractedDeclarations | null>(null);
  const [validationResults, setValidationResults] = useState<RuleValidationResult[]>([]);
  const [complianceScore, setComplianceScore] = useState<any>(null);
  const [aiSummary, setAiSummary] = useState<any>(null);
  const [focusedFieldKey, setFocusedFieldKey] = useState<string | null>(null);

  // Check demo param
  useEffect(() => {
    const demoId = searchParams.get('demo');
    if (demoId) {
      const p = MOCK_PRODUCTS.find((item) => item.id === demoId);
      if (p) {
        handleSelectDemoProduct(p);
      }
    }
  }, [searchParams]);

  const handleSelectDemoProduct = (p: PackagedProduct) => {
    setCurrentProduct(p);
    setSelectedImage(p.imageUrl);
    setProductName(p.name);
    setCommodityType(p.category);
    setBarcode(p.barcode);
    setAnalysisDone(false);
    setShowOfficialNotice(false);
    setSavedSuccess(false);
  };

  const handleImageSelected = (imageSource: string | File, fileName?: string) => {
    if (typeof imageSource === 'string') {
      setSelectedImage(imageSource);
      setProductName(fileName?.replace(/\.[^/.]+$/, '') || 'Custom Packaged Commodity');
      setCurrentProduct(null);
      setAnalysisDone(false);
    }
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setCurrentProduct(null);
    setAnalysisDone(false);
    setShowOfficialNotice(false);
  };

  const handleStartAnalysis = async () => {
    if (!selectedImage) return;
    setIsProcessing(true);
  };

  const handleProcessingComplete = async () => {
    try {
      // 1. Run OCR extraction
      const result = await ocrService.extractDeclarations(selectedImage || '', {
        selectedScenarioId: currentProduct?.id
      });
      setOcrResult(result);
      setDeclarations(result.declarations);

      // 2. Run Compliance Engine
      const { validationResults: vResults, complianceScore: cScore, aiSummary: aiSum } =
        await complianceEngine.runFullAnalysis(result.declarations, productName);

      setValidationResults(vResults);
      setComplianceScore(cScore);
      setAiSummary(aiSum);
      setAnalysisDone(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReevaluate = () => {
    if (!declarations) return;
    setIsReevaluating(true);
    setTimeout(() => {
      const { validationResults: vResults, complianceScore: cScore } =
        complianceEngine.evaluateDeclarations(declarations);
      setValidationResults(vResults);
      setComplianceScore(cScore);
      setIsReevaluating(false);
    }, 400);
  };

  const handleSaveInspection = () => {
    if (!declarations || !complianceScore || !aiSummary) return;

    const currentUser = AppStorage.getCurrentUser();
    const newRecord: InspectionRecord = {
      id: 'INSP-' + Date.now(),
      inspectionNumber: 'LM-DEL-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      inspector: currentUser,
      productName,
      brandName: currentProduct?.brand || 'Packaged Commodity Brand',
      commodityType,
      barcode: barcode || declarations.barcode?.value || '890' + Math.floor(1000000000 + Math.random() * 9000000000),
      imageUrl: selectedImage || 'https://images.unsplash.com/photo-1586201375761-83865001e31c',
      declarations,
      complianceScore,
      validationResults,
      aiSummary,
      status: complianceScore.status,
      location: {
        district: 'Central Delhi',
        state: 'Delhi (NCT)',
        marketName: 'Connaught Place Retail Market',
        latitude: 28.6304,
        longitude: 77.2177
      },
      noticeIssued: complianceScore.status === 'NON_COMPLIANT'
    };

    AppStorage.addInspection(newRecord);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  // If viewing official notice
  if (showOfficialNotice && declarations && complianceScore && aiSummary) {
    const mockRecord: InspectionRecord = {
      id: 'INSP-TEMP',
      inspectionNumber: 'LM-DEL-2026-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      inspector: AppStorage.getCurrentUser(),
      productName,
      commodityType,
      barcode,
      imageUrl: selectedImage || '',
      declarations,
      complianceScore,
      validationResults,
      aiSummary,
      status: complianceScore.status,
      location: {
        district: 'Central Delhi',
        state: 'Delhi (NCT)',
        marketName: 'Khari Baoli Wholesale Market'
      }
    };

    return (
      <OfficialInspectionNotice
        inspection={mockRecord}
        onBack={() => setShowOfficialNotice(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span>New Packaged Commodity Inspection</span>
          </h1>
          <p className="text-xs text-slate-500">
            Upload package photos, extract 20+ declarations, and test statutory Legal Metrology compliance.
          </p>
        </div>

        {analysisDone && (
          <div className="flex items-center gap-2 flex-wrap">
            {savedSuccess && (
              <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 animate-fade-in">
                ✓ Saved to Inspection History
              </span>
            )}

            <button
              type="button"
              onClick={handleSaveInspection}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-amber-300" />
              <span>Save Inspection</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOfficialNotice(true)}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-amber-300" />
              <span>Generate Form LM-01 Notice</span>
            </button>
          </div>
        )}
      </div>

      {/* Stage 1: Upload Dropzone & Demo Scenarios */}
      {!analysisDone && !isProcessing && (
        <div className="space-y-6">
          <Dropzone
            onImageSelected={handleImageSelected}
            selectedImage={selectedImage}
            onClearImage={handleClearImage}
            onAnalyze={handleStartAnalysis}
            isAnalyzing={isProcessing}
          />

          <DemoProductPicker
            onSelectProduct={handleSelectDemoProduct}
            selectedProductId={currentProduct?.id}
          />
        </div>
      )}

      {/* Stage 2: Processing Animation */}
      {isProcessing && (
        <ProcessingAnimation onComplete={handleProcessingComplete} />
      )}

      {/* Stage 3: Analysis Results View */}
      {analysisDone && declarations && complianceScore && (
        <div className="space-y-6">
          {/* Top Score & AI Briefing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ScoreGauge score={complianceScore} />
            </div>
            <div className="lg:col-span-2">
              <AISummaryCard
                aiSummary={aiSummary}
                productName={productName}
              />
            </div>
          </div>

          {/* Violations Breakdown */}
          <ViolationCards validationResults={validationResults} />

          {/* Main Side-by-Side: Image Overlay & Extracted Declarations Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Package Image with Bounding Boxes */}
            <div>
              <BoundingBoxOverlay
                imageUrl={selectedImage || ''}
                boundingBoxes={ocrResult?.boundingBoxes || []}
                focusedFieldKey={focusedFieldKey}
              />
            </div>

            {/* Right: Extracted Declarations Form */}
            <div>
              <ExtractedFieldsForm
                declarations={declarations}
                onChange={setDeclarations}
                onReevaluate={handleReevaluate}
                onFocusField={setFocusedFieldKey}
                isReevaluating={isReevaluating}
              />
            </div>
          </div>

          {/* Complete Statutory Rule Matrix */}
          <RuleMatrix validationResults={validationResults} />

          {/* Bottom Action Footer */}
          <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
            <button
              onClick={() => {
                setAnalysisDone(false);
                setSelectedImage(null);
                setCurrentProduct(null);
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Scan Another Product</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveInspection}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Save className="w-3.5 h-3.5 text-amber-300" />
                <span>Save to History</span>
              </button>

              <button
                type="button"
                onClick={() => setShowOfficialNotice(true)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-amber-300" />
                <span>Generate Official Statutory Notice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ScanPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-xs text-slate-500">Loading Inspection Scanner...</div>}>
      <ScanPageContent />
    </Suspense>
  );
}
