import { Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface LanguageSwitchProps {
  className?: string;
  compact?: boolean;
}

export function LanguageSwitch({ className, compact = false }: LanguageSwitchProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-xl border border-border bg-card p-0.5 text-sm shadow-soft',
        className,
      )}
    >
      <Globe className="ms-2 me-1 h-4 w-4 text-muted-foreground" />
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={cn(
          'relative rounded-lg px-2.5 py-1 font-medium transition-colors',
          language === 'en' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
        )}
      >
        {language === 'en' && (
          <motion.span
            layoutId="lang-active"
            className="absolute inset-0 rounded-lg bg-brand-gradient shadow-soft"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <span className="relative">{compact ? 'EN' : 'English'}</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ar')}
        aria-pressed={language === 'ar'}
        className={cn(
          'relative rounded-lg px-2.5 py-1 font-medium transition-colors',
          language === 'ar' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
        )}
      >
        {language === 'ar' && (
          <motion.span
            layoutId="lang-active"
            className="absolute inset-0 rounded-lg bg-brand-gradient shadow-soft"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <span className="relative">{compact ? 'ع' : 'العربية'}</span>
      </button>
    </div>
  );
}
