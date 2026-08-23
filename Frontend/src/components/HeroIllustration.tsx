import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Sparkles, Gauge, Brain, Check } from 'lucide-react';

const glucosePath = 'M0,70 C20,60 30,40 50,45 C70,50 80,20 100,28 C120,36 130,52 150,48 C170,44 180,62 200,58';
const hba1cPath = 'M0,60 C25,55 45,40 70,42 C95,44 110,30 140,34 C165,37 180,22 200,26';

/**
 * Premium diabetes intelligence dashboard — a clean medical SaaS surface
 * showing HbA1c, Glucose, Diabetes Stage, Risk Score, AI Recommendation,
 * Confidence and an Explainable AI panel. No ECG, no blood drops.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-xl perspective">
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-mesh-soft blur-2xl" />
      <div className="absolute -inset-8 -z-10 rounded-full bg-secondary/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="preserve-3d"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-card/80 p-5 shadow-float backdrop-blur-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                <Activity className="h-5 w-5" />
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/25 to-transparent" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Diabetes Intelligence</p>
                <p className="text-xs text-muted-foreground">Live AI clinical analysis</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-healthy/10 px-2.5 py-1 text-xs font-medium text-healthy">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-healthy opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-healthy" />
              </span>
              Live
            </span>
          </div>

          {/* Glucose chart */}
          <div className="mt-5 rounded-2xl border border-border/60 bg-background/50 p-4 shadow-inner-glow">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-secondary" />
                <p className="text-xs font-semibold text-foreground">Glucose</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">112</span>
                mg/dL
              </div>
            </div>
            <svg viewBox="0 0 200 90" className="h-24 w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="glucoseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20, 45, 70].map((y) => (
                <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="hsl(var(--border))" strokeWidth="0.5" strokeDasharray="2 3" />
              ))}
              <path d={`${glucosePath} L200,90 L0,90 Z`} fill="url(#glucoseFill)" />
              <motion.path
                d={glucosePath}
                fill="none"
                stroke="hsl(var(--secondary))"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
              />
            </svg>
          </div>

          {/* HbA1c + Risk Score */}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4 shadow-inner-glow">
              <div className="mb-2 flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-primary" />
                <p className="text-xs font-semibold text-foreground">HbA1c</p>
              </div>
              <p className="text-2xl font-extrabold text-foreground">
                6.7<span className="text-sm font-medium text-muted-foreground">%</span>
              </p>
              <svg viewBox="0 0 200 90" className="mt-1 h-12 w-full" preserveAspectRatio="none">
                <motion.path
                  d={hba1cPath}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, repeat: Infinity, repeatType: 'loop', ease: 'easeInOut' }}
                />
              </svg>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4 shadow-inner-glow">
              <div className="mb-2 flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-warning" />
                <p className="text-xs font-semibold text-foreground">Risk Score</p>
              </div>
              <p className="text-2xl font-extrabold text-warning">Medium</p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-healthy via-warning to-danger"
                  initial={{ width: 0 }}
                  animate={{ width: '58%' }}
                  transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          {/* Diabetes Stage + Confidence */}
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4 shadow-inner-glow">
              <p className="text-xs font-semibold text-muted-foreground">Diabetes Stage</p>
              <p className="mt-1 text-lg font-extrabold text-foreground">Pre-Diabetes</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold text-warning">
                Stage 2
              </span>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/50 p-4 shadow-inner-glow">
              <p className="text-xs font-semibold text-muted-foreground">Confidence</p>
              <p className="mt-1 text-lg font-extrabold text-foreground">92%</p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-brand-gradient"
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          {/* AI Recommendation */}
          <div className="mt-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <p className="text-xs font-semibold text-foreground">AI Recommendation</p>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Lifestyle intervention with glucose monitoring. Reassess HbA1c in 3 months.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Explainable AI — floating */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -start-6 top-1/4 hidden rounded-2xl border border-border/60 bg-card/90 p-3.5 shadow-float backdrop-blur-2xl sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Brain className="h-5 w-5" />
            <span className="absolute inset-0 rounded-xl bg-primary/5 animate-breathe" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">Explainable AI</p>
            <p className="text-[10px] text-muted-foreground">Top factors surfaced</p>
          </div>
        </div>
      </motion.div>

      {/* Clinician verified — floating */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute -end-4 bottom-10 hidden rounded-2xl border border-border/60 bg-card/90 p-3.5 shadow-float backdrop-blur-2xl sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-healthy/10 text-healthy">
            <Check className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">Clinician Verified</p>
            <p className="text-[10px] text-muted-foreground">Clinical trust</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
