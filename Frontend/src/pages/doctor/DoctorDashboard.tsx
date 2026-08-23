import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users, HeartPulse, ShieldCheck, AlertTriangle, ArrowRight, FileDown,
  Activity, Droplet, Gauge, Search,
} from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { GlassCard } from '@/components/GlassCard';
import { DashboardPatientsTable } from '@/components/DashboardPatientsTable';
import { PatientDrawer } from '@/components/PatientDrawer';
import {
  PredictionDistributionChart, AgeDistributionChart,
  Hba1cDistributionChart, MonthlyReportsChart,
} from '@/components/DashboardCharts';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePatients, useAnalytics } from '@/hooks/useApi';
import { easeOut } from '@/components/motion';
import type { Patient } from '@/types';

export function DoctorDashboard() {
  const { t, language } = useLanguage();
  const { data: patients, loading, error } = usePatients();
  const { data: analytics } = useAnalytics();
  const [selected, setSelected] = useState<Patient | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const patientList = patients ?? [];
  console.log("PATIENTS =", patientList);
  const summary = useMemo(() => ({
    total: patientList.length,
    healthy: patientList.filter((p) => p.type === 'No Diabetes').length,
    preDiabetes: patientList.filter((p) => p.type === 'Pre-Diabetes').length,
    type1: patientList.filter((p) => p.type === 'Type 1 Diabetes').length,
    gestational: patientList.filter((p) => p.type === 'Gestational Diabetes').length,
    type2: patientList.filter((p) => p.type === 'Type 2 Diabetes').length,
    highRisk: patientList.filter((p) => p.risk === 'danger').length,
  }), [patientList]);

  const openDrawer = (p: Patient) => {
    setSelected(p);
    setDrawerOpen(true);
  };
  const dashboardStats = {
  total: analytics?.totalPatients ?? patientList.length,
  healthy: analytics?.negativeCases ?? 0,
  preDiabetes: analytics?.predictionBreakdown?.find(
    (x) => x.name === 'Pre-Diabetes'
  )?.value ?? 0,
  type2: analytics?.predictionBreakdown?.find(
    (x) => x.name === 'Type 2 Diabetes'
  )?.value ?? 0,
  highRisk: analytics?.highRisk ?? 0,
};
  const cards = [
    { label: 'Total Patients', value: dashboardStats.total, icon: Users, tone: 'primary' as const, trend: { value: '+12%', up: true } },
    { label: 'Healthy Patients', value: dashboardStats.healthy, icon: ShieldCheck, tone: 'healthy' as const, trend: { value: '+8%', up: true } },
    { label: 'Pre-Diabetes', value: dashboardStats.preDiabetes, icon: Gauge, tone: 'warning' as const, trend: { value: '+5%', up: true } },
    { label: 'Type 2 Diabetes', value: dashboardStats.type2, icon: HeartPulse, tone: 'danger' as const, trend: { value: '+3%', up: true } },
  ];

  const highRiskPatients = useMemo(() => patientList.filter((p) => p.risk === 'danger').slice(0, 4), [patientList]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {t.doctor.welcome}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Clinical overview of your patient panel · live ML predictions</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => window.print()}
            className="ripple inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent"
          >
            <FileDown className="h-4 w-4" />
            {t.doctor.toolbar.exportPdf}
          </button>
          <Link
            to="/doctor/patients"
            className="ripple group inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105"
          >
            {t.common.viewAll}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((c, i) => (
          <StatCard key={c.label} index={i} label={c.label} value={c.value} icon={c.icon} tone={c.tone} trend={c.trend} />
        ))}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
        >
          <StatCard index={4} label="High Risk" value={dashboardStats.highRisk} icon={AlertTriangle} tone="danger" hint="Needs immediate attention" placeholder={loading} />
        </motion.div>
      </div>

      {/* Charts row 1 */}
      <div className="grid gap-5 lg:grid-cols-2">
        <PredictionDistributionChart delay={0.05} />
        <AgeDistributionChart delay={0.1} />
      </div>

      {/* Charts row 2 */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MonthlyReportsChart delay={0.05} />
        </div>
        <Hba1cDistributionChart delay={0.1} />
      </div>

      {/* High risk + recent table */}
      <div className="grid gap-5 xl:grid-cols-3">
        {/* High risk patients */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard className="h-full">
            <div className="border-b border-border p-5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
                </span>
                <h3 className="font-display text-base font-bold text-foreground">High Risk Patients</h3>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">Require immediate review</p>
            </div>
            <div className="space-y-1 p-3">
              {highRiskPatients.map((p) => (
                <button
                  key={p.id}
                  onClick={() => openDrawer(p)}
                  className="group flex w-full items-center gap-3 rounded-xl p-2.5 text-start transition-colors hover:bg-accent"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-danger/10 font-bold text-danger">
                    {(p.name ?? p.id).slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">HbA1c {p.hba1c} · {p.type}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                </button>
              ))}
            </div>
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-3 rounded-xl bg-danger/5 px-3 py-2.5">
                <AlertTriangle className="h-4 w-4 text-danger" />
                <span className="text-xs font-medium text-danger">{dashboardStats.highRisk} patients flagged high risk</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent patients table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="xl:col-span-2"
        >
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">{t.doctor.recentPatients}</h3>
              <p className="text-xs text-muted-foreground">Search, filter, and review recent assessments</p>
            </div>
          </div>
          <DashboardPatientsTable patients={patientList} onSelect={openDrawer} loading={loading} error={error} />
        </motion.div>
      </div>

      {/* Quick insights strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid gap-4 sm:grid-cols-3"
      >
        <InsightTile icon={Activity} label="Avg Fasting Glucose" value="112 mg/dL" tone="text-secondary" />
        <InsightTile icon={Droplet} label="Avg HbA1c" value="6.8%" tone="text-warning" />
        <InsightTile icon={Gauge} label="Avg BMI" value="28.4" tone="text-primary" />
      </motion.div>

      {/* Search hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-xs text-muted-foreground"
      >
        <Search className="h-4 w-4" />
        Tip: click any patient row to open the full clinical details drawer.
      </motion.div>

      <PatientDrawer patient={selected} open={drawerOpen} onOpenChange={setDrawerOpen} lang={language} />
    </div>
  );
}

function InsightTile({ icon: Icon, label, value, tone }: { icon: React.ElementType; label: string; value: string; tone: string }) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-center gap-3">
        <div className={`grid h-11 w-11 place-items-center rounded-2xl bg-muted/40 ${tone}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="font-display text-xl font-bold text-foreground">{value}</p>
        </div>
      </div>
    </GlassCard>
  );
}
