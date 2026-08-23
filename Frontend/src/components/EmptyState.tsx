import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description?: string;
  badge?: string;
  className?: string;
  /** Optional call-to-action rendered below the description. */
  action?: { label: string; onClick: () => void } | React.ReactNode;
}

/** Professional empty-state with a medical illustration motif. */
export function EmptyState({ icon: Icon, title, description, badge, className, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn('flex flex-col items-center justify-center px-6 py-16 text-center', className)}
    >
      <div className="relative">
        <div className="absolute inset-0 -z-10 rounded-full bg-primary/5 blur-2xl" />
        <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-border bg-accent/50">
          <Icon className="h-9 w-9 text-muted-foreground" strokeWidth={1.5} />
        </div>
        <span className="absolute -end-2 -top-2 h-3 w-3 rounded-full bg-secondary/30" />
        <span className="absolute -bottom-1 -start-3 h-2 w-2 rounded-full bg-primary/30" />
      </div>

      <h3 className="mt-6 font-display text-lg font-bold text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{description}</p>
      )}
      {badge && (
        <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />
          {badge}
        </span>
      )}
      {action &&
        (isActionObject(action) ? (
          <button
            onClick={action.onClick}
            className="ripple mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:shadow-glow"
          >
            {action.label}
          </button>
        ) : (
          <div className="mt-6">{action}</div>
        ))}
    </motion.div>
  );
}

function isActionObject(a: NonNullable<EmptyStateProps['action']>): a is { label: string; onClick: () => void } {
  return typeof a === 'object' && 'onClick' in a;
}
