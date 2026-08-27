'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { AppStorage } from '@/lib/storage';
import { InspectionRecord } from '@/types/inspection';
import { ScoreGauge } from '@/components/compliance/ScoreGauge';
import { ViolationCards } from '@/components/compliance/ViolationCards';
import { RuleMatrix } from '@/components/compliance/RuleMatrix';
import { AISummaryCard } from '@/components/ai/AISummaryCard';
import { OfficialInspectionNotice } from '@/components/reports/OfficialInspectionNotice';
import { BoundingBoxOverlay } from '@/components/extraction/BoundingBoxOverlay';
import { getStatusBadgeInfo, formatDate } from '@/lib/utils';
import { 
  ArrowLeft, 
  FileText, 
  Printer, 
  Tag, 
  Scale, 
  ShieldCheck, 
  Clock, 
  User, 
  MapPin
} from 'lucide-react';

export default function InspectionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [inspection, setInspection] = useState<InspectionRecord | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'notice' | 'matrix' | 'declarations'>('overview');

  useEffect(() => {
    const item = AppStorage.getInspectionById(id);
    if (item) {
      setInspection(item);
    }
  }, [id]);

  if (!inspection) {
    return (
      <div className="p-12 text-center space-y-4">
        <h3 className="text-base font-bold text-slate-800">Inspection Record Not Found</h3>
        <p className="text-xs text-slate-500">The requested inspection ID does not exist in local database.</p>
        <Link
          href="/history"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold inline-block"
        >
          Return to Inspection History
        </Link>
      </div>
    );
  }

  const statusInfo = getStatusBadgeInfo(inspection.status);

  if (activeTab === 'notice') {
    return (
      <OfficialInspectionNotice
        inspection={inspection}
        onBack={() => setActiveTab('overview')}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Banner Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/history"
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
            title="Back to history"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-blue-900">
                {inspection.inspectionNumber}
              </span>
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.bg}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                {statusInfo.label}
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
              {inspection.productName}
            </h1>
          </div>
        </div>

        {/* Tab & Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'overview' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'matrix' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Rule Matrix
            </button>
            <button
              onClick={() => setActiveTab('declarations')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'declarations' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Label Fields
            </button>
          </div>

          <button
            onClick={() => setActiveTab('notice')}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-amber-300" />
            <span>Official Form LM-01 Notice</span>
          </button>
        </div>
      </div>

      {/* Meta Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-slate-200 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Clock className="w-4 h-4 text-slate-400" />
          <div>
            <span className="text-[10px] text-slate-400 block">Inspected At</span>
            <span className="font-medium text-slate-800">{formatDate(inspection.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <User className="w-4 h-4 text-slate-400" />
          <div>
            <span className="text-[10px] text-slate-400 block">Inspecting Officer</span>
            <span className="font-medium text-slate-800">{inspection.inspector.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <MapPin className="w-4 h-4 text-slate-400" />
          <div>
            <span className="text-[10px] text-slate-400 block">Market Location</span>
            <span className="font-medium text-slate-800">{inspection.location.marketName}, {inspection.location.district}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <Scale className="w-4 h-4 text-slate-400" />
          <div>
            <span className="text-[10px] text-slate-400 block">Declared Net Qty</span>
            <span className="font-medium text-slate-800">{inspection.declarations.netQuantity?.value || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ScoreGauge score={inspection.complianceScore} />
            </div>
            <div className="lg:col-span-2">
              <AISummaryCard
                aiSummary={inspection.aiSummary}
                productName={inspection.productName}
              />
            </div>
          </div>

          <ViolationCards validationResults={inspection.validationResults} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BoundingBoxOverlay
              imageUrl={inspection.imageUrl}
              boundingBoxes={Object.values(inspection.declarations)
                .filter((f) => f.boundingBox)
                .map((f) => ({ ...f.boundingBox!, label: f.label }))}
            />

            {/* Structured Declarations Summary Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 text-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 pb-2 border-b">
                Key Declarations Extracted
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">MRP</span>
                  <span className="font-bold text-slate-900">{inspection.declarations.mrp?.value || 'Missing'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Unit Sale Price (USP)</span>
                  <span className="font-bold text-purple-900">{inspection.declarations.unitSalePrice?.value || 'Not Declared'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Month/Year Mfg</span>
                  <span className="font-semibold text-slate-800">{inspection.declarations.mfgMonthYear?.value || 'Missing'}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Country of Origin</span>
                  <span className="font-semibold text-slate-800">{inspection.declarations.countryOfOrigin?.value || 'Missing'}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[10px] text-slate-400 block">Manufacturer</span>
                  <span className="font-medium text-slate-800">{inspection.declarations.manufacturerName?.value}</span>
                  <div className="text-[11px] text-slate-500">{inspection.declarations.manufacturerAddress?.value}</div>
                </div>
                <div className="col-span-2">
                  <span className="text-[10px] text-slate-400 block">Consumer Care Helpline &amp; Email</span>
                  <span className="font-medium text-slate-800">
                    {inspection.declarations.consumerCarePhone?.value || 'No Phone'}, {inspection.declarations.consumerCareEmail?.value || 'No Email'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Matrix */}
      {activeTab === 'matrix' && (
        <RuleMatrix validationResults={inspection.validationResults} />
      )}

      {/* Tab: Declarations Table */}
      {activeTab === 'declarations' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 pb-3 border-b mb-3">
            All 22+ Mandatory &amp; Regulatory Label Declarations
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-y text-slate-600 font-semibold">
                  <th className="py-2 px-3 text-left">Declaration Field</th>
                  <th className="py-2 px-3 text-left">Extracted Value</th>
                  <th className="py-2 px-3 text-left">Status</th>
                  <th className="py-2 px-3 text-left">Confidence</th>
                  <th className="py-2 px-3 text-left">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {Object.entries(inspection.declarations).map(([key, field]) => (
                  <tr key={key} className="hover:bg-slate-50">
                    <td className="py-2 px-3 font-semibold text-slate-800">{field.label}</td>
                    <td className="py-2 px-3 text-slate-900">{field.value || '<Not Detected>'}</td>
                    <td className="py-2 px-3 font-mono text-[10px] font-bold uppercase">{field.status}</td>
                    <td className="py-2 px-3 font-mono text-[11px]">{field.confidence}%</td>
                    <td className="py-2 px-3 text-slate-500 uppercase text-[10px]">{field.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
