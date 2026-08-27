'use client';

import React from 'react';
import { InspectionRecord } from '@/types/inspection';
import { ShieldCheck, AlertTriangle, XCircle, FileSpreadsheet, TrendingUp, CheckCircle2 } from 'lucide-react';

interface StatCardsProps {
  inspections: InspectionRecord[];
}

export function StatCards({ inspections }: StatCardsProps) {
  const total = inspections.length;
  const compliant = inspections.filter((i) => i.status === 'COMPLIANT').length;
  const needsReview = inspections.filter((i) => i.status === 'NEEDS_REVIEW').length;
  const nonCompliant = inspections.filter((i) => i.status === 'NON_COMPLIANT').length;

  const totalScore = inspections.reduce((acc, i) => acc + i.complianceScore.overallScore, 0);
  const avgScore = total > 0 ? Math.round(totalScore / total) : 0;
  const compliantRate = total > 0 ? Math.round((compliant / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {/* 1. Total Inspections */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Total Scans
          </span>
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <FileSpreadsheet className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-slate-900 leading-tight">
          {total}
        </div>
        <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
          <span className="text-emerald-600 font-semibold flex items-center">
            <TrendingUp className="w-3 h-3 inline mr-0.5" /> +14%
          </span>
          <span>vs last week</span>
        </div>
      </div>

      {/* 2. Compliant Products */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Compliant
          </span>
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-emerald-700 leading-tight">
          {compliant}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          <span className="font-semibold text-emerald-700">{compliantRate}%</span> of total packages
        </div>
      </div>

      {/* 3. Under Review */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Under Review
          </span>
          <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-amber-700 leading-tight">
          {needsReview}
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          Label / date warnings
        </div>
      </div>

      {/* 4. Critical Violations */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Non-Compliant
          </span>
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
            <XCircle className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-rose-700 leading-tight">
          {nonCompliant}
        </div>
        <div className="text-[11px] text-rose-600 mt-1 font-medium">
          Section 36 Notices issued
        </div>
      </div>

      {/* 5. Avg Compliance Score */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Avg Score
          </span>
          <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="text-2xl font-black text-purple-900 leading-tight">
          {avgScore}<span className="text-sm font-normal text-slate-400">/100</span>
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          Zonal average metric
        </div>
      </div>
    </div>
  );
}
