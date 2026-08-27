# LegalMetrology Guard ???? (Smart India Hackathon 2026 - PS SIH26034)

> **Software System to check compliance of Packaged Commodities under Legal Metrology (Packaged Commodities) Rules, 2011 by scanning products, images and labels.**

---

## ??? Executive Summary

**LegalMetrology Guard** is an end-to-end AI and computer vision verification system built specifically for the Directorate of Legal Metrology, Department of Consumer Affairs, Government of India. It automates statutory package label audits, extracts 22+ mandatory declarations, detects missing or non-compliant markings, calculates a weighted 0�100 compliance rating, and compiles official **Form LM-01 Statutory Inspection & Show-Cause Notices**.

The application is structured for instant hackathon demonstration with offline high-fidelity mock OCR and AI engines, while offering clean plug-and-play adapter interfaces for **Google Cloud Vision / Tesseract OCR**, **Gemini Pro LLMs**, and **PostgreSQL / Prisma**.

---

## ? Core Features & Capabilities

1. **Multimodal Package Ingestion**:
   - Drag & drop image upload (JPG, PNG, WEBP).
   - Live camera capture feed using browser MediaDevices API with framing guides and retake modes.
   - 1-Click **SIH 2026 Demo Mode** with 5 curated Indian packaged consumer goods test cases.

2. **Multi-Stage AI/OCR Label Extraction**:
   - 7-stage animated scanning visualizer (Preprocessing $\rightarrow$ Edge Detection $\rightarrow$ OCR $\rightarrow$ Field Classification $\rightarrow$ Rule Engine $\rightarrow$ Risk Scoring $\rightarrow$ Notice Generation).
   - Extracts 22+ statutory declarations (MRP, Metric Net Qty, Unit Sale Price, Manufacturer Address, Country of Origin, Customer Care Email & Helpline, Mfg/Packing Date, Expiry, Batch No., FSSAI Lic., Font Height).
   - Interactive bounding box overlay on package preview image.
   - Fully editable structured form with live re-evaluation upon field corrections.

3. **Statutory Rules Engine (LM PC Rules 2011)**:
   - Rule 6(1)(a): Manufacturer / Packer complete physical premises address.
   - Rule 6(1)(b): Mandatory Country of Origin for imported commodities.
   - Rule 6(1)(c): Generic commodity name descriptor on Principal Display Panel.
   - Rule 6(1)(d) & Rule 12: Strict SI metric units (prohibits illegal abbreviations like *gms, kgs, ltr*).
   - Rule 6(1)(e): MRP declaration with mandatory "inclusive of all taxes" clause.
   - Rule 6(1)(ea): Mandatory Unit Sale Price (USP e.g. ?/g, ?/ml) for packs > 100g/ml (Gazette GSR 779(E) w.e.f. 2022).
   - Rule 6(1)(n): Consumer grievance redressal officer, telephone helpline, and email ID.
   - Rule 9: Minimum numeral & letter height standards.

4. **Compliance Scoring & Actionable Enforcement**:
   - Circular visual compliance gauge (0�100) with status badges: `COMPLIANT` (90�100), `NEEDS REVIEW` (70�89), `NON-COMPLIANT` (<70).
   - Categorized non-compliance cards detailing detected string vs statutory standard, legal explanation, and recommended officer action.
   - **AI Legal Metrology Officer Briefing**: Plain-language legal summary with actionable inspector next steps and an LLM Prompt Debugger modal.

5. **Official Statutory Report Generator**:
   - Government of India / Department of Consumer Affairs Form LM-01 Notice.
   - Includes National Emblem header, QR verification stamp, Evidence photo, Declarations table, Broken Rules matrix, Digital Signature seal, and `@media print` PDF export.

6. **Historical Registry & Admin Controls**:
   - Searchable, filterable, sortable historical inspection log with CSV export.
   - Admin Rules Engine configurator: Toggle active rules, change severity weights, and reset to Gazette defaults.
   - Security Audit Log tracking every scan, manual field edit, rule modification, and notice download.
   - Role-Based Access Control (RBAC) switcher (`ADMIN`, `INSPECTOR`, `VIEWER`).

---

## ?? Quick Start Guide

### Prerequisites
- Node.js v18+ or v20+ / v24+
- npm / yarn / pnpm

### 1. Install & Run
```bash
# Navigate to project directory
cd legal-metrology-inspector

# Install dependencies
npm install

# Run development server (runs on port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ?? 5 Curated SIH Demo Test Scenarios

Use the **Demo Mode Bar** at the top or click `/scan`:

| Scenario | Product Specimen | Expected Result | Score | Key Violation / Test Focus |
|---|---|---|---|---|
| **1. Fully Compliant** | Shree Annapurna Basmati Rice (5 kg) | `COMPLIANT` | 98/100 | Full address with PIN, SI metric units, valid USP (?125/kg), dual customer care contacts. |
| **2. Minor Warnings** | FreshHarvest Mustard Oil (1 L) | `NEEDS REVIEW` | 82/100 | Customer care email low confidence / partially blurred on shrink sleeve, non-standard date abbreviation. |
| **3. Critical Non-Compliant** | CrispyBite Masala Potato Chips (150 g) | `NON-COMPLIANT` | 56/100 | **Missing Unit Sale Price (USP)** on pack > 100g (Gazette GSR 779(E)), missing consumer care email. |
| **4. Imported Goods** | GlowSkin Korean Face Wash (100 ml) | `NON-COMPLIANT` | 42/100 | Missing Indian Importer registration details and missing **Country of Origin** declaration (Rule 6(1)(b)). |
| **5. High-Risk Packaging** | PowerMax Pro Protein Bar (60 g) | `NON-COMPLIANT` | 32/100 | Illegal unit symbols (`60 gms` instead of `60 g`), incomplete manufacturer address, missing batch number. |

---

## ?? Architecture & Production Integration Points

The code is strictly decoupled into modular layers:

```
src/
+-- app/                  # Next.js 14 App Router (Pages & REST API routes)
+-- components/           # Modular UI Components (Layout, Scanner, Extraction, Reports)
+-- rules/                # Legal Metrology statutory rules & functional validators
+-- services/             # Decoupled Service Architecture:
�   +-- ocr/              # IOCRService -> MockOCRService & RealOCRService
�   +-- ai/               # IAIService -> MockAIService & RealAIService
�   +-- compliance/       # ComplianceEngine, RiskScorer, ReportGenerator
+-- data/                 # Mock products, historical inspections & audit logs
+-- lib/                  # Local storage manager, utilities, and constants
```

### 1. Connecting Real OCR (Google Vision / Tesseract / AWS Textract)
File: `src/services/ocr/RealOCRService.ts`
```typescript
// Replace mock with Google Cloud Vision:
import vision from '@google-cloud/vision';
const client = new vision.ImageAnnotatorClient();
const [result] = await client.textDetection(imageBuffer);
```

### 2. Connecting Real LLM (Google Gemini API)
File: `src/services/ai/RealAIService.ts`
```typescript
import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
const result = await model.generateContent(structuredPrompt);
```

### 3. Connecting PostgreSQL & Prisma
Add `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Inspection {
  id               String   @id @default(uuid())
  inspectionNumber String   @unique
  productName      String
  commodityType    String
  overallScore     Int
  status           String
  imageUrl         String
  declarations     Json
  validationMatrix Json
  createdAt        DateTime @default(now())
}
```

---

## ?? Security Architecture (Built-In)

- **Input Validation**: Client-side & server-side image MIME type (`image/jpeg`, `image/png`, `image/webp`) and file size limits (12 MB).
- **No Secret Leaks**: Zero hardcoded API keys in frontend bundles.
- **Audit Logging**: Every scan, parameter edit, rule toggle, and notice generation records an immutable timestamped log.
- **Role-Based Access**: Multi-tier permission models (`ADMIN`, `INSPECTOR`, `VIEWER`).

---

*Developed for Smart India Hackathon 2026 (SIH26034).*
