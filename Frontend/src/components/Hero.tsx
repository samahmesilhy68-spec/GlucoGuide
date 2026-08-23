import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Stethoscope } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { HeroIllustration } from '@/components/HeroIllustration';

export function Hero() {
  const { t, dir } = useLanguage();
  const reverse = dir === 'rtl';

  return (
    <section className="relative overflow-hidden bg-mesh">
      <div className="bg-medical-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      <div className="absolute -top-32 start-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-secondary/20 blur-3xl animate-breathe" />
      <div className="absolute top-1/3 end-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={reverse ? 'lg:order-2' : ''}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-4 py-2 text-sm font-medium text-primary shadow-soft backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Diabetes Intelligence Platform
          </motion.div>

          {/* The only large title — the brand name */}
          <h1 className="mt-6 font-display text-6xl font-extrabold leading-[1.02] tracking-tight text-foreground sm:text-7xl lg:text-8xl">
            <span className="block bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-pan">
              GlucoGuide
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Helping individuals and healthcare professionals predict diabetes risk, classify diabetes stage, and support clinical decisions through explainable AI.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <Link
              to="/patient"
              className="ripple group inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-brand-gradient px-8 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              {t.hero.patientPortal}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
            <Link
              to="/doctor"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-border bg-card/70 px-8 text-base font-semibold text-foreground shadow-soft backdrop-blur-xl transition-all hover:bg-accent hover:shadow-glow"
            >
              <Stethoscope className="h-4 w-4 text-primary" />
              {t.hero.doctorPortal}
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-healthy" />
              <span>{t.hero.trustedBy}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
              <span>Explainable AI</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
              <span>Clinical Decision Support</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className={reverse ? 'lg:order-1' : ''}
        >
          <HeroIllustration />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
