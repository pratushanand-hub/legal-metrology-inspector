'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppStorage } from '@/lib/storage';
import { InspectionRecord } from '@/types/inspection';
import { StatCards } from '@/components/dashboard/StatCards';
import { DashboardCharts } from '@/components/dashboard/DashboardCharts';
import { RecentInspections } from '@/components/dashboard/RecentInspections';
import { Sparkles, ScanLine, Scale, BookOpen, ArrowRight, ShieldCheck, FileCheck2 } from 'lucide-react';
import { APP_CONFIG } from '@/lib/constants';

export default function DashboardPage() {
  const [inspections, setInspections] = useState<InspectionRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setInspections(AppStorage.getInspections());
    setLoaded(true);
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-gov-navy via-gov-blue to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-700 relative overflow-hidden">
        {/* Subtle decorative emblem backdrop */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none hidden sm:block">
          <Scale className="w-64 h-64 text-white" />
        </div>

        <div className="max-w-2xl relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-semibold rounded-full border border-amber-400/40">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart India Hackathon 2026 • Problem Statement SIH26034</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Packaged Commodities Legal Metrology Compliance Inspection Platform
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Automated compliance scanner for verification of mandatory label declarations under{' '}
            <strong className="text-white">Legal Metrology (Packaged Commodities) Rules, 2011</strong>. Detects missing declarations, evaluates Unit Sale Price (USP), and drafts statutory notices in seconds.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/scan"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-md flex items-center gap-2 transition-transform hover:scale-105"
            >
              <ScanLine className="w-4 h-4 text-amber-300" />
              <span>Launch New Inspection</span>
            </Link>

            <Link
              href="/rules"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium rounded-lg border border-slate-600 flex items-center gap-2 transition-colors"
            >
              <Scale className="w-4 h-4 text-blue-400" />
              <span>Explore Rule 6 Engine</span>
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <StatCards inspections={inspections} />

      {/* Interactive Charts */}
      <DashboardCharts inspections={inspections} />

      {/* Recent Inspections Table */}
      <RecentInspections inspections={inspections} />
    </div>
  );
}
