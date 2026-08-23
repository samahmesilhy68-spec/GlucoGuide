import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface Crumb {
  label: string;
  to?: string;
}

/** Breadcrumb trail rendered below the navbar. The last crumb is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.ol
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-1 overflow-x-auto py-2 text-xs text-muted-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex shrink-0 items-center gap-1">
              {i === 0 ? (
                item.to ? (
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 rounded-md px-1 py-0.5 font-medium transition-colors hover:text-primary"
                  >
                    <Home className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-1 px-1 py-0.5 font-medium text-foreground">
                    <Home className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </span>
                )
              ) : last ? (
                <span className="truncate font-semibold text-primary" aria-current="page">
                  {item.label}
                </span>
              ) : item.to ? (
                <Link
                  to={item.to}
                  className="rounded-md px-1 py-0.5 font-medium transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="px-1 py-0.5 font-medium">{item.label}</span>
              )}
              {!last && (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 rtl:rotate-180" />
              )}
            </li>
          );
        })}
      </motion.ol>
    </nav>
  );
}

/** Small browser-like back / forward button pair for the navbar. */
export function NavHistoryButtons({
  canBack,
  canForward,
  onBack,
  onForward,
}: {
  canBack: boolean;
  canForward: boolean;
  onBack: () => void;
  onForward: () => void;
}) {
  const btn =
    'grid h-9 w-9 place-items-center rounded-xl border border-border bg-card/70 text-foreground shadow-soft transition-all hover:bg-accent hover:border-primary/40 hover:text-primary disabled:opacity-40 disabled:hover:bg-card/70 disabled:hover:border-border disabled:hover:text-foreground';
  return (
    <div className="flex items-center gap-1.5">
      <motion.button
        type="button"
        whileHover={canBack ? { scale: 1.08 } : undefined}
        whileTap={canBack ? { scale: 0.92 } : undefined}
        onClick={onBack}
        disabled={!canBack}
        aria-label="Go back"
        className={cn(btn, 'rtl:rotate-180')}
      >
        <ChevronRight className="h-4 w-4 rotate-180 rtl:rotate-0" />
      </motion.button>
      <motion.button
        type="button"
        whileHover={canForward ? { scale: 1.08 } : undefined}
        whileTap={canForward ? { scale: 0.92 } : undefined}
        onClick={onForward}
        disabled={!canForward}
        aria-label="Go forward"
        className={cn(btn, 'rtl:rotate-180')}
      >
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
      </motion.button>
    </div>
  );
}
