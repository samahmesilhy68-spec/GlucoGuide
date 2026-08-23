import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface PlaceholderChartProps {
  title: string;
  icon?: React.ElementType;
  className?: string;
}

/** Placeholder card shown in place of each analytics chart until data exists. */
export function PlaceholderChart({ title, icon: Icon = BarChart3, className }: PlaceholderChartProps) {
  const { t } = useLanguage();

  return (
    <div className={cn('rounded-2xl border border-border bg-card p-5 shadow-soft', className)}>
      <div className="mb-4 flex items-center gap-2">
        <Icon className="h-5 w-5 text-secondary" />
        <h3 className="font-display text-base font-bold text-foreground">{title}</h3>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-accent/20 text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-full bg-secondary/5 blur-2xl" />
          <div className="grid h-16 w-16 place-items-center rounded-2xl border border-border bg-card">
            <Icon className="h-7 w-7 text-muted-foreground" strokeWidth={1.5} />
          </div>
        </div>
        <p className="mt-4 font-display text-sm font-bold text-foreground">{t.doctor.empty.noAnalytics}</p>
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted-foreground">
          {t.doctor.empty.noAnalyticsDesc}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />
          {t.doctor.empty.backendPending}
        </span>
      </motion.div>
    </div>
  );
}
