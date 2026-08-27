'use client';

import React, { useState } from 'react';
import { X, Shield } from 'lucide-react';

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
