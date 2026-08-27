'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, AlertTriangle, XCircle, Globe, ShieldAlert } from 'lucide-react';

interface DemoModeBannerProps {
  onSelectScenario?: (scenarioId: string) => void;
}

export function DemoModeBanner({ onSelectScenario }: DemoModeBannerProps) {
  return (
    <div className="bg-gradient-to-r from-slate-900 via-gov-navy to-slate-900 text-white px-4 py-2 border-b border-amber-500/40 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
        {/* Left label */}
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="font-bold text-amber-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> SIH 2026 Demo Mode:
          </span>
          <span className="text-slate-300 hidden sm:inline">
            Load sample packaged commodities to test compliance engine
          </span>
        </div>

        {/* Quick Scenario Buttons */}
        <div className="flex items-center flex-wrap gap-1.5">
          <Link
            href="/scan?demo=PROD-001"
            className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>1. Compliant Rice (98%)</span>
          </Link>

          <Link
            href="/scan?demo=PROD-002"
            className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <AlertTriangle className="w-3 h-3 text-amber-400" />
            <span>2. Mustard Oil Warnings (82%)</span>
          </Link>

          <Link
            href="/scan?demo=PROD-003"
            className="px-2.5 py-1 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <XCircle className="w-3 h-3 text-rose-400" />
            <span>3. Chips Missing USP (56%)</span>
          </Link>

          <Link
            href="/scan?demo=PROD-004"
            className="px-2.5 py-1 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <Globe className="w-3 h-3 text-purple-400" />
            <span>4. Imported Cosmetic (42%)</span>
          </Link>

          <Link
            href="/scan?demo=PROD-005"
            className="px-2.5 py-1 bg-red-600/30 hover:bg-red-600/40 border border-red-500/50 text-red-200 rounded text-[11px] font-medium flex items-center gap-1 transition-colors"
          >
            <ShieldAlert className="w-3 h-3 text-red-400" />
            <span>5. High-Risk Bar (32%)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
