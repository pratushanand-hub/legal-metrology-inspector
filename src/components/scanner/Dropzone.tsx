'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, Camera, AlertCircle, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { CameraCapture } from './CameraCapture';

interface DropzoneProps {
  onImageSelected: (imageSource: string | File, fileName?: string) => void;
  selectedImage: string | null;
  onClearImage: () => void;
  onAnalyze: () => void;
  isAnalyzing: boolean;
}

export function Dropzone({
  onImageSelected,
  selectedImage,
  onClearImage,
  onAnalyze,
  isAnalyzing
}: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setErrorMsg(null);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg('Invalid file format. Please upload a JPG, PNG, or WEBP image.');
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setErrorMsg('File size exceeds 12 MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        onImageSelected(reader.result as string, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = (imageDataUrl: string) => {
    setShowCamera(false);
    onImageSelected(imageDataUrl, 'camera_capture_' + Date.now() + '.jpg');
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      {showCamera ? (
        <CameraCapture
          onCapture={handleCameraCapture}
          onCancel={() => setShowCamera(false)}
        />
      ) : selectedImage ? (
        /* Image Preview State */
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-300 max-h-[380px] flex items-center justify-center group">
            <img
              src={selectedImage}
              alt="Packaged Commodity Preview"
              className="max-h-[380px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={onClearImage}
                disabled={isAnalyzing}
                className="px-3 py-1.5 bg-slate-900/80 hover:bg-slate-900 text-white text-xs font-medium rounded-lg backdrop-blur-sm border border-slate-700 transition-colors"
              >
                Change Image
              </button>
            </div>
            <div className="absolute bottom-3 left-3 bg-slate-900/80 text-white text-[11px] px-2.5 py-1 rounded backdrop-blur-sm border border-slate-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Image loaded & ready for Legal Metrology AI extraction</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="text-xs text-slate-500">
              High resolution package label detected. Ready for multi-stage OCR &amp; Rule 6 compliance check.
            </div>
            <button
              type="button"
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 text-white shadow-md transition-all ${
                isAnalyzing
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-600/30'
              }`}
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Processing Declarations...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Analyze Product Compliance</span>
                </>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* Empty Upload State */
        <div>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[260px] ${
              isDragging
                ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
                : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/80 bg-slate-50/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/jpg"
              onChange={handleFileInput}
              className="hidden"
            />

            <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3 shadow-inner">
              <UploadCloud className="w-7 h-7" />
            </div>

            <h3 className="text-sm font-semibold text-slate-800 mb-1">
              Upload Packaged Product Image or Label
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mb-4">
              Drag and drop product front/back panel image, or click to browse from device.
            </p>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-medium bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                JPG
              </span>
              <span className="text-[11px] font-medium bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                PNG
              </span>
              <span className="text-[11px] font-medium bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                WEBP
              </span>
              <span className="text-[11px] text-slate-400 ml-1">Up to 12MB</span>
            </div>
          </div>

          {/* Camera Option */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Inspecting on mobile or tablet in the field?
            </span>
            <button
              type="button"
              onClick={() => setShowCamera(true)}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 border border-slate-300 transition-colors"
            >
              <Camera className="w-3.5 h-3.5 text-blue-600" />
              <span>Use Device Camera</span>
            </button>
          </div>

          {errorMsg && (
            <div className="mt-3 p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
