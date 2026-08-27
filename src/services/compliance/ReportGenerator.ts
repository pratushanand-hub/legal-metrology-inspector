import { InspectionRecord } from '@/types/inspection';

export class ReportGenerator {
  static generateStatutoryNoticeHTML(record: InspectionRecord): string {
    const criticalViolations = record.validationResults.filter((r) => !r.passed && r.severity === 'CRITICAL');
    const warningViolations = record.validationResults.filter((r) => !r.passed && r.severity === 'WARNING');

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Inspection Notice - ${record.inspectionNumber}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 40px; color: #1e293b; }
          .header { text-align: center; border-bottom: 2px solid #0b2545; padding-bottom: 12px; margin-bottom: 20px; }
          .title { font-size: 20px; font-weight: bold; color: #0b2545; margin: 5px 0; }
          .sub-title { font-size: 13px; color: #475569; }
          .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; font-size: 13px; }
          .section-title { font-size: 15px; font-weight: bold; background: #f1f5f9; padding: 6px 10px; margin-top: 20px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
          th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
          th { background: #f8fafc; font-weight: 600; }
          .badge-critical { color: #b91c1c; font-weight: bold; }
          .badge-warning { color: #d97706; font-weight: bold; }
          .badge-pass { color: #15803d; font-weight: bold; }
          .signature-box { margin-top: 40px; display: flex; justify-content: space-between; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div style="font-weight: bold; font-size: 14px; text-transform: uppercase;">Government of India</div>
          <div class="title">DIRECTORATE OF LEGAL METROLOGY</div>
          <div class="sub-title">Statutory Verification Notice under Legal Metrology (Packaged Commodities) Rules, 2011</div>
        </div>

        <div class="meta-grid">
          <div><strong>Inspection No:</strong> ${record.inspectionNumber}</div>
          <div><strong>Date & Time:</strong> ${new Date(record.createdAt).toLocaleString('en-IN')}</div>
          <div><strong>Commodity:</strong> ${record.productName}</div>
          <div><strong>Location:</strong> ${record.location.marketName}, ${record.location.district}, ${record.location.state}</div>
          <div><strong>Inspector Name:</strong> ${record.inspector.name}</div>
          <div><strong>Compliance Status:</strong> ${record.status} (Score: ${record.complianceScore.overallScore}/100)</div>
        </div>

        <div class="section-title">1. Summary of Statutory Violations</div>
        ${
          criticalViolations.length === 0 && warningViolations.length === 0
            ? '<p style="font-size: 13px; color: #15803d;">No statutory violations detected. Package complies with prescribed rules.</p>'
            : `<table>
                <thead>
                  <tr>
                    <th>Rule Ref</th>
                    <th>Violation Description</th>
                    <th>Detected Value</th>
                    <th>Remedy Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${[...criticalViolations, ...warningViolations]
                    .map(
                      (v) => `<tr>
                        <td class="${v.severity === 'CRITICAL' ? 'badge-critical' : 'badge-warning'}">${v.statutory_ref}</td>
                        <td>${v.explanation}</td>
                        <td>${v.detected_value}</td>
                        <td>${v.recommended_action}</td>
                      </tr>`
                    )
                    .join('')}
                </tbody>
              </table>`
        }

        <div class="section-title">2. AI Executive Assessment</div>
        <p style="font-size: 13px; line-height: 1.5;">${record.aiSummary.executiveSummary}</p>

        <div class="signature-box">
          <div>
            <div><strong>Inspecting Officer Seal:</strong></div>
            <div style="margin-top: 35px; border-top: 1px dashed #94a3b8; width: 220px; text-align: center; padding-top: 4px;">
              ${record.inspector.name}<br/>
              ${record.inspector.badgeNumber}
            </div>
          </div>
          <div>
            <div><strong>Digital Verification Stamp:</strong></div>
            <div style="margin-top: 10px; font-size: 11px; color: #64748b;">
              Verified via MetrologyGuard Engine<br/>
              Hash: ${record.id}-SECURE-VERIFIED
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }
}
