'use client';

import React from 'react';
import Link from 'next/link';
import { InspectionRecord } from '@/types/inspection';
import { getStatusBadgeInfo, formatDate } from '@/lib/utils';
import { Eye, ArrowRight, FileCheck2, ExternalLink } from 'lucide-react';

interface RecentInspectionsProps {
  inspections: InspectionRecord[];
}

export function RecentInspections({ inspections }: RecentInspectionsProps) {
  const recent = inspections.slice(0, 6);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4 text-blue-600" />
            <span>Recent Market Inspections</span>
          </h3>
          <p className="text-xs text-slate-500">
            Latest packaged goods evaluated with Legal Metrology AI
          </p>
        </div>

        <Link
          href="/history"
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
        >
          <span>View All History</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-semibold">
              <th className="py-2.5 px-3">Inspection #</th>
              <th className="py-2.5 px-3">Commodity &amp; Brand</th>
              <th className="py-2.5 px-3">Date &amp; Time</th>
              <th className="py-2.5 px-3">Inspector</th>
              <th className="py-2.5 px-3">Score</th>
              <th className="py-2.5 px-3">Compliance Status</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recent.map((item) => {
              const statusInfo = getStatusBadgeInfo(item.status);
              return (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-blue-900">
                    <Link href={`/history/${item.id}`} className="hover:underline">
                      {item.inspectionNumber}
                    </Link>
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="font-semibold text-slate-900 line-clamp-1">{item.productName}</div>
                    <div className="text-[11px] text-slate-500">{item.commodityType}</div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                    {formatDate(item.createdAt)}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">
                    {item.inspector.name.split(' ')[0]} ({item.location.district})
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="font-bold text-slate-800">{item.complianceScore.overallScore}</span>
                    <span className="text-[10px] text-slate-400">/100</span>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.bg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <Link
                      href={`/history/${item.id}`}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 text-blue-700 rounded text-xs font-semibold inline-flex items-center gap-1 transition-colors border border-slate-200"
                    >
                      <Eye className="w-3 h-3" />
                      <span>Review</span>
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
