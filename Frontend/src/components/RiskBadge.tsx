import { cn } from '@/lib/utils';
import type { RiskLevel } from '@/types';
import { riskStyles } from '@/utils/ui';

interface RiskBadgeProps {
  risk: RiskLevel;
  label: string;
  className?: string;
}

export function RiskBadge({ risk, label, className }: RiskBadgeProps) {
  const s = riskStyles[risk];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        s.className,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', s.dot)} />
      {label}
    </span>
  );
}
