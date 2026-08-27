'use client';

import React, { useState } from 'react';
import { ComplianceRule } from '@/types/rule';
import { AppStorage } from '@/lib/storage';
import { Scale, Check, RefreshCw, AlertTriangle, ShieldCheck, Edit3 } from 'lucide-react';

interface RulesEditorProps {
  initialRules: ComplianceRule[];
}

export function RulesEditor({ initialRules }: RulesEditorProps) {
  const [rules, setRules] = useState<ComplianceRule[]>(initialRules);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const handleToggleRule = (ruleId: string) => {
    const updated = rules.map((r) => {
      if (r.rule_id === ruleId) {
        const newRule = { ...r, enabled: !r.enabled };
        AppStorage.updateRule(newRule);
        return newRule;
      }
      return r;
    });
    setRules(updated);
    showMessage('Rule active state updated');
  };

  const handleSeverityChange = (ruleId: string, newSeverity: 'CRITICAL' | 'WARNING' | 'INFO') => {
    const updated = rules.map((r) => {
      if (r.rule_id === ruleId) {
        const newRule = { ...r, severity_on_failure: newSeverity };
        AppStorage.updateRule(newRule);
        return newRule;
      }
      return r;
    });
    setRules(updated);
    showMessage(`Rule severity changed to ${newSeverity}`);
  };

  const handleWeightChange = (ruleId: string, newWeight: number) => {
    const updated = rules.map((r) => {
      if (r.rule_id === ruleId) {
        const newRule = { ...r, weight: newWeight };
        AppStorage.updateRule(newRule);
        return newRule;
      }
      return r;
    });
    setRules(updated);
    showMessage(`Rule scoring weight set to ${newWeight}`);
  };

  const handleResetDefaults = () => {
    if (confirm('Reset all Legal Metrology compliance rules to standard Gazette statutory defaults?')) {
      AppStorage.resetRulesToDefault();
      setRules(AppStorage.getRules());
      showMessage('Rules reset to statutory defaults');
    }
  };

  const showMessage = (msg: string) => {
    setSaveMessage(msg);
    setTimeout(() => setSaveMessage(null), 3000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-blue-600" />
            <span>Configurable Legal Metrology Rules Engine</span>
          </h3>
          <p className="text-xs text-slate-500">
            Enable/disable statutory rules, adjust severity levels, and customize weight scoring formulas.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveMessage && (
            <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 animate-fade-in">
              ✓ {saveMessage}
            </span>
          )}
          <button
            type="button"
            onClick={handleResetDefaults}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1 border border-slate-300 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Gazette Defaults</span>
          </button>
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-3">
        {rules.map((rule) => (
          <div
            key={rule.rule_id}
            className={`p-4 rounded-xl border transition-all ${
              rule.enabled
                ? 'bg-white border-slate-200 hover:border-slate-300'
                : 'bg-slate-50 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
              <div className="flex items-start gap-3">
                {/* Checkbox Switch */}
                <input
                  type="checkbox"
                  checked={rule.enabled}
                  onChange={() => handleToggleRule(rule.rule_id)}
                  className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-900">{rule.rule_id}</span>
                    <h4 className="text-xs font-bold text-slate-900">{rule.rule_name}</h4>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">{rule.statutory_ref}</span>
                </div>
              </div>

              {/* Controls: Severity & Weight */}
              <div className="flex items-center gap-2 self-end md:self-center">
                {/* Severity selector */}
                <select
                  value={rule.severity_on_failure}
                  onChange={(e) => handleSeverityChange(rule.rule_id, e.target.value as any)}
                  className="px-2 py-1 text-xs font-semibold rounded border border-slate-300 bg-white"
                >
                  <option value="CRITICAL">Severity: CRITICAL</option>
                  <option value="WARNING">Severity: WARNING</option>
                  <option value="INFO">Severity: INFO</option>
                </select>

                {/* Weight */}
                <select
                  value={rule.weight}
                  onChange={(e) => handleWeightChange(rule.rule_id, parseInt(e.target.value, 10))}
                  className="px-2 py-1 text-xs font-mono rounded border border-slate-300 bg-white"
                >
                  <option value={10}>Weight: 10 pts</option>
                  <option value={8}>Weight: 8 pts</option>
                  <option value={6}>Weight: 6 pts</option>
                  <option value={4}>Weight: 4 pts</option>
                  <option value={2}>Weight: 2 pts</option>
                </select>
              </div>
            </div>

            <p className="text-xs text-slate-600 pl-7 leading-relaxed mb-2">
              {rule.description}
            </p>

            <div className="text-[11px] text-slate-500 pl-7 flex items-center gap-1">
              <span className="font-semibold text-slate-700">Enforcement Remedy:</span> {rule.remedyAction}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
