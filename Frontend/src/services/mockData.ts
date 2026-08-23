import type { Patient, ClinicalReport, AnalyticsSummary, PredictionRequest, PredictionResponse } from '@/types';

/**
 * Backend API client for the GlucoGuide FastAPI service.
 *
 * The backend is not connected yet. These functions define the contract
 * the UI will consume once the endpoints are wired up. They currently
 * resolve to empty / placeholder responses so the dashboard renders
 * empty and loading states without ever displaying fictional data.
 *
 * Endpoints:
 *   GET /patients   -> Patient[]
 *   GET /reports    -> ClinicalReport[]
 *   GET /analytics  -> AnalyticsSummary
 */

const API_BASE_URL = import.meta.env.VITE_API_URL ?? '';
export const BACKEND_CONNECTED = false;

export interface AsyncResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const api = {
  async getPatients(): Promise<Patient[]> {
    if (!BACKEND_CONNECTED) return [];
    const res = await fetch(`${API_BASE_URL}/patients`);
    if (!res.ok) throw new Error(`GET /patients failed: ${res.status}`);
    return res.json() as Promise<Patient[]>;
  },

  async getReports(): Promise<ClinicalReport[]> {
    if (!BACKEND_CONNECTED) return [];
    const res = await fetch(`${API_BASE_URL}/reports`);
    if (!res.ok) throw new Error(`GET /reports failed: ${res.status}`);
    return res.json() as Promise<ClinicalReport[]>;
  },

  async getAnalytics(): Promise<AnalyticsSummary | null> {
    if (!BACKEND_CONNECTED) return null;
    const res = await fetch(`${API_BASE_URL}/analytics`);
    if (!res.ok) throw new Error(`GET /analytics failed: ${res.status}`);
    return res.json() as Promise<AnalyticsSummary>;
  },

  /**
   * POST /predict — runs the XGBoost model against the patient payload.
   * Always hits the real backend; never fabricates a prediction.
   */
  async predict(payload: PredictionRequest): Promise<PredictionResponse> {
    const res = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`POST /predict failed: ${res.status} ${detail}`);
    }
    return res.json() as Promise<PredictionResponse>;
  },
};

/** Placeholder summary used until real analytics arrive. No fabricated numbers. */
export const emptyAnalytics: AnalyticsSummary = {
  totalPatients: 0,
  positiveCases: 0,
  negativeCases: 0,
  highRisk: 0,
  riskDistribution: [],
  predictionBreakdown: [],
  glucoseTrend: [],
  hba1cBands: [],
};
