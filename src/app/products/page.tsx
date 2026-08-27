'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { PackagedProduct } from '@/types/product';
import { Package, Search, Filter, Sparkles, ArrowRight, ShieldCheck, CheckCircle2, AlertTriangle, XCircle, Globe } from 'lucide-react';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const categories = Array.from(new Set(MOCK_PRODUCTS.map((p) => p.category)));

  const filtered = MOCK_PRODUCTS.filter((p) => {
    if (categoryFilter !== 'ALL' && p.category !== categoryFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.barcode.toLowerCase().includes(q)
    );
  });

  const getBadge = (scenario: PackagedProduct['scenarioType']) => {
    switch (scenario) {
      case 'compliant':
        return <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300">Compliant (98%)</span>;
      case 'warnings':
        return <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded border border-amber-300">Warnings (82%)</span>;
      case 'critical':
        return <span className="text-[10px] font-bold bg-rose-100 text-rose-800 px-2 py-0.5 rounded border border-rose-300">Non-Compliant (56%)</span>;
      case 'imported':
        return <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded border border-purple-300">Imported Origin (42%)</span>;
      case 'high_risk':
        return <span className="text-[10px] font-bold bg-red-200 text-red-900 px-2 py-0.5 rounded border border-red-400">High Risk (32%)</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            <span>Packaged Commodities Directory</span>
          </h1>
          <p className="text-xs text-slate-500">
            Catalog of inspected consumer commodities, brands, packaging types, and baseline compliance states.
          </p>
        </div>

        <Link
          href="/scan"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Scan New Commodity</span>
        </Link>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm text-xs">
        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog by brand, commodity, barcode..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Categories ({MOCK_PRODUCTS.length})</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="h-44 w-full bg-slate-900 relative overflow-hidden group">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                  <span className="text-[10px] font-mono font-bold bg-slate-950/80 text-white px-2 py-0.5 rounded backdrop-blur-sm border border-slate-700">
                    {product.id}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  {getBadge(product.scenarioType)}
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {product.category}
                  </span>
                  <div className="text-[10px] text-slate-300">EAN: {product.barcode}</div>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 text-[11px] text-slate-600">
                  <strong className="text-slate-800">Test Rationale:</strong> {product.testCaseRationale}
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 font-medium">
                {product.packageType}
              </span>
              <Link
                href={`/scan?demo=${product.id}`}
                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors border border-blue-200"
              >
                <span>Run Inspection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
