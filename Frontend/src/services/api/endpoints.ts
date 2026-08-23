import type {
  Patient, ClinicalReport, AnalyticsSummary,
  PredictionRequest, PredictionResponse,
  ChatRequest, ChatResponse,
} from '@/types';
import { apiClient, toErrorMessage } from './client';

/**
 * Backend endpoint definitions for the GlucoGuide FastAPI service.
 * Each function throws a normalized Error on failure — no mock fallback.
 */
export const endpoints = {
  /** POST /predict — run the XGBoost model against a patient payload. */
  async predict(payload: PredictionRequest): Promise<PredictionResponse> {
    try {
      const { data } = await apiClient.post<PredictionResponse>('/predict', payload);
      return data;
    } catch (err) {
      throw new Error(toErrorMessage(err));
    }
  },

  /** POST /chat — send a message to the AI medical assistant. */
  async chat(payload: ChatRequest): Promise<ChatResponse> {
    try {
      const { data } = await apiClient.post<ChatResponse>('/chat', payload);
      return data;
    } catch (err) {
      throw new Error(toErrorMessage(err));
    }
  },

  /** GET /patients — fetch the doctor's patient panel from the backend. */
/** GET /patients — fetch the doctor's patient panel from the backend. */
/** GET /patients — fetch the doctor's patient panel from the backend. */
async getPatients(): Promise<Patient[]> {
  try {
    const { data } = await apiClient.get<any[]>('/patients');

    return data.map((p) => ({
      id: p.patient_id,
      age: p.age,
      gender: p.gender,
      bmi: p.bmi,
      hba1c: p.hba1c,
      prediction: p.prediction,
      confidence: p.confidence,
      date: p.created_at,
      status: 'finalized',
    }));
  } catch (err) {
    throw new Error(toErrorMessage(err));
  }
},

  /** GET /reports — fetch generated clinical reports. */
  async getReports(): Promise<ClinicalReport[]> {
    try {
      const { data } = await apiClient.get<ClinicalReport[]>('/reports');
      return data;
    } catch (err) {
      throw new Error(toErrorMessage(err));
    }
  },

  /** GET /analytics — fetch aggregated dashboard analytics. */
  async getAnalytics(): Promise<AnalyticsSummary> {
    try {
      const { data } = await apiClient.get<AnalyticsSummary>('/analytics');
      return data;
    } catch (err) {
      throw new Error(toErrorMessage(err));
    }
  },
};
