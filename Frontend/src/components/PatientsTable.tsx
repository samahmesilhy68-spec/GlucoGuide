import { useMemo, useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, RefreshCw, FileDown, UserX, MoreHorizontal, Eye, FileCheck, FileEdit, Clock, X, Printer } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { EmptyState } from '@/components/EmptyState';
import { TableSkeleton } from '@/components/Skeletons';
import { toast } from 'sonner';
import { formatDate } from '@/utils/ui';
import { cn } from '@/lib/utils';
import { predictionBadge } from '@/utils/ui';
import type { Patient, PredictionResult, ReportStatus } from '@/types';

type SortKey = 'id' | 'prediction' | 'confidence' | 'date' | 'status';

interface PatientsTableProps {
  patients?: Patient[];
  loading?: boolean;
  compact?: boolean;
  toolbar?: boolean;
  onRefresh?: () => void;
}

export function PatientsTable({
  patients = [],
  loading = false,
  compact = false,
  toolbar = true,
  onRefresh,
}: PatientsTableProps) {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [predFilter, setPredFilter] = useState<'all' | PredictionResult>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ReportStatus>('all');
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [localPatients, setLocalPatients] = useState<Patient[]>(patients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  useEffect(() => {
    setLocalPatients(patients);
  }, [patients]);

  const dataAvailable = localPatients.length > 0;

  const handleStatusChange = (patientId: string, newStatus: ReportStatus) => {
    setLocalPatients((prev) =>
      prev.map((p) => (p.id === patientId ? { ...p, status: newStatus } : p))
    );
    toast.success(`Patient ${patientId} status updated to ${newStatus}`);
  };

  const filtered = useMemo(() => {
    let list = localPatients.filter((p) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        (p.id && String(p.id).toLowerCase().includes(q)) ||
        (p.name && p.name.toLowerCase().includes(q));

      const rawPred = String(p.prediction || p.type || '').trim().toLowerCase();
      const targetPred = predFilter.trim().toLowerCase();
      const matchesPred =
        predFilter === 'all' ||
        rawPred === targetPred ||
        rawPred.includes(targetPred) ||
        targetPred.includes(rawPred);

      const rawStatus = String(p.status || 'finalized').trim().toLowerCase();
      const targetStatus = statusFilter.trim().toLowerCase();
      
      let matchesStatus = statusFilter === 'all';
      if (!matchesStatus) {
        if (targetStatus === 'pending') {
          matchesStatus = rawStatus.includes('pending') || rawStatus.includes('review');
        } else {
          matchesStatus = rawStatus === targetStatus;
        }
      }

      return matchesQuery && matchesPred && matchesStatus;
    });

    list = [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''));
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return list;
  }, [localPatients, query, predFilter, statusFilter, sortKey, sortDir]);

  const rows = compact ? filtered.slice(0, 6) : filtered;

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-soft">
      {toolbar && (
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-xs flex-1">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.doctor.toolbar.search}
              disabled={!dataAvailable}
              aria-label={t.doctor.toolbar.search}
              className="h-10 w-full rounded-lg border border-border bg-background ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FilterSelect
              label={t.doctor.table.allPredictions}
              value={predFilter}
              onChange={(v) => setPredFilter(v as 'all' | PredictionResult)}
              disabled={!dataAvailable}
              options={[
                { value: 'all', label: t.doctor.table.allPredictions },
                { value: 'No Diabetes', label: t.doctor.table.noDiabetes },
                { value: 'Pre-Diabetes', label: t.doctor.table.preDiabetes },
                { value: 'Gestational Diabetes', label: t.doctor.table.gestational },
                { value: 'Type 1 Diabetes', label: t.doctor.table.type1 },
                { value: 'Type 2 Diabetes', label: t.doctor.table.type2 },
              ]}
            />
            <FilterSelect
              label={t.doctor.table.allStatuses}
              value={statusFilter}
              onChange={(v) => setStatusFilter(v as 'all' | ReportStatus)}
              disabled={!dataAvailable}
              options={[
                { value: 'all', label: t.doctor.table.allStatuses },
                { value: 'finalized', label: t.doctor.table.finalized },
                { value: 'pending', label: t.doctor.table.statusPending },
                { value: 'draft', label: t.doctor.table.draft },
              ]}
            />
            <ToolbarButton
              icon={RefreshCw}
              label={t.doctor.toolbar.refresh}
              disabled={!dataAvailable || loading}
              disabledHint={t.doctor.toolbar.disabledHint}
              onClick={onRefresh}
            />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border bg-accent/40 text-xs uppercase tracking-wider text-muted-foreground">
              <Th onClick={() => toggleSort('id')} active={sortKey === 'id'} dir={sortDir}>{t.doctor.table.patientId}</Th>
              <Th onClick={() => toggleSort('prediction')} active={sortKey === 'prediction'} dir={sortDir}>{t.doctor.table.prediction}</Th>
              <Th onClick={() => toggleSort('confidence')} active={sortKey === 'confidence'} dir={sortDir}>{t.doctor.table.confidence}</Th>
              <Th onClick={() => toggleSort('date')} active={sortKey === 'date'} dir={sortDir}>{t.doctor.table.date}</Th>
              <Th onClick={() => toggleSort('status')} active={sortKey === 'status'} dir={sortDir}>{t.doctor.table.status}</Th>
              <th className="px-4 py-3 text-end font-semibold">{t.doctor.table.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-0">
                  <TableSkeleton rows={compact ? 4 : 6} />
                </td>
              </tr>
            ) : dataAvailable ? (
              rows.length > 0 ? (
                rows.map((p) => (
                  <PatientRow
                    key={p.id}
                    patient={p}
                    lang={language}
                    t={t}
                    onStatusChange={handleStatusChange}
                    onSelectPatient={(patient) => setSelectedPatient(patient)}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    {t.doctor.table.noResults}
                  </td>
                </tr>
              )
            ) : (
              <tr>
                <td colSpan={6} className="p-0">
                  <EmptyState
                    icon={UserX}
                    title={t.doctor.table.noData}
                    description={t.doctor.empty.noPatientsDesc}
                    badge={t.doctor.empty.backendPending}
                  />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Report Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">Patient Report</h3>
                <p className="text-xs text-muted-foreground">Patient ID: {selectedPatient.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-6 space-y-4 text-sm">
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">Prediction Result:</span>
                <span className="font-semibold text-primary">{selectedPatient.prediction || selectedPatient.type || 'N/A'}</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">Confidence Score:</span>
                <span className="font-semibold text-foreground">{selectedPatient.confidence}%</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-semibold text-foreground">{formatDate(selectedPatient.date, language)}</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-2">
                <span className="text-muted-foreground">Status:</span>
                <span className="font-semibold capitalize text-foreground">{selectedPatient.status || 'Finalized'}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={() => setSelectedPatient(null)}
                className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PatientRow({
  patient: p,
  lang,
  t,
  onStatusChange,
  onSelectPatient,
}: {
  patient: Patient;
  lang: 'en' | 'ar';
  t: ReturnType<typeof useLanguage>['t'];
  onStatusChange: (id: string, status: ReportStatus) => void;
  onSelectPatient: (p: Patient) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const rawPred = String(p.prediction || p.type || '').trim();

  const getPredLabel = (val: string): string => {
    const norm = val.toLowerCase();
    if (!norm || norm === 'none' || norm === 'null' || norm === 'undefined') {
      return t.doctor.table.notPredicted;
    }
    if (norm.includes('no') || norm.includes('normal')) return t.doctor.table.noDiabetes;
    if (norm.includes('pre')) return t.doctor.table.preDiabetes;
    if (norm.includes('gestat')) return t.doctor.table.gestational;
    if (norm.includes('type 1') || norm.includes('type1')) return t.doctor.table.type1;
    if (norm.includes('type 2') || norm.includes('type2')) return t.doctor.table.type2;
    return val;
  };

  const predTone = predictionBadge(rawPred as PredictionResult);
  const predLabel = getPredLabel(rawPred);

  const currentStatus = (p.status || 'finalized').toLowerCase();
  const statusLabel =
    currentStatus === 'finalized'
      ? t.doctor.table.finalized
      : currentStatus.includes('pending')
      ? t.doctor.table.statusPending
      : t.doctor.table.draft;

  const rawConfidence = typeof p.confidence === 'number' ? p.confidence : parseFloat(p.confidence || '0');
  const formattedConfidence = isNaN(rawConfidence) ? 0 : Math.round(rawConfidence * 100) / 100;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <tr className="transition-colors hover:bg-accent/30">
      <td className="px-4 py-3 font-mono text-xs font-medium text-foreground">{p.id}</td>
      <td className="px-4 py-3">
        <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', predTone)}>
          {predLabel}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="w-12 font-medium text-foreground">{formattedConfidence}%</span>
          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                'h-full rounded-full',
                formattedConfidence >= 80 ? 'bg-healthy' : formattedConfidence >= 60 ? 'bg-warning' : 'bg-danger',
              )}
              style={{ width: `${Math.min(100, Math.max(0, formattedConfidence))}%` }}
            />
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-muted-foreground">{formatDate(p.date, lang)}</td>
      <td className="px-4 py-3">
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
            currentStatus === 'finalized'
              ? 'bg-healthy/10 text-healthy'
              : currentStatus.includes('pending')
              ? 'bg-warning/10 text-warning'
              : 'bg-muted text-muted-foreground',
          )}
        >
          {statusLabel}
        </span>
      </td>
      <td className="relative px-4 py-3 text-end">
        <div ref={menuRef} className="inline-block text-start">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label={t.doctor.table.actions}
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>

          {menuOpen && (
            <div className="absolute end-4 top-10 z-50 w-48 rounded-xl border border-border bg-card p-1.5 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectPatient(p);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground hover:bg-accent"
              >
                <Eye className="h-3.5 w-3.5 text-primary" />
                View Report
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectPatient(p);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-foreground hover:bg-accent"
              >
                <FileDown className="h-3.5 w-3.5 text-primary" />
                Export PDF
              </button>

              <div className="my-1 border-t border-border" />

              <div className="px-3 py-1 text-[10px] font-semibold text-muted-foreground uppercase">
                Change Status
              </div>

              <button
                type="button"
                onClick={() => {
                  onStatusChange(p.id, 'finalized');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-healthy hover:bg-healthy/10"
              >
                <FileCheck className="h-3.5 w-3.5" />
                Set Finalized
              </button>

              <button
                type="button"
                onClick={() => {
                  onStatusChange(p.id, 'pending');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-warning hover:bg-warning/10"
              >
                <Clock className="h-3.5 w-3.5" />
                Set Pending
              </button>

              <button
                type="button"
                onClick={() => {
                  onStatusChange(p.id, 'draft');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent"
              >
                <FileEdit className="h-3.5 w-3.5" />
                Set Draft
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

function Th({
  children,
  onClick,
  active,
  dir,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active: boolean;
  dir: 'asc' | 'desc';
}) {
  return (
    <th className="px-4 py-3 text-start font-semibold">
      <button type="button" onClick={onClick} className={cn('inline-flex items-center gap-1 transition-colors', active && 'text-primary')}>
        {children}
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', active && dir === 'asc' && 'rotate-180', !active && 'opacity-40')} />
      </button>
    </th>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        aria-label={label}
        className={cn(
          'h-10 cursor-pointer appearance-none rounded-lg border border-border bg-background ps-3 pe-8 text-sm font-medium text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function ToolbarButton({
  icon: Icon,
  label,
  disabled,
  disabledHint,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  disabled?: boolean;
  disabledHint?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={disabled ? disabledHint : label}
      aria-label={label}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-all hover:bg-accent',
        disabled && 'cursor-not-allowed opacity-50 hover:bg-background',
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}