'use client';

import React, { useState, useEffect } from 'react';
import { AppStorage } from '@/lib/storage';
import { ComplianceRule } from '@/types/rule';
import { RulesEditor } from '@/components/admin/RulesEditor';
import { Scale, BookOpen, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { APP_CONFIG } from '@/lib/constants';

export default function RulesPage() {
  const [rules, setRules] = useState<ComplianceRule[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRules(AppStorage.getRules());
    setLoaded(true);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900">
              Statutory Rules Engine &amp; Legal Metrology Framework
            </h1>
            <p className="text-xs text-slate-500">
              Configurable statutory logic mapped directly to the Legal Metrology (Packaged Commodities) Rules, 2011.
            </p>
          </div>
        </div>

        {/* Gazette Information Box */}
        <div className="mt-3 p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed">
          <div className="font-bold text-gov-navy flex items-center gap-1.5 mb-1">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Statutory Authority &amp; Rule 6 Harmonization</span>
          </div>
          Under Section 18 of the Legal Metrology Act, 2009, no person shall manufacture, pack, sell, distribute, deliver, offer, expose or possess for sale any pre-packaged commodity unless such package is in such standard quantities or number and bears thereon such declarations and particulars in such manner as may be prescribed under the Legal Metrology (Packaged Commodities) Rules, 2011 (including GSR 779(E) Unit Sale Price requirements).
        </div>
      </div>

      {/* Interactive Rules Editor */}
      {loaded && <RulesEditor initialRules={rules} />}
    </div>
  );
}
