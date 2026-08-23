import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GaugeChartProps {
  /** 0–100 */
  value: number;
  label: string;
  sublabel?: string;
  tone?: 'primary' | 'healthy' | 'warning' | 'danger';
  size?: number;
}

const toneColors = {
  primary: 'hsl(var(--primary))',
  secondary: 'hsl(var(--secondary))',
  healthy: 'hsl(var(--healthy))',
  warning: 'hsl(var(--warning))',
  danger: 'hsl(var(--danger))',
};

/** Semi-circular gauge chart for confidence / risk score. */
export function GaugeChart({
  value,
  label,
  sublabel,
  tone = 'primary',
  size = 220,
}: GaugeChartProps) {
  const v = Math.max(0, Math.min(100, value));

  const stroke = 16;
  const r = (size - stroke) / 2;
  const cy = size / 2;

  const circumference = Math.PI * r;
  const offset =
    circumference -
    (v / 100) * circumference;

  const color = toneColors[tone];

  return (
    <div
      className="relative inline-flex flex-col items-center"
      style={{
        width: size,
        paddingBottom: 8,
      }}
    >
      {/* Gauge */}
      <svg
        width={size}
        height={size / 2 + 20}
        viewBox={`0 0 ${size} ${size / 2 + 20}`}
        className="overflow-visible"
      >
        <defs>
          <linearGradient
            id={`gauge-${tone}`}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor="hsl(var(--muted-foreground) / 0.3)"
            />

            <stop
              offset="100%"
              stopColor={color}
            />
          </linearGradient>
        </defs>

        {/* Track */}
        <path
          d={`M ${stroke / 2} ${cy}
              A ${r} ${r} 0 0 1
              ${size - stroke / 2} ${cy}`}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={stroke}
          strokeLinecap="round"
        />

        {/* Progress */}
        <motion.path
          d={`M ${stroke / 2} ${cy}
              A ${r} ${r} 0 0 1
              ${size - stroke / 2} ${cy}`}
          fill="none"
          stroke={`url(#gauge-${tone})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{
            strokeDashoffset: circumference,
          }}
          animate={{
            strokeDashoffset: offset,
          }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </svg>

      {/* Text inside gauge */}
      <div
        className="absolute left-0 right-0 flex flex-col items-center"
        style={{
          top: size / 2 - 12,
        }}
      >
        <motion.span
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.4,
            duration: 0.5,
          }}
          className={cn(
            'font-display text-4xl font-extrabold leading-none tabular-nums',
          )}
          style={{
            color,
          }}
        >
          {Math.round(v)}%
        </motion.span>

        {/* Confidence label */}
        <span className="mt-1 text-xs font-semibold leading-none text-muted-foreground">
          {label}
        </span>

        {/* Optional certainty text */}
        {sublabel && (
          <span className="mt-1 text-[10px] leading-none text-muted-foreground/70">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}