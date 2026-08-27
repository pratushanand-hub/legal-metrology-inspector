'use client';

import React from 'react';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { PackagedProduct } from '@/types/product';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles, ArrowRight } from 'lucide-react';

interface DemoProductPickerProps {
  onSelectProduct: (product: PackagedProduct) => void;
  selectedProductId?: string;
}

export function DemoProductPicker({ onSelectProduct, selectedProductId }: DemoProductPickerProps) {
  const getBadge = (scenario: PackagedProduct['scenarioType']) => {
    switch (scenario) {
      case 'compliant':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3 h-3" /> Compliant (98%)
          </span>
        );
      case 'warnings':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
            <AlertTriangle className="w-3 h-3" /> Warnings (82%)
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
            <XCircle className="w-3 h-3" /> Non-Compliant (56%)
          </span>
        );
      case 'imported':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-300">
            <AlertTriangle className="w-3 h-3" /> Foreign / Origin (42%)
          </span>
        );
      case 'high_risk':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-red-200 text-red-900 border border-red-400">
            <XCircle className="w-3 h-3" /> High Risk (32%)
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Or Load Curated SIH Test Scenarios (Instant Mock Analysis)
          </h3>
        </div>
        <span className="text-[11px] text-slate-500">
          5 Pre-configured Indian consumer packaging types
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {MOCK_PRODUCTS.map((prod) => {
          const isSelected = selectedProductId === prod.id;
          return (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className={`rounded-lg border p-3 cursor-pointer transition-all bg-white flex flex-col justify-between hover:shadow-md ${
                isSelected
                  ? 'border-blue-600 ring-2 ring-blue-500/30 shadow-sm'
                  : 'border-slate-200 hover:border-blue-400'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-slate-400">{prod.id}</span>
                  {getBadge(prod.scenarioType)}
                </div>

                <div className="h-24 w-full rounded-md overflow-hidden bg-slate-100 mb-2.5 relative">
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-1.5">
                    <span className="text-[10px] font-semibold text-white truncate">
                      {prod.category}
                    </span>
                  </div>
                </div>

                <h4 className="text-xs font-bold text-slate-900 leading-tight mb-1 line-clamp-2">
                  {prod.name}
                </h4>
                <p className="text-[11px] text-slate-500 line-clamp-2 leading-snug mb-2">
                  {prod.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-blue-700 flex items-center gap-1">
                  Load Specimen <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-slate-400 text-[10px]">{prod.packageType.split(' ')[0]}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
