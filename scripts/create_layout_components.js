const fs = require('fs');
const path = require('path');

const headerCode = `'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  ShieldCheck, 
  Search, 
  Bell, 
  User, 
  ChevronDown, 
  Sparkles, 
  AlertTriangle,
  FileText,
  ExternalLink
} from 'lucide-react';
import { APP_CONFIG, MOCK_USERS } from '@/lib/constants';
import { AppStorage } from '@/lib/storage';
import { UserProfile } from '@/types/inspection';

interface HeaderProps {
  onSelectDemoScenario?: (productId: string) => void;
}

export function Header({ onSelectDemoScenario }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS[0]);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setCurrentUser(AppStorage.getCurrentUser());
  }, []);

  const handleUserChange = (user: UserProfile) => {
    AppStorage.setCurrentUser(user);
    setCurrentUser(user);
    setShowUserDropdown(false);
    // Reload current page to reflect role changes
    window.location.reload();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/history?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      {/* Tricolor National Accent Strip */}
      <div className="h-1 w-full flex">
        <div className="h-full w-1/3 bg-[#FF9933]"></div>
        <div className="h-full w-1/3 bg-white"></div>
        <div className="h-full w-1/3 bg-[#138808]"></div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between">
        {/* Left: Emblem & App Brand */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gov-navy text-white flex items-center justify-center font-bold shadow-md ring-2 ring-gov-gold/40 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gov-navy text-lg tracking-tight group-hover:text-blue-700 transition-colors">
                  {APP_CONFIG.appName}
                </span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-300">
                  SIH 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Legal Metrology (Packaged Commodities) Rules, 2011 • Dept of Consumer Affairs
              </p>
            </div>
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="w-full relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by commodity, barcode, brand, or notice #..."
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
            />
          </form>
        </div>

        {/* Right: Actions, Demo Switcher, Profile */}
        <div className="flex items-center gap-3">
          {/* Quick Scan CTA */}
          <Link
            href="/scan"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-gov-accent hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg shadow-sm transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>New Scan</span>
          </Link>

          {/* Notification Center */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg relative transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="text-xs font-semibold text-slate-900">Enforcement Alerts (3)</h4>
                  <span className="text-[10px] text-blue-600 font-medium cursor-pointer">Mark read</span>
                </div>
                <div className="space-y-2 mt-2 max-h-60 overflow-y-auto text-xs">
                  <div className="p-2 bg-rose-50 border border-rose-100 rounded-lg">
                    <p className="font-medium text-rose-900">Critical Non-Compliance Flagged</p>
                    <p className="text-rose-700 text-[11px]">Notice issued for missing Unit Sale Price on CrispyBite Chips (Sonipat).</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">2 hours ago</span>
                  </div>
                  <div className="p-2 bg-amber-50 border border-amber-100 rounded-lg">
                    <p className="font-medium text-amber-900">Gazette Amendment Notification</p>
                    <p className="text-amber-700 text-[11px]">Reminder: Unit Sale Price mandatory for packages exceeding 100g/100ml.</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">1 day ago</span>
                  </div>
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg">
                    <p className="font-medium text-slate-900">Weekly Summary Report</p>
                    <p className="text-slate-600 text-[11px]">18 market inspections filed in Zone IV Central Delhi.</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">3 days ago</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors text-left"
            >
              <div className="w-7 h-7 rounded-full bg-gov-blue text-white flex items-center justify-center text-xs font-bold">
                {currentUser.name.charAt(0)}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-semibold text-slate-800 leading-tight flex items-center gap-1">
                  {currentUser.name.split(' ')[0]}
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${
                    currentUser.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                    currentUser.role === 'INSPECTOR' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {currentUser.role}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 leading-tight truncate max-w-[120px]">
                  {currentUser.badgeNumber}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50">
                <div className="p-2 border-b border-slate-100 mb-1">
                  <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500">{currentUser.department}</p>
                  <p className="text-[10px] text-blue-600 font-mono mt-0.5">{currentUser.jurisdiction}</p>
                </div>
                <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                  Switch Active Role (Demo)
                </div>
                {MOCK_USERS.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleUserChange(user)}
                    className={`w-full text-left p-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      user.id === currentUser.id ? 'bg-blue-50 text-blue-900 font-semibold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-[10px] text-slate-500">{user.role} • {user.badgeNumber}</div>
                    </div>
                    {user.id === currentUser.id && (
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
`;

const sidebarCode = `'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ScanLine,
  History,
  Package,
  BookOpen,
  FileCheck2,
  Settings,
  ShieldAlert,
  Info,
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
`;

const demoBannerCode = `'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, AlertTriangle, XCircle, Globe, ShieldAlert } from 'lucide-react';
import { MOCK_PRODUCTS } from '@/data/mockProducts';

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
`;

const disclaimerBannerCode = `'use client';

import React, { useState } from 'react';
import { AlertCircle, X, Shield } from 'lucide-react';
import { APP_CONFIG } from '@/lib/constants';

export function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-xs text-amber-900 flex items-center justify-between">
      <div className="flex items-center gap-2 max-w-5xl mx-auto">
        <Shield className="w-4 h-4 text-amber-700 flex-shrink-0" />
        <p className="leading-snug">
          <span className="font-bold">Notice for Evaluators:</span> This software is a functional prototype developed for{' '}
          <strong>Smart India Hackathon 2026 (PS SIH26034)</strong>. All compliance rules are configurable in the Admin tab. In actual enforcement, statutory notices are subject to official verification.
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-amber-700 hover:text-amber-950 p-1 rounded hover:bg-amber-100 transition-colors"
        title="Dismiss notice"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
`;

fs.writeFileSync(path.join(__dirname, '../src/components/layout/Header.tsx'), headerCode, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/components/layout/Sidebar.tsx'), sidebarCode, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/components/layout/DemoModeBanner.tsx'), demoBannerCode, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/components/layout/DisclaimerBanner.tsx'), disclaimerBannerCode, 'utf8');

console.log('Layout components created successfully');
