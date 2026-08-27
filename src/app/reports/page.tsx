'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppStorage } from '@/lib/storage';
import { InspectionRecord } from '@/types/inspection';
import { FileCheck2, Printer, Search, Eye, Download, ShieldCheck, AlertOctagon } from 'lucide-react';
import { formatDate, getStatusBadgeInfo } from '@/lib/utils';

export default function ReportsPage() {
  const [inspections, setInspections] = useState<InspectionRecord[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setInspections(AppStorage.getInspections());
  }, []);

  const filtered = inspections.filter((i) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      i.inspectionNumber.toLowerCase().includes(q) ||
      i.productName.toLowerCase().includes(q) ||
      i.inspector.name.toLowerCase().includes(q) ||
      i.location.district.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-600" />
            <span>Official Reports &amp; Form LM-01 Statutory Notices</span>
          </h1>
          <p className="text-xs text-slate-500">
            Generate and export official verification certificates and show-cause notices for judicial enforcement.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-xs">
        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices by reference, product, inspector..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
        </div>
      </div>

      {/* Grid of Printable Reports */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => {
          const statusInfo = getStatusBadgeInfo(item.status);
          const isCritical = item.status === 'NON_COMPLIANT';

          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${
                isCritical ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
                  <span className="font-mono text-xs font-bold text-blue-900">
                    {item.inspectionNumber}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.bg}`}>
                    {statusInfo.label}
                  </span>
                </div>

                <h3 className="text-xs font-bold text-slate-900 line-clamp-2 mb-1">
                  {item.productName}
                </h3>
                <div className="text-[11px] text-slate-500 mb-3">
                  {item.commodityType} • {item.location.marketName}
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg text-[11px] text-slate-600 space-y-1 mb-3">
                  <div><strong>Date:</strong> {formatDate(item.createdAt)}</div>
                  <div><strong>Inspector:</strong> {item.inspector.name}</div>
                  <div><strong>Score:</strong> {item.complianceScore.overallScore}/100</div>
                </div>

                {isCritical ? (
                  <div className="text-[10px] font-bold text-rose-700 flex items-center gap-1 mb-3">
                    <AlertOctagon className="w-3.5 h-3.5" />
                    <span>Statutory Form 1 Show-Cause Notice Ready</span>
                  </div>
                ) : (
                  <div className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 mb-3">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Certificate of Verification Ready</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/history/${item.id}`}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Open Printable Notice</span>
                </Link>
                <Link
                  href={`/history/${item.id}`}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Details →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
