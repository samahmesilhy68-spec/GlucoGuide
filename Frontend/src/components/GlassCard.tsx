import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

/** Premium glassmorphism card with optional hover lift + viewport reveal. */
export function GlassCard({ children, className, hover = true, glow = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 backdrop-blur-xl',
        'shadow-card transition-all duration-500',
        hover && 'hover:-translate-y-1 hover:shadow-glow hover:border-primary/20',
        glow && 'shadow-glow',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Animated gradient top bar accent for cards. */
export function CardAccent({ tone = 'brand' }: { tone?: 'brand' | 'healthy' | 'warning' | 'danger' }) {
  const bars = {
    brand: 'from-primary to-secondary',
    healthy: 'from-healthy to-secondary',
    warning: 'from-warning to-danger',
    danger: 'from-danger to-warning',
  };
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn('absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r', bars[tone])}
    />
  );
}
