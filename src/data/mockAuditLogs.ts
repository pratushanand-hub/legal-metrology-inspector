import { AuditLogEntry } from '@/types/inspection';

export const MOCK_AUDIT_LOGS: AuditLogEntry[] = [
  {
    "id": "LOG-001",
    "timestamp": "2026-08-25T10:35:00Z",
    "userId": "INS-DEL-4082",
    "userName": "Vikramaditya Sharma",
    "userRole": "INSPECTOR",
    "action": "INSPECTION_CREATED",
    "targetId": "INSP-2026-001",
    "details": "Completed inspection of Shree Annapurna Basmati Rice. Compliance score: 98/100 (Compliant).",
    "ipAddress": "10.14.88.21"
  },
  {
    "id": "LOG-002",
    "timestamp": "2026-08-24T14:20:00Z",
    "userId": "INS-DEL-4082",
    "userName": "Vikramaditya Sharma",
    "userRole": "INSPECTOR",
    "action": "INSPECTION_CREATED",
    "targetId": "INSP-2026-002",
    "details": "Completed inspection of FreshHarvest Mustard Oil. Status: Needs Review (Warnings: Customer care email).",
    "ipAddress": "10.14.88.21"
  },
  {
    "id": "LOG-003",
    "timestamp": "2026-08-23T11:10:00Z",
    "userId": "INS-DEL-4082",
    "userName": "Vikramaditya Sharma",
    "userRole": "INSPECTOR",
    "action": "NOTICE_GENERATED",
    "targetId": "INSP-2026-003",
    "details": "Generated Statutory Form 1 Notice for CrispyBite Potato Chips under Section 36 for missing Unit Sale Price.",
    "ipAddress": "10.14.88.21"
  },
  {
    "id": "LOG-004",
    "timestamp": "2026-08-22T09:00:00Z",
    "userId": "ADM-HQ-001",
    "userName": "Dr. Anita Roy, IAS",
    "userRole": "ADMIN",
    "action": "RULE_TOGGLED",
    "targetId": "LM-RULE-007",
    "details": "Configured Unit Sale Price (USP) rule severity to CRITICAL as per Gazette GSR 779(E).",
    "ipAddress": "10.0.1.10"
  }
];
