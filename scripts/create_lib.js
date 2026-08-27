const fs = require('fs');
const path = require('path');

const utilsContent = `import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { InspectionStatus, RuleSeverity } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrencyINR(amount: number | string): string {
  if (typeof amount === 'string') {
    const num = parseFloat(amount.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return amount;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(num);
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatDate(dateString: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  } catch {
    return dateString;
  }
}

export function getStatusBadgeInfo(status: InspectionStatus) {
  switch (status) {
    case 'COMPLIANT':
      return {
        label: 'Compliant',
        bg: 'bg-emerald-50 text-emerald-700 border-emerald-300',
        dot: 'bg-emerald-500',
        color: '#10B981'
      };
    case 'NEEDS_REVIEW':
      return {
        label: 'Needs Review',
        bg: 'bg-amber-50 text-amber-700 border-amber-300',
        dot: 'bg-amber-500',
        color: '#F59E0B'
      };
    case 'NON_COMPLIANT':
      return {
        label: 'Non-Compliant',
        bg: 'bg-rose-50 text-rose-700 border-rose-300',
        dot: 'bg-rose-500',
        color: '#EF4444'
      };
    default:
      return {
        label: 'Unknown',
        bg: 'bg-slate-100 text-slate-700 border-slate-300',
        dot: 'bg-slate-400',
        color: '#64748B'
      };
  }
}

export function getSeverityBadgeInfo(severity: RuleSeverity) {
  switch (severity) {
    case 'CRITICAL':
      return {
        label: 'CRITICAL',
        badgeClass: 'bg-rose-100 text-rose-800 border-rose-300 font-semibold',
        borderClass: 'border-l-4 border-l-rose-500',
        iconColor: 'text-rose-600'
      };
    case 'WARNING':
      return {
        label: 'WARNING',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-300 font-semibold',
        borderClass: 'border-l-4 border-l-amber-500',
        iconColor: 'text-amber-600'
      };
    case 'INFO':
      return {
        label: 'INFO',
        badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
        borderClass: 'border-l-4 border-l-blue-400',
        iconColor: 'text-blue-600'
      };
    case 'PASS':
      return {
        label: 'PASS',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        borderClass: 'border-l-4 border-l-emerald-500',
        iconColor: 'text-emerald-600'
      };
  }
}
`;

const storageContent = `import { InspectionRecord, AuditLogEntry, UserProfile } from '@/types/inspection';
import { ComplianceRule } from '@/types/rule';
import { DEFAULT_COMPLIANCE_RULES } from '@/rules/legalMetrologyRules';
import { MOCK_INSPECTIONS } from '@/data/mockInspections';
import { MOCK_AUDIT_LOGS } from '@/data/mockAuditLogs';
import { DEFAULT_INSPECTOR, MOCK_USERS } from './constants';

const KEYS = {
  INSPECTIONS: 'lm_inspections_v1',
  RULES: 'lm_rules_v1',
  AUDIT_LOGS: 'lm_audit_logs_v1',
  CURRENT_USER: 'lm_current_user_v1',
  DEMO_PRODUCT_ID: 'lm_demo_product_id_v1'
};

export class AppStorage {
  static isClient(): boolean {
    return typeof window !== 'undefined';
  }

  // Current User
  static getCurrentUser(): UserProfile {
    if (!this.isClient()) return DEFAULT_INSPECTOR;
    const stored = localStorage.getItem(KEYS.CURRENT_USER);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_INSPECTOR;
  }

  static setCurrentUser(user: UserProfile): void {
    if (!this.isClient()) return;
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  }

  // Inspections
  static getInspections(): InspectionRecord[] {
    if (!this.isClient()) return MOCK_INSPECTIONS;
    const stored = localStorage.getItem(KEYS.INSPECTIONS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    // Initialize with mock
    this.saveInspections(MOCK_INSPECTIONS);
    return MOCK_INSPECTIONS;
  }

  static getInspectionById(id: string): InspectionRecord | undefined {
    const list = this.getInspections();
    return list.find((i) => i.id === id || i.inspectionNumber === id);
  }

  static saveInspections(inspections: InspectionRecord[]): void {
    if (!this.isClient()) return;
    localStorage.setItem(KEYS.INSPECTIONS, JSON.stringify(inspections));
  }

  static addInspection(inspection: InspectionRecord): void {
    const list = this.getInspections();
    const updated = [inspection, ...list.filter((i) => i.id !== inspection.id)];
    this.saveInspections(updated);

    // Audit log
    this.addAuditLog({
      id: 'LOG-' + Date.now(),
      timestamp: new Date().toISOString(),
      userId: inspection.inspector.id,
      userName: inspection.inspector.name,
      userRole: inspection.inspector.role,
      action: 'INSPECTION_CREATED',
      targetId: inspection.id,
      details: \`Inspection \${inspection.inspectionNumber} saved for "\${inspection.productName}". Status: \${inspection.status}, Score: \${inspection.complianceScore.overallScore}/100\`
    });
  }

  static updateInspection(inspection: InspectionRecord): void {
    const list = this.getInspections();
    const index = list.findIndex((i) => i.id === inspection.id);
    if (index !== -1) {
      list[index] = inspection;
      this.saveInspections([...list]);
    }
  }

  static deleteInspection(id: string): void {
    const list = this.getInspections();
    const updated = list.filter((i) => i.id !== id);
    this.saveInspections(updated);
  }

  // Rules
  static getRules(): ComplianceRule[] {
    if (!this.isClient()) return DEFAULT_COMPLIANCE_RULES;
    const stored = localStorage.getItem(KEYS.RULES);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    this.saveRules(DEFAULT_COMPLIANCE_RULES);
    return DEFAULT_COMPLIANCE_RULES;
  }

  static saveRules(rules: ComplianceRule[]): void {
    if (!this.isClient()) return;
    localStorage.setItem(KEYS.RULES, JSON.stringify(rules));
  }

  static updateRule(rule: ComplianceRule): void {
    const rules = this.getRules();
    const idx = rules.findIndex((r) => r.rule_id === rule.rule_id);
    if (idx !== -1) {
      rules[idx] = rule;
      this.saveRules([...rules]);

      const user = this.getCurrentUser();
      this.addAuditLog({
        id: 'LOG-' + Date.now(),
        timestamp: new Date().toISOString(),
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: 'RULE_TOGGLED',
        targetId: rule.rule_id,
        details: \`Rule \${rule.rule_id} (\${rule.rule_name}) updated: Enabled=\${rule.enabled}, Severity=\${rule.severity_on_failure}, Weight=\${rule.weight}\`
      });
    }
  }

  static resetRulesToDefault(): void {
    this.saveRules(DEFAULT_COMPLIANCE_RULES);
  }

  // Audit Logs
  static getAuditLogs(): AuditLogEntry[] {
    if (!this.isClient()) return MOCK_AUDIT_LOGS;
    const stored = localStorage.getItem(KEYS.AUDIT_LOGS);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error(e);
      }
    }
    this.saveAuditLogs(MOCK_AUDIT_LOGS);
    return MOCK_AUDIT_LOGS;
  }

  static saveAuditLogs(logs: AuditLogEntry[]): void {
    if (!this.isClient()) return;
    localStorage.setItem(KEYS.AUDIT_LOGS, JSON.stringify(logs));
  }

  static addAuditLog(entry: AuditLogEntry): void {
    const logs = this.getAuditLogs();
    this.saveAuditLogs([entry, ...logs].slice(0, 100)); // cap at 100
  }
}
`;

fs.writeFileSync(path.join(__dirname, '../src/lib/utils.ts'), utilsContent, 'utf8');
fs.writeFileSync(path.join(__dirname, '../src/lib/storage.ts'), storageContent, 'utf8');

// Also create types index file
const typesIndex = `export * from './ocr';
export * from './rule';
export * from './inspection';
export * from './product';
`;
fs.writeFileSync(path.join(__dirname, '../src/types/index.ts'), typesIndex, 'utf8');

console.log('Lib and utils written successfully');
