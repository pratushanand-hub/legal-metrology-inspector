'use client';

import React from 'react';
import { RuleValidationResult } from '@/types/rule';
import { AlertOctagon, AlertTriangle, CheckCircle2, Info, ArrowRight, Scale } from 'lucide-react';
import { getSeverityBadgeInfo } from '@/lib/utils';

interface ViolationCardsProps {
  validationResults: RuleValidationResult[];
}

export function ViolationCards({ validationResults }: ViolationCardsProps) {
  const violations = validationResults.filter((r) => !r.passed);

  if (violations.length === 0) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center">
        <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="text-sm font-bold text-emerald-900">
          Zero Non-Compliances Detected
        </h4>
        <p className="text-xs text-emerald-700 max-w-md mx-auto mt-1">
          All mandatory declarations required by Legal Metrology (Packaged Commodities) Rules, 2011 are properly stated on this package.
        </p>
      </div>
    );
  }

  // Sort critical first, then warnings
  const sorted = [...violations].sort((a, b) => {
    if (a.severity === 'CRITICAL' && b.severity !== 'CRITICAL') return -1;
    if (a.severity !== 'CRITICAL' && b.severity === 'CRITICAL') return 1;
    return 0;
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <AlertOctagon className="w-4 h-4 text-rose-600" />
          <span>Detected Non-Compliances &amp; Action Items ({violations.length})</span>
        </h3>
        <span className="text-[11px] text-slate-500">
          Statutory remedies under Legal Metrology Act, 2009
        </span>
      </div>

      <div className="space-y-3">
        {sorted.map((v) => {
          const badge = getSeverityBadgeInfo(v.severity);
          const isCritical = v.severity === 'CRITICAL';

          return (
            <div
              key={v.rule_id}
              className={`bg-white rounded-xl border p-4 shadow-sm transition-all ${badge.borderClass} ${
                isCritical ? 'border-rose-200 bg-rose-50/20' : 'border-amber-200 bg-amber-50/10'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badge.badgeClass}`}>
                    {v.severity}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900">{v.rule_name}</h4>
                </div>
                <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  {v.statutory_ref}
                </span>
              </div>

              {/* Rationale & Detected vs Expected */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2.5 text-xs bg-white p-3 rounded-lg border border-slate-200/80">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                    Detected Value on Package:
                  </span>
                  <span className={`font-mono text-xs ${isCritical ? 'text-rose-700 font-semibold' : 'text-slate-800'}`}>
                    {v.detected_value || 'Missing declaration'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                    Statutory Expectation:
                  </span>
                  <span className="text-emerald-800 text-xs font-medium">
                    {v.expected_condition}
                  </span>
                </div>
              </div>

              {/* Legal Explanation */}
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                {v.explanation}
              </p>

              {/* Recommended Inspector Action */}
              <div className="pt-2.5 border-t border-slate-100 flex items-start gap-2 text-xs">
                <span className="text-[11px] font-bold text-gov-navy uppercase tracking-wider flex items-center gap-1 flex-shrink-0 mt-0.5">
                  <Scale className="w-3 h-3 text-blue-600" />
                  Remedy Action:
                </span>
                <span className="text-slate-700 font-medium">{v.recommended_action}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
