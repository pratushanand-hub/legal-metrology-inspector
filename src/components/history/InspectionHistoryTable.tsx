'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { InspectionRecord } from '@/types/inspection';
import { getStatusBadgeInfo, formatDate } from '@/lib/utils';
import { Search, Download, Eye, ArrowUpDown, Trash2 } from 'lucide-react';
import { AppStorage } from '@/lib/storage';

interface InspectionHistoryTableProps {
  initialInspections: InspectionRecord[];
  initialSearch?: string;
}

export function InspectionHistoryTable({ initialInspections, initialSearch = '' }: InspectionHistoryTableProps) {
  const [inspections, setInspections] = useState<InspectionRecord[]>(initialInspections);
  const [search, setSearch] = useState(initialSearch);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this inspection record?')) {
      AppStorage.deleteInspection(id);
      setInspections((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleExportCSV = () => {
    const headers = ['InspectionNo', 'Product', 'Commodity', 'Score', 'Status', 'Date', 'Inspector', 'District'];
    const rows = inspections.map((i) => [
      i.inspectionNumber,
      `"${i.productName}"`,
      `"${i.commodityType}"`,
      i.complianceScore.overallScore,
      i.status,
      i.createdAt,
      `"${i.inspector.name}"`,
      `"${i.location.district}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `legal_metrology_inspections_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filtered = inspections
    .filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        item.productName.toLowerCase().includes(q) ||
        item.inspectionNumber.toLowerCase().includes(q) ||
        item.commodityType.toLowerCase().includes(q) ||
        item.barcode?.toLowerCase().includes(q) ||
        item.location.district.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        const dateA = new Date(a.createdAt).getTime();
        const dateB = new Date(b.createdAt).getTime();
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      } else {
        const sA = a.complianceScore.overallScore;
        const sB = b.complianceScore.overallScore;
        return sortOrder === 'desc' ? sB - sA : sA - sB;
      }
    });

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by product, barcode, inspection #..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
        </div>

        {/* Status Filter & CSV Export */}
        <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Statuses ({inspections.length})</option>
            <option value="COMPLIANT">Compliant Only</option>
            <option value="NEEDS_REVIEW">Needs Review Only</option>
            <option value="NON_COMPLIANT">Non-Compliant Only</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSortBy((prev) => (prev === 'date' ? 'score' : 'date'));
              setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'));
            }}
            className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-medium text-slate-700 flex items-center gap-1 border border-slate-300 transition-colors"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort: {sortBy === 'date' ? 'Date' : 'Score'} ({sortOrder})</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-semibold">
              <th className="py-2.5 px-3">Inspection #</th>
              <th className="py-2.5 px-3">Commodity Particulars</th>
              <th className="py-2.5 px-3">Sampling Location</th>
              <th className="py-2.5 px-3">Date</th>
              <th className="py-2.5 px-3">Score</th>
              <th className="py-2.5 px-3">Violations</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-400">
                  No inspection records match your search criteria.
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const statusInfo = getStatusBadgeInfo(item.status);
                const criticals = item.validationResults.filter((r) => !r.passed && r.severity === 'CRITICAL').length;
                const warnings = item.validationResults.filter((r) => !r.passed && r.severity === 'WARNING').length;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-blue-900 whitespace-nowrap">
                      <Link href={`/history/${item.id}`} className="hover:underline">
                        {item.inspectionNumber}
                      </Link>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-900 line-clamp-1">{item.productName}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {item.barcode ? `EAN: ${item.barcode}` : item.commodityType}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">
                      <div>{item.location.marketName}</div>
                      <div className="text-[10px] text-slate-400">{item.location.district}, {item.location.state}</div>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="font-bold text-slate-900">{item.complianceScore.overallScore}</span>
                      <span className="text-[10px] text-slate-400">/100</span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {criticals > 0 ? (
                        <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-1.5 py-0.5 rounded">
                          {criticals} Critical
                        </span>
                      ) : warnings > 0 ? (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                          {warnings} Warnings
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          0 Violations
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusInfo.bg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></span>
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/history/${item.id}`}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 text-blue-700 rounded text-xs font-semibold inline-flex items-center gap-1 transition-colors border border-slate-200"
                        >
                          <Eye className="w-3 h-3" />
                          <span>View</span>
                        </Link>
                        <button
                          onClick={(e) => handleDelete(item.id, e)}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 transition-colors"
                          title="Delete inspection"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
