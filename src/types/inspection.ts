import { ExtractedDeclarations } from './ocr';
import { RuleValidationResult } from './rule';

export type InspectionStatus = 'COMPLIANT' | 'NEEDS_REVIEW' | 'NON_COMPLIANT';
export type UserRole = 'ADMIN' | 'INSPECTOR' | 'VIEWER';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  badgeNumber: string;
  jurisdiction: string;
  department: string;
  avatarUrl?: string;
}

export interface ComplianceScore {
  overallScore: number; // 0 to 100
  status: InspectionStatus;
  passedCount: number;
  warningCount: number;
  criticalCount: number;
  infoCount: number;
  totalRulesEvaluated: number;
  categoryScores: Record<string, { score: number; max: number; passed: boolean }>;
}

export interface AISummary {
  executiveSummary: string;
  riskAssessment: 'LOW' | 'MEDIUM' | 'HIGH';
  keyViolations: string[];
  compliantHighlights: string[];
  inspectorNextSteps: string[];
  promptUsed?: string;
  generatedAt: string;
}

export interface InspectionRecord {
  id: string;
  inspectionNumber: string; // e.g. LM-2026-DEL-00941
  createdAt: string;
  updatedAt: string;
  inspector: UserProfile;
  productName: string;
  brandName?: string;
  commodityType: string;
  barcode?: string;
  imageUrl: string;
  imageThumbnailUrl?: string;
  declarations: ExtractedDeclarations;
  complianceScore: ComplianceScore;
  validationResults: RuleValidationResult[];
  aiSummary: AISummary;
  status: InspectionStatus;
  location: {
    district: string;
    state: string;
    marketName: string;
    latitude?: number;
    longitude?: number;
  };
  inspectorNotes?: string;
  noticeIssued?: boolean;
  noticeNumber?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: 'INSPECTION_CREATED' | 'DECLARATIONS_EDITED' | 'NOTICE_GENERATED' | 'RULE_TOGGLED' | 'INSPECTION_DELETED' | 'SETTINGS_CHANGED';
  targetId: string;
  details: string;
  ipAddress?: string;
}
