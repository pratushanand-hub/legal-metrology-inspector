'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, X, AlertCircle, Check } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export function CameraCapture({ onCapture, onCancel }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const startCamera = async () => {
    try {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        },
        audio: false
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err: any) {
      console.error('Camera access error:', err);
      setError('Unable to access camera. Please verify camera permissions in browser.');
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  const takeSnapshot = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 800;
      canvas.height = video.videoHeight || 600;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
        setCapturedImage(dataUrl);
      }
    }
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  const handleAccept = () => {
    if (capturedImage) {
      onCapture(capturedImage);
    }
  };

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden p-4 text-white relative">
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold">Live Package Label Scanner</span>
        </div>
        <button
          onClick={onCancel}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {error ? (
        <div className="p-6 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
          <p className="text-xs text-rose-300">{error}</p>
          <button
            onClick={onCancel}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-lg"
          >
            Back to File Upload
          </button>
        </div>
      ) : capturedImage ? (
        /* Review Captured Photo */
        <div className="space-y-4">
          <div className="relative max-h-[320px] rounded-lg overflow-hidden flex items-center justify-center bg-black">
            <img src={capturedImage} alt="Captured" className="max-h-[320px] w-auto object-contain" />
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleRetake}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake</span>
            </button>
            <button
              onClick={handleAccept}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 text-white transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Use This Snapshot</span>
            </button>
          </div>
        </div>
      ) : (
        /* Live Camera Feed */
        <div className="space-y-4">
          <div className="relative max-h-[320px] rounded-lg overflow-hidden flex items-center justify-center bg-black">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="max-h-[320px] w-full object-contain"
            />
            {/* Viewfinder Target Overlay */}
            <div className="absolute inset-8 border-2 border-dashed border-amber-400/60 rounded-lg pointer-events-none flex items-center justify-center">
              <span className="text-[10px] text-amber-200 bg-slate-900/80 px-2 py-0.5 rounded backdrop-blur-sm">
                Align Legal Metrology declarations inside frame
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={toggleCamera}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-300" />
              <span>Flip Camera</span>
            </button>

            <button
              onClick={takeSnapshot}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-900/50 transition-all hover:scale-105"
            >
              <Camera className="w-4 h-4 text-amber-300" />
              <span>Capture Label</span>
            </button>

            <button
              onClick={onCancel}
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
