import { ComplianceScore, InspectionStatus } from '@/types/inspection';
import { RuleValidationResult } from '@/types/rule';

export class RiskScorer {
  static calculateScore(results: RuleValidationResult[]): ComplianceScore {
    if (results.length === 0) {
      return {
        overallScore: 100,
        status: 'COMPLIANT',
        passedCount: 0,
        warningCount: 0,
        criticalCount: 0,
        infoCount: 0,
        totalRulesEvaluated: 0,
        categoryScores: {}
      };
    }

    let totalWeight = 0;
    let earnedWeight = 0;

    let passedCount = 0;
    let warningCount = 0;
    let criticalCount = 0;
    let infoCount = 0;

    const categoryScores: Record<string, { score: number; max: number; passed: boolean }> = {};

    results.forEach((r) => {
      const w = r.weight || 5;
      totalWeight += w;

      if (!categoryScores[r.category]) {
        categoryScores[r.category] = { score: 0, max: 0, passed: true };
      }
      categoryScores[r.category].max += w;

      if (r.passed) {
        passedCount++;
        earnedWeight += w;
        categoryScores[r.category].score += w;
      } else {
        if (r.severity === 'CRITICAL') {
          criticalCount++;
          earnedWeight += 0; // 0 weight
          categoryScores[r.category].passed = false;
        } else if (r.severity === 'WARNING') {
          warningCount++;
          earnedWeight += w * 0.4; // partial deduction
        } else {
          infoCount++;
          earnedWeight += w * 0.8;
        }
      }
    });

    let rawScore = Math.round((earnedWeight / (totalWeight || 1)) * 100);

    // Hard penalties for critical violations
    if (criticalCount >= 2) {
      rawScore = Math.min(rawScore, 48);
    } else if (criticalCount === 1) {
      rawScore = Math.min(rawScore, 68);
    }

    let status: InspectionStatus = 'COMPLIANT';
    if (criticalCount > 0 || rawScore < 70) {
      status = 'NON_COMPLIANT';
    } else if (warningCount > 0 || rawScore < 90) {
      status = 'NEEDS_REVIEW';
    }

    return {
      overallScore: rawScore,
      status,
      passedCount,
      warningCount,
      criticalCount,
      infoCount,
      totalRulesEvaluated: results.length,
      categoryScores
    };
  }
}
