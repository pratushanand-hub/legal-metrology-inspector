'use client';

import React from 'react';
import { ComplianceScore } from '@/types/inspection';
import { CheckCircle2, AlertTriangle, XCircle, Shield, Info } from 'lucide-react';
import { getStatusBadgeInfo } from '@/lib/utils';

interface ScoreGaugeProps {
  score: ComplianceScore;
}

export function ScoreGauge({ score }: ScoreGaugeProps) {
  const statusInfo = getStatusBadgeInfo(score.status);
  const radius = 64;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score.overallScore / 100) * circumference;

  const getScoreColor = () => {
    if (score.overallScore >= 90) return '#10B981'; // Emerald
    if (score.overallScore >= 70) return '#F59E0B'; // Amber
    return '#EF4444'; // Rose
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-blue-600" />
          <span>Statutory Compliance Score</span>
        </h4>
        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${statusInfo.bg}`}>
          {statusInfo.label}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
        {/* Circular Gauge */}
        <div className="relative flex items-center justify-center flex-shrink-0">
          <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
            {/* Background Track */}
            <circle
              stroke="#E2E8F0"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            {/* Animated Score Bar */}
            <circle
              stroke={getScoreColor()}
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference + ' ' + circumference}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-black text-slate-900 leading-none">
              {score.overallScore}
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
              / 100
            </span>
          </div>
        </div>

        {/* Breakdown Metric Tiles */}
        <div className="grid grid-cols-2 gap-2.5 w-full">
          <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg flex items-center gap-2.5">
            <div className="p-1.5 bg-emerald-100 text-emerald-700 rounded-md">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-emerald-900 leading-tight">
                {score.passedCount}
              </div>
              <div className="text-[10px] font-medium text-emerald-700">Passed Checks</div>
            </div>
          </div>

          <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-100 text-amber-700 rounded-md">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-amber-900 leading-tight">
                {score.warningCount}
              </div>
              <div className="text-[10px] font-medium text-amber-700">Warnings</div>
            </div>
          </div>

          <div className="p-2.5 bg-rose-50/70 border border-rose-200 rounded-lg flex items-center gap-2.5">
            <div className="p-1.5 bg-rose-100 text-rose-700 rounded-md">
              <XCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-rose-900 leading-tight">
                {score.criticalCount}
              </div>
              <div className="text-[10px] font-medium text-rose-700">Critical Violations</div>
            </div>
          </div>

          <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg flex items-center gap-2.5">
            <div className="p-1.5 bg-blue-100 text-blue-700 rounded-md">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-blue-900 leading-tight">
                {score.totalRulesEvaluated}
              </div>
              <div className="text-[10px] font-medium text-blue-700">Rules Checked</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
