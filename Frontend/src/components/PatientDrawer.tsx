import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, Droplet, HeartPulse, Gauge, Calendar, User, FileDown } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ConfidenceGauge } from '@/components/DashboardCharts';
import { RiskBadge } from '@/components/RiskBadge';
import { formatDate } from '@/utils/ui';
import { cn } from '@/lib/utils';
import type { Patient } from '@/types';

interface PatientDrawerProps {
  patient: Patient | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: 'en' | 'ar';
}

const statusTone = (s?: string) =>
  s === 'finalized' ? 'bg-healthy/10 text-healthy' : s === 'pending' ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground';

const typeTone = (t?: string) =>
  t === 'Type 2 Diabetes' ? 'bg-danger/10 text-danger'
  : t === 'Type 1 Diabetes' ? 'bg-primary/10 text-primary'
  : t === 'Gestational Diabetes' ? 'bg-orange/10 text-orange'
  : t === 'Pre-Diabetes' ? 'bg-warning/10 text-warning'
  : t === 'No Diabetes' ? 'bg-healthy/10 text-healthy'
  : 'bg-muted text-muted-foreground';

export function PatientDrawer({ patient, open, onOpenChange, lang }: PatientDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto border-border bg-card p-0 sm:max-w-md">
        <AnimatePresence>
          {patient && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full flex-col">
              <SheetHeader className="border-b border-border bg-brand-gradient px-6 pt-6 pb-7 text-primary-foreground">
                <div className="bg-medical-grid absolute inset-0 opacity-20" />
                <div className="relative flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur-xl">
                      <User className="h-6 w-6" />
                    </div>
                    <div>
                      <SheetTitle className="font-display text-lg font-bold text-primary-foreground">{patient.name ?? patient.id}</SheetTitle>
                      <SheetDescription className="text-xs text-white/80">{patient.id} · {patient.gender}, {patient.age} yrs</SheetDescription>
                    </div>
                  </div>
                  <SheetDescription className="sr-only">Patient details</SheetDescription>
                </div>
              </SheetHeader>

              <div className="flex-1 space-y-5 overflow-y-auto p-6">
                {/* Status row */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', typeTone(patient.type))}>{patient.type}</span>
                  <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold', statusTone(patient.status))}>{patient.status}</span>
                  {patient.risk && <RiskBadge risk={patient.risk} label={patient.risk === 'danger' ? 'High Risk' : patient.risk === 'warning' ? 'Moderate' : 'Low Risk'} />}
                </div>

                {/* Confidence gauge */}
                <div className="flex items-center gap-4 rounded-2xl border border-border bg-muted/30 p-4">
                  <ConfidenceGauge value={patient.confidence} />
                  <div>
                    <p className="text-xs text-muted-foreground">Model Confidence</p>
                    <p className="font-display text-2xl font-extrabold text-foreground">{patient.confidence}%</p>
                    <p className="mt-1 text-xs text-muted-foreground">XGBoost prediction certainty</p>
                  </div>
                </div>

                {/* Clinical vitals */}
                <div>
                  <h4 className="mb-3 font-display text-sm font-bold text-foreground">Clinical Vitals</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <Vital icon={Gauge} label="BMI" value={patient.bmi?.toFixed(1)} unit="kg/m²" />
                    <Vital icon={Droplet} label="HbA1c" value={patient.hba1c?.toFixed(1)} unit="%" />
                    <Vital icon={Activity} label="Fasting Glucose" value={patient.glucoseFasting} unit="mg/dL" />
                    <Vital icon={HeartPulse} label="Systolic BP" value={patient.systolicBp} unit="mmHg" />
                  </div>
                </div>

                {/* Dates */}
                <div className="space-y-2 rounded-2xl border border-border bg-background/50 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> Last visit</span>
                    <span className="font-medium text-foreground">{formatDate(patient.lastVisit ?? patient.date, lang)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> Assessed</span>
                    <span className="font-medium text-foreground">{formatDate(patient.date, lang)}</span>
                  </div>
                </div>
              </div>

              {/* Footer actions */}
              <div className="flex items-center gap-3 border-t border-border p-4">
                <button
                  onClick={() => onOpenChange(false)}
                  className="ripple inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-card text-sm font-semibold text-foreground transition-all hover:bg-accent"
                >
                  <X className="h-4 w-4" /> Close
                </button>
                <button
                  onClick={() => window.print()}
                  className="ripple inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-gradient text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float"
                >
                  <FileDown className="h-4 w-4" /> Export PDF
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </SheetContent>
    </Sheet>
  );
}

function Vital({ icon: Icon, label, value, unit }: { icon: React.ElementType; label: string; value?: string | number; unit: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/50 p-3.5">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        <span className="text-[11px] font-medium">{label}</span>
      </div>
      <p className="mt-1.5 font-display text-lg font-bold text-foreground">{value ?? '—'} <span className="text-xs font-medium text-muted-foreground">{unit}</span></p>
    </div>
  );
}
