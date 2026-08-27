'use client';

import React, { useState, useEffect } from 'react';
import { AppStorage } from '@/lib/storage';
import { AuditLogEntry, UserProfile } from '@/types/inspection';
import { ComplianceRule } from '@/types/rule';
import { RulesEditor } from '@/components/admin/RulesEditor';
import { AuditLogViewer } from '@/components/admin/AuditLogViewer';
import { MOCK_USERS } from '@/lib/constants';
import { ShieldAlert, Users, Scale, Activity, CheckCircle2, Lock } from 'lucide-react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'rules' | 'audit' | 'users'>('rules');
  const [rules, setRules] = useState<ComplianceRule[]>([]);
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile>(MOCK_USERS[0]);

  useEffect(() => {
    setRules(AppStorage.getRules());
    setLogs(AppStorage.getAuditLogs());
    setCurrentUser(AppStorage.getCurrentUser());
  }, []);

  const handleUserChange = (user: UserProfile) => {
    AppStorage.setCurrentUser(user);
    setCurrentUser(user);
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-purple-600" />
            <span>Enforcement Administration &amp; Security Controls</span>
          </h1>
          <p className="text-xs text-slate-500">
            Configure compliance engines, view audit trails, manage inspector roles and system security.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setActiveTab('rules')}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'rules' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Rules Config</span>
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'audit' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Audit Trail</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'users' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Inspector Roles</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Rules Config */}
      {activeTab === 'rules' && <RulesEditor initialRules={rules} />}

      {/* Tab 2: Audit Logs */}
      {activeTab === 'audit' && <AuditLogViewer logs={logs} />}

      {/* Tab 3: Users */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Role-Based Access Control (RBAC) &amp; Inspector Profiles</span>
            </h3>
            <p className="text-xs text-slate-500">
              Select active inspector persona to test permissions and digital signature stamping
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {MOCK_USERS.map((user) => {
              const isActive = user.id === currentUser.id;
              return (
                <div
                  key={user.id}
                  onClick={() => handleUserChange(user)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isActive
                      ? 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/40 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] text-slate-400 font-bold">{user.id}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      user.role === 'ADMIN' ? 'bg-purple-100 text-purple-800' :
                      user.role === 'INSPECTOR' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {user.role}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">{user.name}</h4>
                  <div className="text-xs text-slate-500">{user.department}</div>
                  <div className="text-[11px] text-blue-700 font-mono mt-1">{user.jurisdiction}</div>
                  <div className="text-[10px] text-slate-400 mt-2">Badge: {user.badgeNumber}</div>

                  {isActive && (
                    <div className="mt-3 pt-2 border-t border-blue-200 text-[11px] font-bold text-blue-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Current Active Officer</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
