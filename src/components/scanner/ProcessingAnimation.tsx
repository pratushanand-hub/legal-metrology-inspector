'use client';

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Loader2, 
  Scan, 
  FileText, 
  Layers, 
  Scale, 
  ShieldCheck, 
  FileCheck2 
} from 'lucide-react';

interface ProcessingAnimationProps {
  onComplete: () => void;
}

const STAGES = [
  { id: 1, title: 'Image Preprocessing & Contrast Filtering', desc: 'Sharpening edge gradients, binarization, skew correction', icon: Scan, duration: 350 },
  { id: 2, title: 'Label Segmentation & Bounding Box Detection', desc: 'Locating Principal Display Panel and statutory declarations', icon: Layers, duration: 400 },
  { id: 3, title: 'Multi-lingual OCR Text Extraction', desc: 'Recognizing alphanumeric characters, metric units (g, kg, L)', icon: FileText, duration: 450 },
  { id: 4, title: 'Entity Classification & Declaration Mapping', desc: 'Parsing MRP, Unit Sale Price, Mfg Date, Customer Grievance Info', icon: Layers, duration: 400 },
  { id: 5, title: 'Statutory Legal Metrology Rules Evaluation', desc: 'Checking Rule 6, Rule 12, GSR 779(E) Unit Sale Price requirements', icon: Scale, duration: 450 },
  { id: 6, title: 'Multi-Factor Risk & Compliance Scoring', desc: 'Calculating overall 0-100 rating and categorizing critical violations', icon: ShieldCheck, duration: 350 },
  { id: 7, title: 'AI Legal Metrology Summary & Notice Compilation', desc: 'Synthesizing plain English officer briefing and Form 1 Notice', icon: FileCheck2, duration: 300 }
];

export function ProcessingAnimation({ onComplete }: ProcessingAnimationProps) {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentStageIndex < STAGES.length) {
      const current = STAGES[currentStageIndex];
      timer = setTimeout(() => {
        setCurrentStageIndex((prev) => prev + 1);
      }, current.duration);
    } else {
      timer = setTimeout(() => {
        onComplete();
      }, 200);
    }
    return () => clearTimeout(timer);
  }, [currentStageIndex, onComplete]);

  const progressPercent = Math.min(100, Math.round(((currentStageIndex + 1) / STAGES.length) * 100));

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-lg p-6 max-w-xl mx-auto my-6">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2 ring-4 ring-blue-100">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
        </div>
        <h3 className="text-base font-bold text-gov-navy">
          Analyzing Packaged Commodity Declarations
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Evaluating packaging against Legal Metrology (Packaged Commodities) Rules, 2011
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden border border-slate-200">
          <div
            className="bg-blue-600 h-full transition-all duration-300 ease-out"
            style={{ width: progressPercent + '%' }}
          ></div>
        </div>
        <div className="flex justify-between items-center text-[11px] text-slate-400 mt-1">
          <span>Processing Stage {Math.min(currentStageIndex + 1, STAGES.length)} of {STAGES.length}</span>
          <span className="font-semibold text-blue-600">{progressPercent}%</span>
        </div>
      </div>

      {/* Stages List */}
      <div className="space-y-2.5">
        {STAGES.map((stage, idx) => {
          const isDone = idx < currentStageIndex;
          const isCurrent = idx === currentStageIndex;
          const Icon = stage.icon;

          return (
            <div
              key={stage.id}
              className={`p-2.5 rounded-lg border text-xs flex items-center gap-3 transition-all ${
                isDone
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                  : isCurrent
                  ? 'bg-blue-50 border-blue-300 text-blue-950 ring-1 ring-blue-300 shadow-sm'
                  : 'bg-slate-50/50 border-slate-200 text-slate-400 opacity-60'
              }`}
            >
              <div className="flex-shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                ) : (
                  <Icon className="w-4 h-4 text-slate-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{stage.title}</div>
                <div className={`text-[10px] truncate ${isDone ? 'text-emerald-700' : isCurrent ? 'text-blue-700' : 'text-slate-400'}`}>
                  {stage.desc}
                </div>
              </div>
              {isDone && (
                <span className="text-[10px] font-semibold text-emerald-700 uppercase tracking-wider">
                  Passed
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
