'use client';

import React, { useState } from 'react';
import { RuleValidationResult, RuleCategory } from '@/types/rule';
import { CheckCircle2, AlertTriangle, XCircle, Info, Filter, Scale } from 'lucide-react';
import { getSeverityBadgeInfo } from '@/lib/utils';

interface RuleMatrixProps {
  validationResults: RuleValidationResult[];
}

export function RuleMatrix({ validationResults }: RuleMatrixProps) {
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const filtered = validationResults.filter((r) => {
    if (filterSeverity === 'ALL') return true;
    if (filterSeverity === 'FAILED') return !r.passed;
    if (filterSeverity === 'PASSED') return r.passed;
    return r.severity === filterSeverity;
  });

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-blue-600" />
            <span>Complete Legal Metrology Rule Evaluation Matrix</span>
          </h3>
          <p className="text-xs text-slate-500">
            Evaluation log against all 12 statutory clauses under Legal Metrology Rules, 2011
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setFilterSeverity('ALL')}
            className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
              filterSeverity === 'ALL'
                ? 'bg-gov-navy text-white border-gov-navy'
                : 'bg-slate-50 text-slate-600 border-slate-300 hover:bg-slate-100'
            }`}
          >
            All ({validationResults.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterSeverity('FAILED')}
            className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
              filterSeverity === 'FAILED'
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
            }`}
          >
            Violations ({validationResults.filter((r) => !r.passed).length})
          </button>
          <button
            type="button"
            onClick={() => setFilterSeverity('PASSED')}
            className={`px-2.5 py-1 rounded text-xs font-medium border transition-colors ${
              filterSeverity === 'PASSED'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            Passed ({validationResults.filter((r) => r.passed).length})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-semibold">
              <th className="py-2.5 px-3">Statutory Ref</th>
              <th className="py-2.5 px-3">Rule Provision</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3">Detected Value</th>
              <th className="py-2.5 px-3">Weight</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const badge = getSeverityBadgeInfo(item.severity);
              return (
                <tr key={item.rule_id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-medium text-slate-700 whitespace-nowrap">
                    {item.statutory_ref}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="font-semibold text-slate-900">{item.rule_name}</div>
                    <div className="text-[11px] text-slate-500 line-clamp-1">{item.explanation}</div>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    {item.passed ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3 h-3" /> PASS
                      </span>
                    ) : (
                      <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded border ${badge.badgeClass}`}>
                        {item.severity === 'CRITICAL' ? <XCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {item.severity}
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 max-w-xs truncate text-slate-700">
                    {item.detected_value || 'None'}
                  </td>
                  <td className="py-2.5 px-3 text-slate-500 font-mono text-[11px]">
                    {item.weight} pts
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
