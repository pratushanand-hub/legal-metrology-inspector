'use client';

import React from 'react';
import { AuditLogEntry } from '@/types/inspection';
import { Shield, Clock, User, Activity } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface AuditLogViewerProps {
  logs: AuditLogEntry[];
}

export function AuditLogViewer({ logs }: AuditLogViewerProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      <div className="pb-3 border-b border-slate-100">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-blue-600" />
          <span>System Security &amp; Inspection Audit Log</span>
        </h3>
        <p className="text-xs text-slate-500">
          Immutable audit trail of scans, rule overrides, declaration edits, and notice issuances
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 font-semibold">
              <th className="py-2.5 px-3">Timestamp</th>
              <th className="py-2.5 px-3">Officer / Actor</th>
              <th className="py-2.5 px-3">Action Type</th>
              <th className="py-2.5 px-3">Target Reference</th>
              <th className="py-2.5 px-3">Audit Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-2.5 px-3 whitespace-nowrap text-slate-500 font-mono text-[11px]">
                  {formatDate(log.timestamp)}
                </td>
                <td className="py-2.5 px-3 whitespace-nowrap">
                  <div className="font-semibold text-slate-900">{log.userName}</div>
                  <div className="text-[10px] text-slate-500">{log.userRole}</div>
                </td>
                <td className="py-2.5 px-3 whitespace-nowrap">
                  <span className="font-mono text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                    {log.action}
                  </span>
                </td>
                <td className="py-2.5 px-3 font-mono font-medium text-blue-900 whitespace-nowrap">
                  {log.targetId}
                </td>
                <td className="py-2.5 px-3 text-slate-700">
                  {log.details}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
