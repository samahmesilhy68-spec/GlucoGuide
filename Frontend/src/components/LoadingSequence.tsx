import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Activity, ClipboardCheck, FileOutput, Loader2 } from 'lucide-react';

const steps = [
  { icon: ClipboardCheck, label: 'Preparing Medical Data...' },
  { icon: Brain, label: 'Running XGBoost Model...' },
  { icon: Activity, label: 'Analyzing Clinical Measurements...' },
  { icon: FileOutput, label: 'Generating Report...' },
];

export function LoadingSequence({ active }: { active: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) {
      setCurrent(0);
      return;
    }
    const interval = window.setInterval(() => {
      setCurrent((c) => (c < steps.length - 1 ? c + 1 : c));
    }, 1800);
    return () => window.clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <div className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-card backdrop-blur-xl">
      <div className="bg-medical-grid absolute inset-0 opacity-30" />
      <div className="absolute -top-20 start-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-secondary/15 blur-3xl animate-breathe" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative grid h-20 w-20 place-items-center rounded-3xl bg-brand-gradient text-white shadow-glow"
      >
        <span className="absolute inset-0 rounded-3xl bg-white/20 animate-breathe" />
        <Loader2 className="h-9 w-9 animate-spin" />
      </motion.div>

      <div className="relative mt-8 w-full max-w-md space-y-3">
        {steps.map((step, i) => {
          const done = i < current;
          const active = i === current;
          const Icon = step.icon;
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/50 p-3 backdrop-blur-xl"
            >
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors ${
                  done
                    ? 'bg-healthy/15 text-healthy'
                    : active
                      ? 'bg-primary/15 text-primary'
                      : 'bg-muted text-muted-foreground/60'
                }`}
              >
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.svg key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </motion.svg>
                  ) : active ? (
                    <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </motion.div>
                  ) : (
                    <Icon key="icon" className="h-4 w-4" />
                  )}
                </AnimatePresence>
              </div>
              <span className={`text-sm font-medium transition-colors ${active ? 'text-foreground' : done ? 'text-foreground' : 'text-muted-foreground'}`}>
                {step.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
