import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Database, Filter, GitBranch, Brain, ClipboardCheck, FileOutput } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { SectionHeader } from '@/components/SectionHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const pipelineIcons = [Database, Filter, GitBranch, Brain, ClipboardCheck, FileOutput];

export function HomePage() {
  const { t } = useLanguage();
  useDocumentMeta({ title: 'GlucoGuide — AI Diabetes Risk Prediction for Clinicians' });

  return (
    <>
      <Hero />
      <Features />

      {/* ML pipeline preview */}
      <section className="relative overflow-hidden bg-accent/40 py-24">
        <div className="bg-dots absolute inset-0 opacity-40" />
        <div className="absolute -top-24 start-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clinical Pipeline"
            title={t.about.pipelineTitle}
            subtitle={t.about.pipelineSubtitle}
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {t.about.pipelineSteps.map((step, i) => {
              const Icon = pipelineIcons[i] ?? Database;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-5 shadow-card backdrop-blur-xl transition-colors hover:border-primary/25"
                >
                  <div className="absolute start-5 top-4 text-5xl font-extrabold text-primary/5 transition-colors group-hover:text-primary/10">
                    {i + 1}
                  </div>
                  <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative mt-4 text-sm font-bold text-foreground">{step.title}</h3>
                  <p className="relative mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 group-hover:scale-x-100" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border border-primary/15 bg-brand-gradient p-10 text-center text-white shadow-glow sm:p-16"
        >
          <div className="bg-medical-grid absolute inset-0 opacity-20" />
          <div className="absolute -top-20 -start-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -end-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t.brand}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 sm:text-lg">
              Predict diabetes risk, classify the stage, and support clinical decisions through explainable AI.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                to="/doctor"
                className="ripple group inline-flex h-13 items-center justify-center gap-2 rounded-2xl bg-white px-8 text-base font-semibold text-primary shadow-soft transition-all hover:shadow-glow hover:-translate-y-0.5"
              >
                {t.hero.doctorPortal}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link
                to="/patient"
                className="ripple inline-flex h-13 items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-xl transition-all hover:bg-white/20 hover:-translate-y-0.5"
              >
                {t.hero.patientPortal}
              </Link>
            </div>
            <p className="mt-7 text-sm text-white/70">{t.hero.trustedBy}</p>
          </div>
        </motion.div>
      </section>
    </>
  );
}
