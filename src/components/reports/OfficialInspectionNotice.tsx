'use client';

import React from 'react';
import { InspectionRecord } from '@/types/inspection';
import { Printer, Download, ArrowLeft, ShieldCheck, Scale, AlertOctagon, CheckCircle2, QrCode, FileText } from 'lucide-react';
import Link from 'next/link';

interface OfficialInspectionNoticeProps {
  inspection: InspectionRecord;
  onBack?: () => void;
}

export function OfficialInspectionNotice({ inspection, onBack }: OfficialInspectionNoticeProps) {
  const criticalViolations = inspection.validationResults.filter((r) => !r.passed && r.severity === 'CRITICAL');
  const warningViolations = inspection.validationResults.filter((r) => !r.passed && r.severity === 'WARNING');
  const passedRules = inspection.validationResults.filter((r) => r.passed);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar (hidden on print) */}
      <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 shadow-sm print:hidden">
        <div className="flex items-center gap-2">
          {onBack ? (
            <button
              onClick={onBack}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Analysis</span>
            </button>
          ) : (
            <Link
              href="/history"
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to History</span>
            </Link>
          )}
          <span className="text-xs text-slate-500 font-mono">
            Ref: {inspection.inspectionNumber}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Notice / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Notice Paper Sheet */}
      <div className="bg-white border border-slate-300 rounded-xl shadow-lg p-6 sm:p-10 max-w-4xl mx-auto text-slate-900 print:border-none print:shadow-none print:p-0 print:m-0">
        {/* Government Header */}
        <div className="text-center border-b-2 border-slate-900 pb-4 mb-6">
          <div className="w-12 h-12 bg-gov-navy text-amber-400 rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-lg border-2 border-amber-300 shadow">
            <Scale className="w-7 h-7" />
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-slate-600">
            Government of India • Department of Consumer Affairs
          </div>
          <h1 className="text-lg sm:text-xl font-black text-gov-navy uppercase tracking-tight mt-0.5">
            Directorate of Legal Metrology
          </h1>
          <div className="text-xs font-semibold text-slate-700 mt-0.5">
            STATUTORY INSPECTION &amp; COMPLIANCE NOTICE (FORM LM-01)
          </div>
          <div className="text-[10px] text-slate-500 mt-1">
            Issued under Section 15 &amp; Section 36 of Legal Metrology Act, 2009 read with Legal Metrology (Packaged Commodities) Rules, 2011
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs mb-6">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Inspection Reference:</span>
            <span className="font-mono font-bold text-blue-900">{inspection.inspectionNumber}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Inspection Timestamp:</span>
            <span className="font-medium text-slate-800">{new Date(inspection.createdAt).toLocaleString('en-IN')}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Inspecting Officer:</span>
            <span className="font-medium text-slate-800">{inspection.inspector.name}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Compliance Score:</span>
            <span className={`font-bold ${
              inspection.complianceScore.overallScore >= 90 ? 'text-emerald-700' :
              inspection.complianceScore.overallScore >= 70 ? 'text-amber-700' : 'text-rose-700'
            }`}>
              {inspection.complianceScore.overallScore}/100 ({inspection.status})
            </span>
          </div>
        </div>

        {/* Product Specimen & Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 border-b border-slate-200 pb-5">
          <div className="sm:col-span-2 space-y-2 text-xs">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 border-b pb-1">
              1. Packaged Commodity Particulars
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><strong>Product / Brand:</strong> {inspection.productName}</div>
              <div><strong>Commodity Category:</strong> {inspection.commodityType}</div>
              <div><strong>Declared Net Qty:</strong> {inspection.declarations.netQuantity?.value || 'N/A'}</div>
              <div><strong>Declared MRP:</strong> {inspection.declarations.mrp?.value || 'N/A'}</div>
              <div><strong>Unit Sale Price:</strong> {inspection.declarations.unitSalePrice?.value || 'Not Declared'}</div>
              <div><strong>Barcode:</strong> {inspection.barcode || 'N/A'}</div>
              <div className="col-span-2">
                <strong>Manufacturer Name &amp; Address:</strong>{' '}
                {inspection.declarations.manufacturerName?.value || 'N/A'}, {inspection.declarations.manufacturerAddress?.value || 'Address Missing'}
              </div>
              <div className="col-span-2">
                <strong>Sampling Location:</strong>{' '}
                {inspection.location.marketName}, {inspection.location.district}, {inspection.location.state}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-2 bg-slate-50 border border-slate-200 rounded-lg">
            <img
              src={inspection.imageUrl}
              alt="Evidence Specimen"
              className="h-32 w-auto object-contain rounded border border-slate-300 mb-1"
            />
            <span className="text-[10px] text-slate-500 font-mono text-center">
              Specimen Evidence Snapshot
            </span>
          </div>
        </div>

        {/* Violations Section */}
        <div className="mb-6">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 mb-2 flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4 text-rose-600" />
            <span>2. Statutory Violations &amp; Irregularities Found</span>
          </h3>

          {criticalViolations.length === 0 && warningViolations.length === 0 ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>
                <strong>FULL STATUTORY COMPLIANCE:</strong> The packaging was inspected and verified. All mandatory declarations prescribed under Rule 6, Rule 12, and GSR 779(E) are present and legally compliant.
              </span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse border border-slate-300">
                <thead>
                  <tr className="bg-slate-100 text-slate-800">
                    <th className="border border-slate-300 p-2 text-left">Severity</th>
                    <th className="border border-slate-300 p-2 text-left">Statutory Rule</th>
                    <th className="border border-slate-300 p-2 text-left">Detected Non-Compliance</th>
                    <th className="border border-slate-300 p-2 text-left">Required Remedy &amp; Section</th>
                  </tr>
                </thead>
                <tbody>
                  {[...criticalViolations, ...warningViolations].map((v) => (
                    <tr key={v.rule_id} className="border-b border-slate-200">
                      <td className="border border-slate-300 p-2 font-bold whitespace-nowrap">
                        <span className={v.severity === 'CRITICAL' ? 'text-rose-700' : 'text-amber-700'}>
                          {v.severity}
                        </span>
                      </td>
                      <td className="border border-slate-300 p-2 font-mono whitespace-nowrap">
                        {v.statutory_ref}
                      </td>
                      <td className="border border-slate-300 p-2">
                        <strong>{v.rule_name}:</strong> {v.explanation}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {v.recommended_action}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* AI Executive Assessment */}
        <div className="mb-6 p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs">
          <h4 className="font-bold text-[11px] uppercase tracking-wider text-gov-navy mb-1">
            3. Officer Summary &amp; Compliance Synthesis
          </h4>
          <p className="text-slate-700 leading-relaxed">
            {inspection.aiSummary.executiveSummary}
          </p>
        </div>

        {/* Statutory Directive / Order */}
        {criticalViolations.length > 0 && (
          <div className="mb-6 p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-900">
            <h4 className="font-bold text-[11px] uppercase tracking-wider text-rose-950 mb-1">
              4. Statutory Order / Show-Cause Directive
            </h4>
            <p className="leading-relaxed">
              The manufacturer / packer / distributor is hereby called upon to show cause within <strong>15 working days</strong> from the receipt of this notice as to why penal proceedings under Section 36 of the Legal Metrology Act, 2009 should not be initiated against you for manufacturing/packing/selling non-standard packaged commodities.
            </p>
          </div>
        )}

        {/* Official Signatures & QR Block */}
        <div className="pt-6 border-t-2 border-slate-900 mt-6 grid grid-cols-3 items-end text-xs">
          {/* QR Verification */}
          <div className="flex items-center gap-2">
            <div className="w-16 h-16 bg-slate-100 border border-slate-300 rounded flex items-center justify-center p-1">
              <QrCode className="w-12 h-12 text-slate-800" />
            </div>
            <div className="text-[10px] text-slate-500">
              <span className="font-bold text-slate-700 block">NIC / Metrology QR</span>
              Scan to verify authentic statutory inspection record
            </div>
          </div>

          {/* Central Seal */}
          <div className="text-center text-[10px] text-slate-400">
            <div className="font-bold text-slate-600">DIRECTORATE SEAL</div>
            Zone IV Enforcement Directorate
          </div>

          {/* Digital Signature */}
          <div className="text-right">
            <div className="text-[10px] text-blue-900 font-mono font-bold mb-1">
              [DIGITALLY SIGNED &amp; VERIFIED]
            </div>
            <div className="font-bold text-slate-900">{inspection.inspector.name}</div>
            <div className="text-[10px] text-slate-600">{inspection.inspector.badgeNumber}</div>
            <div className="text-[10px] text-slate-500">{inspection.inspector.department}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
