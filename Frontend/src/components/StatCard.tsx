import { motion } from 'framer-motion';
import { type LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { easeOut } from '@/components/motion';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone: 'primary' | 'secondary' | 'healthy' | 'warning' | 'danger';
  hint?: string;
  index?: number;
  placeholder?: boolean;
  trend?: { value: string; up: boolean };
}

const tones = {
  primary: { bg: 'bg-primary/10', text: 'text-primary', ring: 'ring-primary/20', glow: 'bg-primary/20' },
  secondary: { bg: 'bg-secondary/10', text: 'text-secondary', ring: 'ring-secondary/20', glow: 'bg-secondary/20' },
  healthy: { bg: 'bg-healthy/10', text: 'text-healthy', ring: 'ring-healthy/20', glow: 'bg-healthy/20' },
  warning: { bg: 'bg-warning/10', text: 'text-warning', ring: 'ring-warning/20', glow: 'bg-warning/20' },
  danger: { bg: 'bg-danger/10', text: 'text-danger', ring: 'ring-danger/20', glow: 'bg-danger/20' },
};

export function StatCard({ label, value, icon: Icon, tone, hint, index = 0, placeholder, trend }: StatCardProps) {
  const t = tones[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut, delay: index * 0.07 }}
      className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glow hover:border-primary/20"
    >
      <div className={cn('absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100', t.glow)} />

      <div className="relative flex items-start justify-between">
        <div className={cn('grid h-12 w-12 place-items-center rounded-2xl ring-1 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3', t.bg, t.text, t.ring)}>
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold', trend.up ? 'bg-healthy/10 text-healthy' : 'bg-danger/10 text-danger')}>
            {trend.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {trend.value}
          </span>
        )}
        {placeholder && !trend && (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
            —
          </span>
        )}
      </div>

      <p className={cn('mt-5 text-3xl font-extrabold tracking-tight transition-colors', placeholder ? 'text-muted-foreground/50' : 'text-foreground')}>
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-muted-foreground">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground/80">{hint}</p>}

      <div className={cn('absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100', `from-${tone}`)} style={{ backgroundImage: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))' }} />
    </motion.div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="rounded-3xl border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <Skeleton className="h-12 w-12 rounded-2xl" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>
      <Skeleton className="mt-5 h-8 w-24" />
      <Skeleton className="mt-2 h-4 w-32" />
    </div>
  );
}
