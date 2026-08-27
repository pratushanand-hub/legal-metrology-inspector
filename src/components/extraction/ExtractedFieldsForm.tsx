'use client';

import React, { useState } from 'react';
import { ExtractedDeclarations, ExtractedField, FieldStatus } from '@/types/ocr';
import { 
  CheckCircle2, 
  AlertCircle, 
  HelpCircle, 
  Edit3, 
  RefreshCw, 
  Tag, 
  Building2, 
  Scale, 
  IndianRupee, 
  PhoneCall, 
  Calendar, 
  ShieldCheck,
  Eye
} from 'lucide-react';

interface ExtractedFieldsFormProps {
  declarations: ExtractedDeclarations;
  onChange: (updatedDeclarations: ExtractedDeclarations) => void;
  onReevaluate: () => void;
  onFocusField?: (fieldKey: string) => void;
  isReevaluating?: boolean;
}

export function ExtractedFieldsForm({
  declarations,
  onChange,
  onReevaluate,
  onFocusField,
  isReevaluating
}: ExtractedFieldsFormProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'mandatory' | 'pricing' | 'origin' | 'contact'>('all');

  const handleFieldChange = (key: keyof ExtractedDeclarations, newValue: string) => {
    const updated = { ...declarations };
    const field = updated[key];
    if (field) {
      updated[key] = {
        ...field,
        value: newValue,
        status: newValue.trim() ? 'edited' : 'missing',
        confidence: newValue.trim() ? 99 : 0
      };
      onChange(updated);
    }
  };

  const getStatusBadge = (status: FieldStatus, confidence: number) => {
    switch (status) {
      case 'detected':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span>Detected ({confidence}%)</span>
          </span>
        );
      case 'uncertain':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            <span>Uncertain ({confidence}%)</span>
          </span>
        );
      case 'missing':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded">
            <HelpCircle className="w-3 h-3 text-rose-600" />
            <span>Missing / Unreadable</span>
          </span>
        );
      case 'edited':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
            <Edit3 className="w-3 h-3 text-blue-600" />
            <span>Inspector Edited</span>
          </span>
        );
    }
  };

  const renderFieldInput = (key: keyof ExtractedDeclarations, icon: React.ReactNode, placeholder?: string) => {
    const field = declarations[key];
    if (!field) return null;

    return (
      <div 
        key={key} 
        className="p-3 bg-white border border-slate-200 rounded-lg hover:border-blue-300 transition-colors group"
        onMouseEnter={() => onFocusField && onFocusField(key)}
      >
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
            {icon}
            <span>{field.label}</span>
          </label>
          <div className="flex items-center gap-2">
            {getStatusBadge(field.status, field.confidence)}
            {field.boundingBox && (
              <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded font-mono hidden sm:inline-block">
                box
              </span>
            )}
          </div>
        </div>

        <div className="relative">
          <input
            type="text"
            value={field.value || ''}
            onChange={(e) => handleFieldChange(key, e.target.value)}
            placeholder={placeholder || 'Not detected on package label...'}
            className={`w-full px-3 py-1.5 text-xs rounded border transition-colors focus:outline-none focus:ring-2 ${
              field.status === 'missing'
                ? 'bg-rose-50/40 border-rose-300 text-rose-900 focus:ring-rose-400 focus:bg-white placeholder-rose-300'
                : field.status === 'uncertain'
                ? 'bg-amber-50/40 border-amber-300 text-amber-950 focus:ring-amber-400 focus:bg-white'
                : 'bg-slate-50 border-slate-300 text-slate-900 focus:ring-blue-500 focus:bg-white'
            }`}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Tag className="w-4 h-4 text-blue-600" />
            <span>Extracted Label Declarations (Rule 6 Framework)</span>
          </h3>
          <p className="text-xs text-slate-500">
            Fields extracted via AI/OCR. Click into any field to edit or supply missing values.
          </p>
        </div>

        <button
          type="button"
          onClick={onReevaluate}
          disabled={isReevaluating}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isReevaluating ? 'animate-spin' : ''}`} />
          <span>Re-evaluate Compliance</span>
        </button>
      </div>

      <div className="space-y-4">
        {/* Category 1: Product & Identity */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-slate-400" />
            <span>1. Commodity Identity & Net Quantity (Rule 6(1)(c) & Rule 12)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {renderFieldInput('productName', <Tag className="w-3.5 h-3.5 text-slate-500" />, 'e.g. Shree Annapurna Basmati Rice')}
            {renderFieldInput('commodityName', <Tag className="w-3.5 h-3.5 text-slate-500" />, 'Generic Commodity Name')}
            {renderFieldInput('netQuantity', <Scale className="w-3.5 h-3.5 text-blue-600" />, 'e.g. 5 kg or 1 L')}
            {renderFieldInput('dimensions', <Scale className="w-3.5 h-3.5 text-slate-500" />, 'e.g. 24cm x 15cm')}
          </div>
        </div>

        {/* Category 2: Pricing & Unit Sale Price */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-slate-400" />
            <span>2. Pricing & Unit Sale Price (Rule 6(1)(e) & GSR 779(E))</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {renderFieldInput('mrp', <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />, 'e.g. ₹ 625.00')}
            {renderFieldInput('mrpInclusiveTax', <IndianRupee className="w-3.5 h-3.5 text-slate-500" />, 'Inclusive of all taxes')}
            {renderFieldInput('unitSalePrice', <IndianRupee className="w-3.5 h-3.5 text-purple-600" />, 'e.g. ₹ 125.00 / kg')}
          </div>
        </div>

        {/* Category 3: Manufacturer, Packer & Origin */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span>3. Manufacturer, Packer & Country of Origin (Rule 6(1)(a) & (b))</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {renderFieldInput('manufacturerName', <Building2 className="w-3.5 h-3.5 text-slate-600" />)}
            {renderFieldInput('countryOfOrigin', <Building2 className="w-3.5 h-3.5 text-indigo-600" />, 'e.g. India')}
            <div className="sm:col-span-2">
              {renderFieldInput('manufacturerAddress', <Building2 className="w-3.5 h-3.5 text-slate-600" />, 'Complete registered factory premises address with PIN code')}
            </div>
            {renderFieldInput('packerName', <Building2 className="w-3.5 h-3.5 text-slate-400" />)}
            {renderFieldInput('importerName', <Building2 className="w-3.5 h-3.5 text-purple-600" />, 'Mandatory for foreign commodities')}
          </div>
        </div>

        {/* Category 4: Consumer Grievance & Redressal */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-slate-400" />
            <span>4. Consumer Grievance & Complaint Redressal (Rule 6(1)(n))</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {renderFieldInput('consumerCarePhone', <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />, 'Toll Free Helpline / Phone')}
            {renderFieldInput('consumerCareEmail', <PhoneCall className="w-3.5 h-3.5 text-blue-600" />, 'customercare@company.com')}
            {renderFieldInput('consumerCareName', <PhoneCall className="w-3.5 h-3.5 text-slate-500" />, 'Consumer Grievance Officer')}
          </div>
        </div>

        {/* Category 5: Dates, Batch & Regulatory */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>5. Dates, Batch Number & Regulatory Codes (Rule 6(1)(d) & FSSAI)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {renderFieldInput('mfgMonthYear', <Calendar className="w-3.5 h-3.5 text-slate-600" />, 'MM/YYYY')}
            {renderFieldInput('expiryDate', <Calendar className="w-3.5 h-3.5 text-amber-600" />, 'Best before / Expiry')}
            {renderFieldInput('batchNumber', <ShieldCheck className="w-3.5 h-3.5 text-slate-600" />, 'B.No. / Lot')}
            {renderFieldInput('fssaiNumber', <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />, '14-digit FSSAI')}
          </div>
        </div>
      </div>
    </div>
  );
}
