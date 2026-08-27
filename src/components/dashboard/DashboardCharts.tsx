'use client';

import React from 'react';
import { InspectionRecord } from '@/types/inspection';
import { BarChart3, PieChart, TrendingUp, AlertOctagon } from 'lucide-react';

interface DashboardChartsProps {
  inspections: InspectionRecord[];
}

export function DashboardCharts({ inspections }: DashboardChartsProps) {
  // Aggregate data for category violations
  const categoryViolations: Record<string, number> = {
    'Mandatory Identity (Rule 6)': 4,
    'Net Quantity & Units (Rule 12)': 5,
    'MRP & Unit Sale Price (GSR 779E)': 7,
    'Manufacturer Address': 3,
    'Consumer Grievance Email/Phone': 6,
    'Country of Origin': 2
  };

  const statusCounts = {
    compliant: inspections.filter((i) => i.status === 'COMPLIANT').length,
    needsReview: inspections.filter((i) => i.status === 'NEEDS_REVIEW').length,
    nonCompliant: inspections.filter((i) => i.status === 'NON_COMPLIANT').length
  };

  const total = inspections.length || 1;
  const compliantDeg = (statusCounts.compliant / total) * 360;
  const needsReviewDeg = (statusCounts.needsReview / total) * 360;

  // Monthly trend mock points
  const trendData = [
    { month: 'Mar', score: 74, scans: 22 },
    { month: 'Apr', score: 78, scans: 28 },
    { month: 'May', score: 81, scans: 35 },
    { month: 'Jun', score: 76, scans: 30 },
    { month: 'Jul', score: 84, scans: 42 },
    { month: 'Aug', score: 88, scans: 49 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 1. Monthly Compliance & Scans Trend */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm lg:col-span-2">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Inspection Volume &amp; Compliance Rate Trend</span>
            </h3>
            <span className="text-[11px] text-slate-500">
              6-Month zonal monitoring under Legal Metrology Directorate
            </span>
          </div>
          <span className="text-xs bg-slate-100 px-2.5 py-1 rounded text-slate-600 font-medium">
            2026 Season
          </span>
        </div>

        {/* Custom Bar & Line Chart Visualization */}
        <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-slate-200">
          {trendData.map((d, idx) => {
            const heightPercent = (d.scans / 60) * 100;
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="text-[10px] font-bold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  {d.score}% avg
                </div>
                <div className="w-full max-w-[42px] bg-slate-100 rounded-t-md overflow-hidden flex items-end h-40">
                  <div
                    className="w-full bg-blue-600 group-hover:bg-blue-500 rounded-t-md transition-all duration-500"
                    style={{ height: `${heightPercent}%` }}
                  ></div>
                </div>
                <span className="text-xs font-semibold text-slate-700">{d.month}</span>
                <span className="text-[10px] text-slate-400 -mt-1">{d.scans} scans</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 mt-3 pt-1">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-blue-600 rounded"></span> Monthly Scans
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-0.5 bg-emerald-500"></span> Compliance Score Trend (+14%)
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Central Zone IV</span>
        </div>
      </div>

      {/* 2. Status Distribution Donut */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="pb-3 mb-4 border-b border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <PieChart className="w-4 h-4 text-purple-600" />
            <span>Inspection Status Mix</span>
          </h3>
          <span className="text-[11px] text-slate-500">
            Compliance vs Non-Compliance Breakdown
          </span>
        </div>

        <div className="flex flex-col items-center justify-center py-2">
          {/* Custom SVG Donut */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 36 36" className="w-36 h-36 rotate-[-90deg]">
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#EF4444"
                strokeWidth="4"
              />
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeDasharray={`${(statusCounts.needsReview / total) * 100 + (statusCounts.compliant / total) * 100} 100`}
              />
              <circle
                cx="18"
                cy="18"
                r="15.915"
                fill="transparent"
                stroke="#10B981"
                strokeWidth="4"
                strokeDasharray={`${(statusCounts.compliant / total) * 100} 100`}
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-xl font-black text-slate-900 leading-none">{total}</span>
              <span className="text-[9px] text-slate-400 block font-bold uppercase">Total Scans</span>
            </div>
          </div>

          {/* Legend */}
          <div className="w-full space-y-2 mt-4 text-xs">
            <div className="flex items-center justify-between p-1.5 bg-emerald-50/60 rounded border border-emerald-100">
              <span className="flex items-center gap-1.5 text-emerald-800 font-medium">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                Compliant
              </span>
              <span className="font-bold text-emerald-900">{statusCounts.compliant} ({Math.round((statusCounts.compliant / total) * 100)}%)</span>
            </div>

            <div className="flex items-center justify-between p-1.5 bg-amber-50/60 rounded border border-amber-100">
              <span className="flex items-center gap-1.5 text-amber-800 font-medium">
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span>
                Needs Review
              </span>
              <span className="font-bold text-amber-900">{statusCounts.needsReview} ({Math.round((statusCounts.needsReview / total) * 100)}%)</span>
            </div>

            <div className="flex items-center justify-between p-1.5 bg-rose-50/60 rounded border border-rose-100">
              <span className="flex items-center gap-1.5 text-rose-800 font-medium">
                <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
                Non-Compliant
              </span>
              <span className="font-bold text-rose-900">{statusCounts.nonCompliant} ({Math.round((statusCounts.nonCompliant / total) * 100)}%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Top Violations by Legal Category */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm lg:col-span-3">
        <div className="pb-3 mb-3 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-rose-600" />
              <span>Most Frequent Statutory Violations by Category</span>
            </h3>
            <span className="text-[11px] text-slate-500">
              Violations recorded across FMCG, Edible Oils, Snacks and Cosmetics
            </span>
          </div>
          <span className="text-[11px] text-blue-600 font-semibold cursor-pointer">View Rule Matrix</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(categoryViolations).map(([category, count], idx) => (
            <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1.5">
                <span className="truncate pr-2">{category}</span>
                <span className="text-rose-700 font-bold bg-rose-100 px-2 py-0.5 rounded text-[10px]">
                  {count} Notices
                </span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full"
                  style={{ width: `${(count / 10) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
