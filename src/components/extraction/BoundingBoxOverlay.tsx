'use client';

import React, { useState } from 'react';
import { BoundingBox } from '@/types/ocr';
import { Layers, ZoomIn } from 'lucide-react';

interface BoundingBoxOverlayProps {
  imageUrl: string;
  boundingBoxes: BoundingBox[];
  focusedFieldKey?: string | null;
}

export function BoundingBoxOverlay({
  imageUrl,
  boundingBoxes,
  focusedFieldKey
}: BoundingBoxOverlayProps) {
  const [showBoxes, setShowBoxes] = useState(true);
  const [hoveredBox, setHoveredBox] = useState<BoundingBox | null>(null);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-600" />
          <h4 className="text-xs font-bold text-slate-900">
            Package Label OCR Detection Overlay
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowBoxes(!showBoxes)}
            className={`text-xs px-2.5 py-1 rounded font-medium border transition-colors ${
              showBoxes
                ? 'bg-blue-50 text-blue-700 border-blue-300'
                : 'bg-slate-100 text-slate-600 border-slate-300'
            }`}
          >
            {showBoxes ? 'Hide Bounding Boxes' : 'Show Bounding Boxes'}
          </button>
        </div>
      </div>

      <div className="relative rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center min-h-[350px] max-h-[460px] group">
        <img
          src={imageUrl}
          alt="Package Specimen"
          className="max-h-[460px] w-auto object-contain select-none"
        />

        {/* Bounding Box SVG Layer */}
        {showBoxes && (
          <div className="absolute inset-0 pointer-events-none">
            {boundingBoxes.map((box, idx) => (
              <div
                key={idx}
                className="absolute border-2 border-amber-400 bg-amber-400/20 hover:bg-amber-400/40 pointer-events-auto cursor-pointer transition-all rounded-sm"
                style={{
                  left: `${box.x}%`,
                  top: `${box.y}%`,
                  width: `${box.width}%`,
                  height: `${box.height}%`
                }}
                onMouseEnter={() => setHoveredBox(box)}
                onMouseLeave={() => setHoveredBox(null)}
              >
                <span className="absolute -top-5 left-0 bg-slate-900/90 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap">
                  {box.label || `Entity #${idx + 1}`}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Active Hover Tooltip */}
        {hoveredBox && (
          <div className="absolute bottom-3 left-3 bg-slate-900/95 text-white px-3 py-1.5 rounded-lg text-xs backdrop-blur-sm border border-slate-700 shadow-xl pointer-events-none">
            <span className="text-amber-300 font-bold">{hoveredBox.label}</span>
            <span className="text-slate-400 text-[10px] ml-2">Verified text region</span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-amber-400 border border-amber-600 inline-block rounded-sm"></span>
          Detected Legal Metrology declaration bounding boxes
        </span>
        <span>{boundingBoxes.length} text blocks mapped</span>
      </div>
    </div>
  );
}
