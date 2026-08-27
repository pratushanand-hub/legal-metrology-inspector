'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AppStorage } from '@/lib/storage';
import { InspectionRecord } from '@/types/inspection';
import { InspectionHistoryTable } from '@/components/history/InspectionHistoryTable';
import { History, Sparkles, Plus } from 'lucide-react';
import Link from 'next/link';

function HistoryPageContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [inspections, setInspections] = useState<InspectionRecord[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setInspections(AppStorage.getInspections());
    setLoaded(true);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            <span>Legal Metrology Inspection Registry</span>
          </h1>
          <p className="text-xs text-slate-500">
            Historical log of all packaged commodity scans, compliance ratings, and issued statutory notices.
          </p>
        </div>

        <Link
          href="/scan"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-amber-300" />
          <span>New Inspection</span>
        </Link>
      </div>

      {loaded && (
        <InspectionHistoryTable
          initialInspections={inspections}
          initialSearch={initialSearch}
        />
      )}
    </div>
  );
}

export default function HistoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading Inspection Registry...</div>}>
      <HistoryPageContent />
    </Suspense>
  );
}
