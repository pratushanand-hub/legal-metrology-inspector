'use client';

import React, { useState } from 'react';
import { AISummary } from '@/types/inspection';
import { Sparkles, ShieldAlert, CheckCircle2, ChevronRight, Terminal, Code2, Copy, Check } from 'lucide-react';

interface AISummaryCardProps {
  aiSummary: AISummary;
  productName: string;
}

export function AISummaryCard({ aiSummary, productName }: AISummaryCardProps) {
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const getRiskBadge = (risk: AISummary['riskAssessment']) => {
    switch (risk) {
      case 'LOW':
        return <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded border border-emerald-300">LOW RISK</span>;
      case 'MEDIUM':
        return <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded border border-amber-300">MEDIUM RISK</span>;
      case 'HIGH':
        return <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded border border-rose-300 animate-pulse">HIGH RISK ENFORCEMENT</span>;
    }
  };

  const handleCopyPrompt = () => {
    if (aiSummary.promptUsed) {
      navigator.clipboard.writeText(aiSummary.promptUsed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-gov-navy to-slate-950 text-white rounded-xl border border-slate-700 shadow-md p-5">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-700/80">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-amber-300">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              AI Legal Metrology Officer Briefing
            </h4>
            <span className="text-[10px] text-slate-400">
              Deterministic Statutory Summary • LLM Extensible Architecture
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {getRiskBadge(aiSummary.riskAssessment)}
          <button
            type="button"
            onClick={() => setShowPromptModal(true)}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-xs flex items-center gap-1 border border-slate-700 transition-colors"
            title="Inspect LLM Prompt & Model Debug Input"
          >
            <Code2 className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline text-[10px]">LLM Debug</span>
          </button>
        </div>
      </div>

      {/* Executive Briefing Text */}
      <div className="bg-slate-800/60 border border-slate-700/60 rounded-lg p-3.5 mb-4">
        <p className="text-xs text-slate-200 leading-relaxed font-sans">
          {aiSummary.executiveSummary}
        </p>
      </div>

      {/* Key Highlights & Next Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {/* Recommended Inspector Action */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-3">
          <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
            <span>Recommended Enforcement Steps</span>
          </div>
          <ul className="space-y-1.5">
            {aiSummary.inspectorNextSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-300 text-[11px]">
                <span className="w-4 h-4 rounded-full bg-blue-600/40 text-blue-300 flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Compliant Highlights */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-3">
          <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Compliant Highlights</span>
          </div>
          <ul className="space-y-1.5">
            {aiSummary.compliantHighlights.map((hl, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-300 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="truncate">{hl}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* LLM Debug Modal */}
      {showPromptModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full p-5 shadow-2xl text-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  AI Model Prompt &amp; Inference Pipeline Architecture
                </h4>
              </div>
              <button
                onClick={() => setShowPromptModal(false)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-3 leading-snug">
              In production, this structured prompt is streamed to <code>gemini-1.5-pro</code> or local LLM via <code>src/services/ai/RealAIService.ts</code> to generate statutory legal assessments.
            </p>

            <div className="bg-slate-950 p-3 rounded-lg font-mono text-[11px] text-emerald-300 max-h-60 overflow-y-auto border border-slate-800 whitespace-pre-wrap">
              {aiSummary.promptUsed || 'No debug prompt logged.'}
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800 text-xs">
              <span className="text-[10px] text-slate-500">
                Generated at: {new Date(aiSummary.generatedAt).toLocaleString()}
              </span>
              <button
                onClick={handleCopyPrompt}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Prompt' : 'Copy Prompt JSON'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
