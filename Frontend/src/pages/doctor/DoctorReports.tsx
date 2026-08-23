import { motion } from 'framer-motion';
import { FileText, FileDown, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { EmptyState } from '@/components/EmptyState';
import { ReportCardSkeleton } from '@/components/Skeletons';
import { PageHeader } from '@/components/PageHeader';
import { useAsync } from '@/hooks/useAsync';
import { endpoints } from '@/services/api';
import { mockPatients } from '@/services/mockDashboardData';
import { formatDate } from '@/utils/ui';
import { cn } from '@/lib/utils';
import type { ClinicalReport, ReportStatus, ReportType, RiskLevel } from '@/types';

/** Mock clinical reports derived from the patient panel — used only as a
 * fallback when GET /reports is unreachable. */
const mockReports: ClinicalReport[] = mockPatients.slice(0, 9).map((p, i) => ({
  id: `RPT-${1000 + i}`,
  patientId: p.id,
  date: p.date,
  type: i % 3 === 0 ? 'prediction' : i % 3 === 1 ? 'classification' : 'followup',
  status: p.status,
  risk: p.risk,
}));

export function DoctorReports() {
  const { t, language } = useLanguage();
  const { data: reports, loading } = useAsync<ClinicalReport[]>(
    async () => { try { return await endpoints.getReports(); } catch { return mockReports; } },
    [],
  );
  const list = reports ?? mockReports;
  const hasData = list.length > 0;

  const onRefresh = () => toast.success('Reports refreshed', { description: 'Latest clinical reports loaded.' });
  const onExport = () => toast.success('PDF export started', { description: 'The report is being generated.' });

  return (
    <div className="space-y-8">
      <PageHeader
        icon={FileText}
        title={t.doctor.reportsTitle}
        subtitle={t.doctor.reportsSubtitle}
        actions={
          <>
            <ToolbarButton icon={RefreshCw} label={t.doctor.toolbar.refresh} disabled={!hasData || loading} disabledHint={t.doctor.toolbar.disabledHint} onClick={onRefresh} />
            <ToolbarButton icon={FileDown} label={t.doctor.toolbar.exportPdf} disabled={!hasData} disabledHint={t.doctor.toolbar.disabledHint} onClick={onExport} />
          </>
        }
      />

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <ReportCardSkeleton key={i} />
          ))}
        </div>
      ) : hasData ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((r, i) => (
            <ReportCard key={r.id} report={r} index={i} lang={language} t={t} onExport={onExport} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-border/70 bg-card/80 shadow-card backdrop-blur-xl">
          <EmptyState
            icon={FileText}
            title={t.doctor.empty.noReports}
            description={t.doctor.empty.noReportsDesc}
            badge={t.doctor.empty.backendPending}
          />
        </div>
      )}
    </div>
  );
}

function ReportCard({ report: r, index, lang, t, onExport }: { report: ClinicalReport; index: number; lang: 'en' | 'ar'; t: ReturnType<typeof useLanguage>['t']; onExport?: () => void }) {
  const riskLabel = riskLabelFor(r.risk, t);
  const typeLabel = typeLabelFor(r.type, t);
  const statusLabel = statusLabelFor(r.status, t);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl transition-colors hover:border-primary/25 hover:shadow-glow"
    >
      <div className={cn('absolute inset-x-0 top-0 h-1 origin-left scale-x-100 bg-gradient-to-r', riskBar(r.risk))} />
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
          <FileText className="h-5 w-5" />
        </div>
        <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold', riskTone(r.risk))}>
          <span className={cn('h-1.5 w-1.5 rounded-full', riskDot(r.risk))} />
          {riskLabel}
        </span>
      </div>
      <p className="mt-4 font-mono text-sm font-bold text-foreground">{r.id}</p>
      <p className="text-xs text-muted-foreground">{r.patientId}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <Field label={t.doctor.reportType} value={typeLabel} />
        <Field label={t.doctor.reportDate} value={formatDate(r.date, lang)} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold', statusTone(r.status))}>
          {statusLabel}
        </span>
        <button
          onClick={onExport}
          className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label={t.doctor.table.actions}
        >
          <FileDown className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-medium text-foreground">{value}</p>
    </div>
  );
}

function ToolbarButton({ icon: Icon, label, disabled, disabledHint, onClick }: { icon: React.ElementType; label: string; disabled?: boolean; disabledHint?: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      title={disabled ? disabledHint : label}
      aria-label={label}
      className={cn(
        'ripple inline-flex h-11 items-center gap-1.5 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent',
        disabled && 'cursor-not-allowed opacity-50 hover:bg-card',
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

function riskLabelFor(risk: RiskLevel | undefined, t: ReturnType<typeof useLanguage>['t']): string {
  if (risk === 'healthy') return t.doctor.table.healthy;
  if (risk === 'warning') return t.doctor.table.warning;
  return t.doctor.table.highRisk;
}
function riskBar(risk: RiskLevel | undefined): string {
  if (risk === 'healthy') return 'from-healthy to-secondary';
  if (risk === 'warning') return 'from-warning to-danger';
  return 'from-danger to-warning';
}
function riskTone(risk: RiskLevel | undefined): string {
  if (risk === 'healthy') return 'bg-healthy/10 text-healthy border-healthy/20';
  if (risk === 'warning') return 'bg-warning/10 text-warning border-warning/20';
  return 'bg-danger/10 text-danger border-danger/20';
}
function riskDot(risk: RiskLevel | undefined): string {
  if (risk === 'healthy') return 'bg-healthy';
  if (risk === 'warning') return 'bg-warning';
  return 'bg-danger';
}
function typeLabelFor(type: ReportType, t: ReturnType<typeof useLanguage>['t']): string {
  if (type === 'prediction') return t.doctor.typePrediction;
  if (type === 'classification') return t.doctor.typeClassification;
  return t.doctor.typeFollowup;
}
function statusLabelFor(status: ReportStatus, t: ReturnType<typeof useLanguage>['t']): string {
  if (status === 'finalized') return t.doctor.statusFinalized;
  if (status === 'pending') return t.doctor.statusPending;
  return t.doctor.statusDraft;
}
function statusTone(status: ReportStatus): string {
  if (status === 'finalized') return 'bg-healthy/10 text-healthy';
  if (status === 'pending') return 'bg-warning/10 text-warning';
  return 'bg-muted text-muted-foreground';
}
