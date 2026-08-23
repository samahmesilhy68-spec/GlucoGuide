import { motion } from 'framer-motion';
import { Target, Eye, CircleCheck, Cpu, BookOpen, Salad, Stethoscope, Database, Filter, GitBranch, Brain, ClipboardCheck, FileOutput } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { useLanguage } from '@/contexts/LanguageContext';

const pipelineIcons = [Database, Filter, GitBranch, Brain, ClipboardCheck, FileOutput];

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      {/* Hero band */}
      <section className="relative overflow-hidden border-b border-border bg-mesh py-24">
        <div className="bg-medical-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        <div className="absolute -top-24 start-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-3xl animate-breathe" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary shadow-soft backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.nav.about}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {t.about.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {t.about.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <PillarCard icon={Target} title={t.about.missionTitle} text={t.about.missionText} tone="primary" delay={0} />
          <PillarCard icon={Eye} title={t.about.visionTitle} text={t.about.visionText} tone="secondary" delay={0.1} />
        </div>
      </section>

      {/* Objectives */}
      <section className="relative overflow-hidden bg-accent/40 py-24">
        <div className="bg-dots absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={t.nav.about} title={t.about.objectivesTitle} center={false} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.about.objectives.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="group flex items-start gap-3 rounded-3xl border border-border/70 bg-card/80 p-5 shadow-card backdrop-blur-xl transition-colors hover:border-healthy/25"
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-healthy/10 text-healthy ring-1 ring-healthy/20 transition-transform group-hover:scale-110">
                  <CircleCheck className="h-5 w-5" />
                </div>
                <p className="text-sm leading-relaxed text-foreground">{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ML Pipeline */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="XGBoost" title={t.about.pipelineTitle} subtitle={t.about.pipelineSubtitle} />
        <div className="mt-14 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {t.about.pipelineSteps.map((step, i) => {
            const Icon = pipelineIcons[i] ?? Database;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-5 shadow-card backdrop-blur-xl transition-colors hover:border-primary/25 hover:shadow-glow"
              >
                <div className="absolute start-5 top-4 text-5xl font-extrabold text-primary/5 transition-colors group-hover:text-primary/10">
                  {i + 1}
                </div>
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-4 text-sm font-bold text-foreground">{step.title}</h3>
                <p className="relative mt-1.5 text-xs leading-relaxed text-muted-foreground">{step.description}</p>
                <div className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* XGBoost + RAG + CDS + Nutrition */}
      <section className="relative overflow-hidden bg-accent/40 py-24">
        <div className="bg-dots absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <DetailCard icon={Cpu} title={t.about.xgboostTitle} text={t.about.xgboostText} points={t.about.xgboostPoints} tone="primary" />
          <div className="grid gap-6 lg:grid-cols-2">
            <DetailCard icon={BookOpen} title={t.about.ragTitle} text={t.about.ragText} points={t.about.ragPoints} tone="secondary" />
            <DetailCard icon={Stethoscope} title={t.about.cdsTitle} text={t.about.cdsText} tone="healthy" />
          </div>
          <DetailCard icon={Salad} title={t.about.nutritionTitle} text={t.about.nutritionText} points={t.about.nutritionPoints} tone="warning" />
        </div>
      </section>
    </div>
  );
}

function PillarCard({
  icon: Icon,
  title,
  text,
  tone,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
  tone: 'primary' | 'secondary';
  delay: number;
}) {
  const tones = {
    primary: { bg: 'bg-primary/10', text: 'text-primary', ring: 'ring-primary/20', bar: 'from-primary to-secondary' },
    secondary: { bg: 'bg-secondary/10', text: 'text-secondary', ring: 'ring-secondary/20', bar: 'from-secondary to-primary' },
  };
  const t = tones[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-card backdrop-blur-xl transition-colors hover:border-primary/25 hover:shadow-glow"
    >
      <div className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${t.bar}`} />
      <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl ${t.bg} ${t.text} ring-1 ${t.ring} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
        <Icon className="h-7 w-7" />
      </div>
      <h2 className="font-display text-2xl font-bold text-foreground">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">{text}</p>
    </motion.div>
  );
}

function DetailCard({
  icon: Icon,
  title,
  text,
  points,
  tone,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
  points?: readonly string[];
  tone: 'primary' | 'secondary' | 'healthy' | 'warning';
}) {
  const tones = {
    primary: { bg: 'bg-primary/10', text: 'text-primary', bar: 'from-primary to-secondary' },
    secondary: { bg: 'bg-secondary/10', text: 'text-secondary', bar: 'from-secondary to-primary' },
    healthy: { bg: 'bg-healthy/10', text: 'text-healthy', bar: 'from-healthy to-secondary' },
    warning: { bg: 'bg-warning/10', text: 'text-warning', bar: 'from-warning to-danger' },
  };
  const t = tones[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-card backdrop-blur-xl transition-colors hover:border-primary/20 hover:shadow-glow"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${t.bar}`}
      />
      <div className="flex items-start gap-4">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${t.bg} ${t.text} transition-transform duration-500 group-hover:scale-110`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
          {points && (
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {points.map((p, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${t.text.replace('text-', 'bg-')}`} />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}
