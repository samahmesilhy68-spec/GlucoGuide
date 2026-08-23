import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, ArrowUp, ArrowDown,
  Eye, X, Activity, Droplet, Gauge, HeartPulse, ClipboardList, User, Loader2, AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { predictionBadge } from '@/utils/ui';
import type { Patient, PredictionResult } from '@/types';

type SortKey =
  | 'patient_id'
  | 'age'
  | 'gender'
  | 'hba1c'
  | 'prediction'
  | 'confidence';
type StageFilter = 'all' | PredictionResult;

interface DashboardPatientsTableProps {
  patients: Patient[];
  onSelect: (p: Patient) => void;
  loading?: boolean;
  error?: string | null;
}

const PAGE_SIZE = 8;

const STAGE_OPTIONS: { value: StageFilter; label: string }[] = [
  { value: 'all', label: 'All Stages' },
  { value: 'No Diabetes', label: 'No Diabetes' },
  { value: 'Pre-Diabetes', label: 'Pre-Diabetes' },
  { value: 'Gestational Diabetes', label: 'Gestational Diabetes' },
  { value: 'Type 1 Diabetes', label: 'Type 1 Diabetes' },
  { value: 'Type 2 Diabetes', label: 'Type 2 Diabetes' },
];

export function DashboardPatientsTable({ patients, onSelect, loading, error }: DashboardPatientsTableProps) {
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('confidence');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState<Patient | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = patients.filter((p) => {
      const matchStage = stageFilter === 'all' || p.prediction === stageFilter;
      if (!matchStage) return false;
      if (!q) return true;
      // Search by Patient ID, Gender, Diabetes Stage, HbA1c.
      return (
        (p.patient_id ?? '').toLowerCase().includes(q) ||
        (p.gender ?? '').toLowerCase().includes(q) ||
        (p.prediction ?? '').toLowerCase().includes(q) ||
        (p.hba1c !== undefined && String(p.hba1c).includes(q))
      );
    });
    list = [...list].sort((a, b) => {
      const av = a[sortKey] ?? '';
      const bv = b[sortKey] ?? '';
      const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [patients, query, stageFilter, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const rows = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
    setPage(0);
  };

  const isEmpty = patients.length === 0;

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-border bg-card/80 shadow-card backdrop-blur-xl">
        {/* Toolbar */}
        {!isEmpty && !error && (
          <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative max-w-xs flex-1">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(0); }}
                placeholder="Search by Patient ID, Gender, Stage, HbA1c…"
                aria-label="Search patients"
                className="h-10 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <FilterSelect label="Stage" value={stageFilter} onChange={(v) => { setStageFilter(v as StageFilter); setPage(0); }} options={STAGE_OPTIONS} />
          </div>
        )}

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} />
        ) : isEmpty ? (
          <EmptyState />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/40 text-xs uppercase tracking-wider text-muted-foreground">
                    <Th label="Patient ID" sortKey="patient_id" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="Age" sortKey="age" activeKey={sortKey} dir={sortDir} onSort={toggleSort} align="end" />
                    <Th label="Gender" sortKey="gender" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="HbA1c" sortKey="hba1c" activeKey={sortKey} dir={sortDir} onSort={toggleSort} align="end" />
                    <Th label="Diabetes Stage" sortKey="prediction" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="AI Confidence" sortKey="confidence" activeKey={sortKey} dir={sortDir} onSort={toggleSort} align="end" />
                    <th className="px-4 py-3 text-start font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <AnimatePresence mode="popLayout">
                    {rows.map((p) => (
                      <motion.tr
                        key={p.patient_id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="transition-colors hover:bg-accent/30"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-[11px] font-bold text-primary-foreground">
                              {p.patient_id}
                            </div>
                            <span className="font-mono text-xs text-foreground">{p.patient_id}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-end tabular-nums text-foreground">{p.age}</td>
                        <td className="px-4 py-3 text-muted-foreground">{p.gender}</td>
                        <td className="px-4 py-3 text-end tabular-nums text-foreground">{p.hba1c?.toFixed(1)}%</td>
                        <td className="px-4 py-3">
                          <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', predictionBadge(p.prediction))}>
                            {(!p.prediction || p.prediction === 'none') ? 'Not Predicted Yet' : p.prediction}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                              <div className={cn('h-full rounded-full', p.confidence >= 80 ? 'bg-healthy' : p.confidence >= 60 ? 'bg-warning' : 'bg-danger')} style={{ width: `${p.confidence}%` }} />
                            </div>
                            <span className="tabular-nums font-medium text-foreground">{p.confidence?.toFixed(2)}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            onClick={() => setDetail(p)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View Details
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
              {rows.length === 0 && (
                <div className="px-4 py-12 text-center text-sm text-muted-foreground">No patients match the current filters.</div>
              )}
            </div>

            {pageCount > 1 && (
              <div className="flex items-center justify-between border-t border-border p-3">
                <span className="text-xs text-muted-foreground">
                  Page {safePage + 1} of {pageCount} · {filtered.length} records
                </span>
                <div className="flex items-center gap-1">
                  <PagerBtn disabled={safePage === 0} onClick={() => setPage(0)}><ChevronsUpDown className="h-3.5 w-3.5 rotate-90" /></PagerBtn>
                  <PagerBtn disabled={safePage === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}><ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" /></PagerBtn>
                  {Array.from({ length: pageCount }).slice(0, 5).map((_, i) => (
                    <button key={i} onClick={() => setPage(i)}
                      className={cn('h-8 min-w-8 rounded-lg px-2 text-xs font-semibold transition-colors',
                        i === safePage ? 'bg-brand-gradient text-primary-foreground shadow-soft' : 'text-muted-foreground hover:bg-accent')}>
                      {i + 1}
                    </button>
                  ))}
                  <PagerBtn disabled={safePage >= pageCount - 1} onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}><ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" /></PagerBtn>
                  <PagerBtn disabled={safePage >= pageCount - 1} onClick={() => setPage(pageCount - 1)}><ChevronsUpDown className="h-3.5 w-3.5 -rotate-90" /></PagerBtn>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <PatientDetailModal patient={detail} onClose={() => setDetail(null)} onFullDetails={onSelect} />
    </>
  );
}

/* ---------- States ---------- */

function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="mt-4 text-sm font-medium text-foreground">Loading patient records…</p>
      <p className="mt-1 text-xs text-muted-foreground">Fetching the latest predictions from the backend.</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-danger/10 text-danger shadow-soft">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h3 className="mt-5 font-display text-lg font-bold text-foreground">Couldn't load patients</h3>
      <p className="mt-2 max-w-sm break-words text-sm leading-relaxed text-muted-foreground">{message}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="relative grid h-20 w-20 place-items-center rounded-3xl bg-primary/10 text-primary shadow-soft">
        <Activity className="h-9 w-9" />
        <span className="absolute inset-0 rounded-3xl bg-primary/5 animate-breathe" />
      </div>
      <h3 className="mt-6 font-display text-lg font-bold text-foreground">No patient predictions available.</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Submit a patient prediction to populate the dashboard. Each prediction
        creates a new patient record with the ML-classified diabetes stage and
        AI confidence score.
      </p>
      <a
        href="/patient"
        className="ripple mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float"
      >
        <ClipboardList className="h-4 w-4" />
        Run a Prediction
      </a>
    </div>
  );
}

/* ---------- Details modal ---------- */

function PatientDetailModal({ patient, onClose, onFullDetails }: {
  patient: Patient | null;
  onClose: () => void;
  onFullDetails: (p: Patient) => void;
}) {
  return (
    <AnimatePresence>
      {patient && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm print:hidden"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card shadow-card"
          >
            <div className="flex items-center justify-between border-b border-border bg-brand-gradient px-6 py-4 text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur-xl">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold">Prediction Details</h3>
                  <p className="font-mono text-xs text-white/80">{patient.patient_id}</p>
                </div>
              </div>
              <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 transition-colors hover:bg-white/20" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Detail icon={User} label="Age" value={patient.age ? `${patient.age} yrs` : undefined} />
                <Detail icon={User} label="Gender" value={patient.gender} />
                <Detail icon={Gauge} label="BMI" value={patient.bmi?.toFixed(1)} unit="kg/m²" />
                <Detail icon={Droplet} label="HbA1c" value={patient.hba1c?.toFixed(1)} unit="%" />
                
                {/* تم تعديل قراءة السكر الصائم */}
                <Detail 
                  icon={Activity} 
                  label="Fasting Glucose" 
                  value={
                    patient.glucoseFasting ?? 
                    (patient as any).fasting_blood_glucose ?? 
                    (patient as any).fastingGlucose ?? 
                    (patient as any).glucose ??
                    (patient as any).fasting_glucose
                  } 
                  unit="mg/dL" 
                />
                
                {/* تم تعديل قراءة ضغط الدم الانقباضي */}
                <Detail 
                  icon={HeartPulse} 
                  label="Systolic BP" 
                  value={
                    patient.systolicBp ?? 
                    (patient as any).systolic_blood_pressure ?? 
                    (patient as any).systolicBP ?? 
                    (patient as any).systolic ??
                    (patient as any).systolic_bp
                  } 
                  unit="mmHg" 
                />
              </div>

              <div className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
                <p className="text-xs font-medium text-muted-foreground">Predicted Diabetes Stage</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className={cn('inline-flex rounded-full px-3 py-1 text-sm font-semibold', predictionBadge(patient.prediction))}>
                    {(!patient.prediction || patient.prediction === 'none') ? 'Not Predicted Yet' : patient.prediction}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-muted-foreground">AI Confidence</p>
                <p className="font-display text-xl font-bold text-foreground">
                  {patient.confidence !== undefined && patient.confidence !== null ? `${patient.confidence.toFixed(2)}%` : '—'}
                </p>
                <p className="mt-2 text-xs font-medium text-muted-foreground">Prediction Date &amp; Time</p>
                
                {/* علاج مشكلة Invalid Date */}
                <p className="text-sm text-foreground">
                  {patient.created_at && !isNaN(new Date(patient.created_at).getTime()) 
                    ? new Date(patient.created_at).toLocaleString() 
                    : new Date().toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => { onFullDetails(patient); onClose(); }}
                className="ripple mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                <Eye className="h-4 w-4" />
                Open Full Clinical Report
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Detail({ icon: Icon, label, value, unit }: { icon: React.ElementType; label: string; value?: string | number; unit?: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-[11px] font-medium">{label}</span>
      </div>
      <p className="mt-1 font-display text-sm font-bold text-foreground">
        {value ?? '—'} {value && unit && <span className="text-xs font-medium text-muted-foreground">{unit}</span>}
      </p>
    </div>
  );
}

/* ---------- Small UI helpers ---------- */

function Th({ label, sortKey, activeKey, dir, onSort, align = 'start' }: {
  label: string; sortKey: SortKey; activeKey: SortKey; dir: 'asc' | 'desc'; onSort: (k: SortKey) => void; align?: 'start' | 'end';
}) {
  const active = sortKey === activeKey;
  return (
    <th className={cn('px-4 py-3 font-semibold', align === 'end' ? 'text-end' : 'text-start')}>
      <button onClick={() => onSort(sortKey)} className={cn('inline-flex items-center gap-1 transition-colors', align === 'end' && 'flex-row-reverse', active && 'text-primary')}>
        {label}
        {active ? (dir === 'asc' ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />) : <ChevronDown className="h-3.5 w-3.5 opacity-40" />}
      </button>
    </th>
  );
}

function FilterSelect({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}
        className="h-10 cursor-pointer appearance-none rounded-lg border border-border bg-background ps-3 pe-8 text-sm font-medium text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function PagerBtn({ children, disabled, onClick }: { children: React.ReactNode; disabled?: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-accent disabled:opacity-40">
      {children}
    </button>
  );
}