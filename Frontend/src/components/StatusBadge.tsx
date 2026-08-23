import { cn } from '@/lib/utils';

type Tone = 'healthy' | 'warning' | 'danger' | 'muted' | 'primary' | 'secondary';

const tones: Record<Tone, string> = {
  healthy: 'bg-healthy/10 text-healthy',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  muted: 'bg-muted text-muted-foreground',
  primary: 'bg-primary/10 text-primary',
  secondary: 'bg-secondary/10 text-secondary',
};

interface StatusBadgeProps {
  tone?: Tone;
  children: React.ReactNode;
  /** Show a pulsing dot indicator. */
  dot?: boolean;
  className?: string;
}

/** Small pill label with optional pulsing dot — for statuses, predictions, risk. */
export function StatusBadge({ tone = 'muted', children, dot = false, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />}
      {children}
    </span>
  );
}
