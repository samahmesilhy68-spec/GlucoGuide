import type { Patient, AnalyticsSummary } from '@/types';

/**
 * Mock dataset for the Doctor Dashboard. Backend stays disconnected — these
 * records exist only to populate the UI. They are clearly local fixtures, not
 * fabricated backend output.
 */
export const mockPatients: Patient[] = [
  { id: 'PT-1001', name: 'Aisha Mahmoud', age: 58, gender: 'Female', bmi: 31.4, hba1c: 8.2, glucoseFasting: 142, systolicBp: 148, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 94, risk: 'danger', status: 'finalized', date: '2025-07-14', lastVisit: '2025-07-14' },
  { id: 'PT-1002', name: 'Omar Haddad', age: 47, gender: 'Male', bmi: 28.9, hba1c: 6.1, glucoseFasting: 108, systolicBp: 132, prediction: 'Pre-Diabetes', type: 'Pre-Diabetes', confidence: 71, risk: 'warning', status: 'pending', date: '2025-07-13', lastVisit: '2025-07-13' },
  { id: 'PT-1003', name: 'Layla Farouk', age: 34, gender: 'Female', bmi: 23.1, hba1c: 5.2, glucoseFasting: 88, systolicBp: 112, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 97, risk: 'healthy', status: 'finalized', date: '2025-07-12', lastVisit: '2025-07-12' },
  { id: 'PT-1004', name: 'Yusuf Ibrahim', age: 62, gender: 'Male', bmi: 33.7, hba1c: 9.4, glucoseFasting: 168, systolicBp: 155, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 96, risk: 'danger', status: 'finalized', date: '2025-07-11', lastVisit: '2025-07-11' },
  { id: 'PT-1005', name: 'Maryam Saleh', age: 29, gender: 'Female', bmi: 22.4, hba1c: 5.0, glucoseFasting: 84, systolicBp: 108, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 98, risk: 'healthy', status: 'finalized', date: '2025-07-10', lastVisit: '2025-07-10' },
  { id: 'PT-1006', name: 'Khalil Nasser', age: 55, gender: 'Male', bmi: 30.2, hba1c: 7.1, glucoseFasting: 126, systolicBp: 140, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 88, risk: 'danger', status: 'pending', date: '2025-07-09', lastVisit: '2025-07-09' },
  { id: 'PT-1007', name: 'Nadia Hassan', age: 41, gender: 'Female', bmi: 27.5, hba1c: 5.8, glucoseFasting: 98, systolicBp: 122, prediction: 'Pre-Diabetes', type: 'Pre-Diabetes', confidence: 64, risk: 'warning', status: 'draft', date: '2025-07-08', lastVisit: '2025-07-08' },
  { id: 'PT-1008', name: 'Tariq Mansour', age: 68, gender: 'Male', bmi: 35.1, hba1c: 10.1, glucoseFasting: 184, systolicBp: 162, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 99, risk: 'danger', status: 'finalized', date: '2025-07-07', lastVisit: '2025-07-07' },
  { id: 'PT-1009', name: 'Salma Rashid', age: 38, gender: 'Female', bmi: 24.8, hba1c: 5.3, glucoseFasting: 90, systolicBp: 116, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 95, risk: 'healthy', status: 'finalized', date: '2025-07-06', lastVisit: '2025-07-06' },
  { id: 'PT-1010', name: 'Ibrahim Selim', age: 52, gender: 'Male', bmi: 29.4, hba1c: 6.4, glucoseFasting: 112, systolicBp: 136, prediction: 'Pre-Diabetes', type: 'Pre-Diabetes', confidence: 76, risk: 'warning', status: 'pending', date: '2025-07-05', lastVisit: '2025-07-05' },
  { id: 'PT-1011', name: 'Fatima Zahra', age: 45, gender: 'Female', bmi: 26.7, hba1c: 5.6, glucoseFasting: 95, systolicBp: 120, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 92, risk: 'healthy', status: 'finalized', date: '2025-07-04', lastVisit: '2025-07-04' },
  { id: 'PT-1012', name: 'Adel Karim', age: 59, gender: 'Male', bmi: 32.0, hba1c: 8.8, glucoseFasting: 156, systolicBp: 150, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 93, risk: 'danger', status: 'finalized', date: '2025-07-03', lastVisit: '2025-07-03' },
  { id: 'PT-1013', name: 'Hana Mostafa', age: 33, gender: 'Female', bmi: 21.9, hba1c: 5.1, glucoseFasting: 86, systolicBp: 110, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 96, risk: 'healthy', status: 'finalized', date: '2025-07-02', lastVisit: '2025-07-02' },
  { id: 'PT-1014', name: 'Samir Attia', age: 64, gender: 'Male', bmi: 34.2, hba1c: 9.7, glucoseFasting: 172, systolicBp: 158, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 97, risk: 'danger', status: 'pending', date: '2025-07-01', lastVisit: '2025-07-01' },
  { id: 'PT-1015', name: 'Reem Wael', age: 36, gender: 'Female', bmi: 25.3, hba1c: 5.7, glucoseFasting: 96, systolicBp: 118, prediction: 'Pre-Diabetes', type: 'Pre-Diabetes', confidence: 68, risk: 'warning', status: 'draft', date: '2025-06-30', lastVisit: '2025-06-30' },
  { id: 'PT-1016', name: 'Khaled Fouad', age: 49, gender: 'Male', bmi: 28.1, hba1c: 6.0, glucoseFasting: 104, systolicBp: 128, prediction: 'Pre-Diabetes', type: 'Pre-Diabetes', confidence: 73, risk: 'warning', status: 'pending', date: '2025-06-29', lastVisit: '2025-06-29' },
  { id: 'PT-1017', name: 'Mona Adel', age: 27, gender: 'Female', bmi: 22.1, hba1c: 4.9, glucoseFasting: 82, systolicBp: 106, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 99, risk: 'healthy', status: 'finalized', date: '2025-06-28', lastVisit: '2025-06-28' },
  { id: 'PT-1018', name: 'Nabil Ezzat', age: 61, gender: 'Male', bmi: 31.8, hba1c: 8.5, glucoseFasting: 149, systolicBp: 146, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 91, risk: 'danger', status: 'finalized', date: '2025-06-27', lastVisit: '2025-06-27' },
  { id: 'PT-1019', name: 'Sherine Galal', age: 43, gender: 'Female', bmi: 26.2, hba1c: 5.5, glucoseFasting: 92, systolicBp: 120, prediction: 'No Diabetes', type: 'No Diabetes', confidence: 90, risk: 'healthy', status: 'finalized', date: '2025-06-26', lastVisit: '2025-06-26' },
  { id: 'PT-1020', name: 'Hossam Tarek', age: 57, gender: 'Male', bmi: 30.8, hba1c: 7.8, glucoseFasting: 138, systolicBp: 144, prediction: 'Type 2 Diabetes', type: 'Type 2 Diabetes', confidence: 89, risk: 'danger', status: 'pending', date: '2025-06-25', lastVisit: '2025-06-25' },
];

/** Derived dashboard metrics computed once from the mock dataset. */
export const mockSummary = {
  total: mockPatients.length,
  noDiabetes: mockPatients.filter((p) => p.type === 'No Diabetes').length,
  preDiabetes: mockPatients.filter((p) => p.type === 'Pre-Diabetes').length,
  type1: mockPatients.filter((p) => p.type === 'Type 1 Diabetes').length,
  gestational: mockPatients.filter((p) => p.type === 'Gestational Diabetes').length,
  type2: mockPatients.filter((p) => p.type === 'Type 2 Diabetes').length,
  highRisk: mockPatients.filter((p) => p.risk === 'danger').length,
};

/**
 * Prediction distribution series for the donut chart.
 * Mirrors the five diabetes classes used by the GlucoGuide AI model.
 * Placeholder values demonstrate the five categories until backend data is wired in.
 */
export const predictionDistribution = [
  { name: 'No Diabetes', value: 38, color: 'hsl(var(--chart-3))' },
  { name: 'Pre-Diabetes', value: 24, color: 'hsl(var(--chart-4))' },
  { name: 'Type 2 Diabetes', value: 22, color: 'hsl(var(--chart-5))' },
  { name: 'Type 1 Diabetes', value: 9, color: 'hsl(var(--chart-1))' },
  { name: 'Gestational Diabetes', value: 7, color: 'hsl(var(--chart-2))' },
];

/** Age distribution series (histogram buckets). */
export const ageDistribution = [
  { range: '20–29', count: mockPatients.filter((p) => (p.age ?? 0) >= 20 && (p.age ?? 0) < 30).length },
  { range: '30–39', count: mockPatients.filter((p) => (p.age ?? 0) >= 30 && (p.age ?? 0) < 40).length },
  { range: '40–49', count: mockPatients.filter((p) => (p.age ?? 0) >= 40 && (p.age ?? 0) < 50).length },
  { range: '50–59', count: mockPatients.filter((p) => (p.age ?? 0) >= 50 && (p.age ?? 0) < 60).length },
  { range: '60–69', count: mockPatients.filter((p) => (p.age ?? 0) >= 60 && (p.age ?? 0) < 70).length },
];

/** HbA1c distribution series by clinical band. */
export const hba1cDistribution = [
  { band: '< 5.7 (Normal)', count: mockPatients.filter((p) => (p.hba1c ?? 0) < 5.7).length },
  { band: '5.7–6.4 (Pre)', count: mockPatients.filter((p) => (p.hba1c ?? 0) >= 5.7 && (p.hba1c ?? 0) < 6.5).length },
  { band: '6.5–8.0', count: mockPatients.filter((p) => (p.hba1c ?? 0) >= 6.5 && (p.hba1c ?? 0) <= 8.0).length },
  { band: '> 8.0 (High)', count: mockPatients.filter((p) => (p.hba1c ?? 0) > 8.0).length },
];

/** Monthly reports trend (last 7 months). */
export const monthlyReports = [
  { month: 'Jan', reports: 42, predictions: 35 },
  { month: 'Feb', reports: 51, predictions: 44 },
  { month: 'Mar', reports: 48, predictions: 40 },
  { month: 'Apr', reports: 63, predictions: 55 },
  { month: 'May', reports: 71, predictions: 62 },
  { month: 'Jun', reports: 68, predictions: 59 },
  { month: 'Jul', reports: 80, predictions: mockPatients.length + 60 },
];

/** Kept for compatibility with the existing analytics API surface. */
export const mockAnalytics: AnalyticsSummary = {
  totalPatients: mockSummary.total,
  positiveCases: mockSummary.type2,
  negativeCases: mockSummary.noDiabetes,
  highRisk: mockSummary.highRisk,
  riskDistribution: predictionDistribution.map((p) => ({ name: p.name, value: p.value, color: p.color })),
  predictionBreakdown: predictionDistribution.map((p) => ({ name: p.name, value: p.value, color: p.color })),
  glucoseTrend: monthlyReports.map((m) => ({ date: m.month, glucose: m.reports, hba1c: m.predictions })),
  hba1cBands: hba1cDistribution.map((h) => ({ band: h.band, patients: h.count })),
};
