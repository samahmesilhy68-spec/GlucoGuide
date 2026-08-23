import { forwardRef } from 'react';
import { Info } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface ClinicalFieldProps {
  id: string;
  label: string;
  unit: string;
  normalRange: string;
  tooltip: string;
  placeholder?: string;
  error?: string;
  inputMode?: 'numeric' | 'decimal';
}

/** Validated clinical measurement field with normal range + tooltip. */
export const ClinicalField = forwardRef<HTMLInputElement, ClinicalFieldProps & React.InputHTMLAttributes<HTMLInputElement>>(
  function ClinicalField({
    id,
    label,
    unit,
    normalRange,
    tooltip,
    placeholder,
    error,
    inputMode = 'decimal',
    ...props
  }, ref) {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={id} className="text-sm font-medium text-foreground">
            {label}
          </label>
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label={`Info: ${label}`}
                  className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </TooltipTrigger>
              <TooltipContent className="max-w-[220px] text-center leading-relaxed">{tooltip}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div
          className={cn(
            'group relative flex items-center rounded-xl border bg-background/60 transition-all focus-within:shadow-soft',
            error ? 'border-danger focus-within:ring-2 focus-within:ring-danger/20' : 'border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20',
          )}
        >
          <Input
            ref={ref}
            id={id}
            inputMode={inputMode}
            placeholder={placeholder ?? normalRange}
            className="h-12 border-0 bg-transparent pe-12 shadow-none focus-visible:ring-0 focus-visible:outline-none"
            {...props}
          />
          <span className="pointer-events-none absolute end-3 text-xs font-medium text-muted-foreground">{unit}</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className={cn('font-medium', error ? 'text-danger' : 'text-muted-foreground')}>
            {error ?? `Normal: ${normalRange}`}
          </span>
        </div>
      </div>
    );
  }
);
