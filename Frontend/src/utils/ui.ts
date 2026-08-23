import type { RiskLevel, DiabetesClass, PredictionResult } from '@/types';

export const riskStyles: Record<RiskLevel, { className: string; dot: string }> = {
  healthy: { className: 'bg-healthy/10 text-healthy border-healthy/20', dot: 'bg-healthy' },
  warning: { className: 'bg-warning/10 text-warning border-warning/20', dot: 'bg-warning' },
  danger: { className: 'bg-danger/10 text-danger border-danger/20', dot: 'bg-danger' },
};

/** Tailwind badge classes for each of the five ML diabetes classes. */
export const classBadge: Record<DiabetesClass, string> = {
  'No Diabetes': 'bg-healthy/10 text-healthy',
  'Pre-Diabetes': 'bg-warning/10 text-warning',
  'Gestational Diabetes': 'bg-purple-500/10 text-purple-600 dark:text-purple-300',
  'Type 1 Diabetes': 'bg-danger/10 text-danger',
  'Type 2 Diabetes': 'bg-danger/10 text-danger',
};

/** Neutral badge for patients who have not been predicted yet. */
export const notPredictedBadge = 'bg-muted text-muted-foreground';

export function predictionBadge(pred: PredictionResult | undefined): string {
  if (!pred || pred === 'none') return notPredictedBadge;
  return classBadge[pred] ?? notPredictedBadge;
}

export function formatDate(iso?: string | Date, lang: 'en' | 'ar' = 'en'): string {
  // 1. إذا كانت القيمة فارغة أو undefined
  if (!iso) {
    return new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  // 2. التحقق من صحة القيمة المدخلة لتفادي Invalid Date
  const d = new Date(iso);
  if (isNaN(d.getTime())) {
    return new Date().toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  // 3. تحويل التاريخ بشكل طبيعي
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}