import { motion } from 'framer-motion';
import {
  Brain, Layers, FileText, History, LayoutDashboard, Stethoscope, ShieldCheck, Lock, Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

const ICONS: Record<string, LucideIcon> = {
  Brain, Layers, FileText, History, LayoutDashboard, Stethoscope, ShieldCheck, Lock,
};

export function Features() {
  const { t } = useLanguage();

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          GlucoGuide
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
        >
          {t.features.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {t.features.subtitle}
        </motion.p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.features.items.map((feature, i) => {
          const IconComp = ICONS[feature.icon] ?? Sparkles;
          const accent = accents[i % accents.length];
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl transition-colors duration-500 hover:border-primary/25"
            >
              <div className={cn('absolute inset-x-0 -top-px h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100', accent.bar)} />
              <div className={cn('absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100', accent.glow)} />
              <div className={cn('mb-5 grid h-14 w-14 place-items-center rounded-2xl ring-1 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3', accent.bg, accent.text, accent.ring)}>
                <IconComp className="h-6 w-6" strokeWidth={2} />
              </div>
              <h3 className="font-display text-base font-bold text-foreground">{feature.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

const accents = [
  { bg: 'bg-primary/10', text: 'text-primary', bar: 'from-primary to-secondary', ring: 'ring-primary/20', glow: 'bg-primary/20' },
  { bg: 'bg-secondary/10', text: 'text-secondary', bar: 'from-secondary to-primary', ring: 'ring-secondary/20', glow: 'bg-secondary/20' },
  { bg: 'bg-healthy/10', text: 'text-healthy', bar: 'from-healthy to-secondary', ring: 'ring-healthy/20', glow: 'bg-healthy/20' },
  { bg: 'bg-warning/10', text: 'text-warning', bar: 'from-warning to-danger', ring: 'ring-warning/20', glow: 'bg-warning/20' },
];
