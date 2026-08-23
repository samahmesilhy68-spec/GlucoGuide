import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Activity, Compass } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-mesh px-4">
      <div className="bg-medical-grid absolute inset-0 opacity-40" />
      <div className="absolute -top-20 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-secondary/20 blur-3xl animate-breathe" />
      <div className="absolute bottom-10 end-1/4 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative text-center"
      >
        <motion.div
          initial={{ scale: 0.8, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
          className="mx-auto grid h-24 w-24 place-items-center rounded-3xl bg-brand-gradient text-white shadow-glow"
        >
          <Activity className="h-12 w-12" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 font-display text-7xl font-extrabold tracking-tight text-gradient sm:text-8xl"
        >
          404
        </motion.p>
        <h1 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">{t.notFound.subtitle}</p>
        <Link
          to="/"
          className="ripple group mt-8 inline-flex h-12 items-center gap-2 rounded-2xl bg-brand-gradient px-6 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:-translate-y-0.5"
        >
          <Home className="h-5 w-5" />
          {t.notFound.backHome}
          <Compass className="h-4 w-4 opacity-70 transition-transform group-hover:rotate-12" />
        </Link>
      </motion.div>
    </div>
  );
}
