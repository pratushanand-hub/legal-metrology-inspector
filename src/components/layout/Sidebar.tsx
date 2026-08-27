'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ScanLine,
  History,
  Package,
  FileCheck2,
  ShieldAlert,
  Scale
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'New Inspection', href: '/scan', icon: ScanLine, highlight: true },
  { label: 'Inspection History', href: '/history', icon: History },
  { label: 'Products Registry', href: '/products', icon: Package },
  { label: 'Compliance Rules', href: '/rules', icon: Scale },
  { label: 'Official Reports', href: '/reports', icon: FileCheck2 },
  { label: 'Admin & Audit', href: '/admin', icon: ShieldAlert },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 min-h-[calc(100vh-4rem)] flex-shrink-0">
      {/* Navigation Links */}
      <div className="p-4 flex-1 space-y-1.5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-2">
          Enforcement Portal
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-900/30'
                  : item.highlight
                  ? 'bg-slate-800/80 text-amber-300 hover:bg-slate-800 hover:text-amber-200 border border-amber-400/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-amber-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
              {item.highlight && !isActive && (
                <span className="ml-auto text-[9px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-400/30">
                  Scan
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Statutory Footer Badge */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/50">
        <div className="bg-slate-800/70 border border-slate-700/60 rounded-lg p-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-[11px] mb-1">
            <Scale className="w-3.5 h-3.5" />
            <span>Statutory Framework</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">
            Legal Metrology Act, 2009 &amp; Packaged Commodities Rules, 2011 (as amended 2022).
          </p>
          <div className="mt-2 pt-2 border-t border-slate-700/50 flex items-center justify-between text-[9px] text-slate-400">
            <span>Version 2.0 SIH</span>
            <span className="text-emerald-400">Engine Online</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
