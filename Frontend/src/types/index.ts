export type Language = 'en' | 'ar';
export type ThemeMode = 'light' | 'dark';

export type RiskLevel = 'healthy' | 'warning' | 'danger';

/** The five diabetes classes predicted by the GlucoGuide ML model. */
export type DiabetesClass =
  | 'No Diabetes'
  | 'Pre-Diabetes'
  | 'Gestational Diabetes'
  | 'Type 1 Diabetes'
  | 'Type 2 Diabetes';

/** Legacy alias — still surfaced in some places until full migration. */
export type PredictionResult = DiabetesClass | 'none';

export type ReportStatus = 'finalized' | 'pending' | 'draft';

export type ReportType = 'prediction' | 'classification' | 'followup';

/** Full prediction record persisted to the store and shown in the dashboard. */
export interface Patient {
  id: string;
  patient_id?: string;

  age?: number;
  gender?: 'Male' | 'Female';

  bmi?: number;
  hba1c?: number;

  prediction: PredictionResult;
  class?: DiabetesClass;
  confidence: number;

  date: string;
  created_at?: string;

  status: ReportStatus;

  glucoseFasting?: number;
  systolicBp?: number;

  risk?: RiskLevel;
}

export type PatientClassification = DiabetesClass;

/**
 * Clinical report as returned by GET /reports.
 */
export interface ClinicalReport {
  id: string;
  patientId: string;
  type: ReportType;
  status: ReportStatus;
  date: string;
  risk?: RiskLevel;
}

/**
 * Aggregated analytics as returned by GET /analytics.
 */
export interface AnalyticsSummary {
  totalPatients: number;
  positiveCases: number;
  negativeCases: number;
  highRisk: number;
  riskDistribution: { name: string; value: number; color: string }[];
  predictionBreakdown: { name: string; value: number; color: string }[];
  glucoseTrend: { date: string; glucose: number; hba1c: number }[];
  hba1cBands: { band: string; patients: number }[];
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

/** Request body for POST /predict — matches the FastAPI backend model exactly. */
export interface PredictionRequest {
  age: number;
  gender: 'Male' | 'Female';
  bmi: number;
  hba1c: number;
  glucose_fasting: number;
  glucose_postprandial: number;
  cholesterol_total: number;
  systolic_bp: number;
  family_history_diabetes: 0 | 1;
  physical_activity_minutes_per_week: number;
  insulin_level: number;
}

/** Response returned by POST /predict. */
export interface PredictionResponse {
  prediction: DiabetesClass;
  confidence: number;
  risk_level: 'Low' | 'Moderate' | 'High' | string;
  explanation: string;
  recommendation: string;
}

/** Request body for POST /chat — AI medical assistant. */
export interface ChatRequest {
  question: string;
  /** Optional patient context to ground the assistant's answer. */
  context?: {
    patientId?: string;
    prediction?: string;
    risk_level?: string;
  };
}

/** Message in the chat conversation. */
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

/** Response returned by POST /chat. */
export interface ChatResponse {
  answer: string;
  messages?: ChatMessage[];
}