'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  ShieldCheck, 
  Search, 
  Bell, 
  ChevronDown, 
  Sparkles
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
    window.location.reload();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push('/history?search=' + encodeURIComponent(searchQuery.trim()));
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
                  <span className="text-[10px] text-blue-600 font-medium cursor-pointer" onClick={() => setShowNotifications(false)}>Close</span>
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
