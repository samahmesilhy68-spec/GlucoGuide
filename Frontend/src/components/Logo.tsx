import { cn } from '@/lib/utils';

/**
 * Official GlucoGuide brand mark.
 * Hexagonal G — bright blue hexagon body with a 3-D beveled "G" cutout.
 * Faithfully recreated as SVG from the brand guidelines.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="GlucoGuide"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Main hex — vivid blue face */}
        <linearGradient id="lm-body" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#2E8BFF" />
          <stop offset="100%" stopColor="#0F5CE8" />
        </linearGradient>
        {/* Right/bottom bevel — darker shadow face */}
        <linearGradient id="lm-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B46B8" />
          <stop offset="100%" stopColor="#072E85" />
        </linearGradient>
        {/* Top-left bevel — highlight face */}
        <linearGradient id="lm-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#55AAFF" />
          <stop offset="100%" stopColor="#2E8BFF" />
        </linearGradient>
      </defs>

      {/* ── Hexagon (flat-top) ──
          Points: top-left, top-right, mid-right, bottom-right, bottom-left, mid-left
          cx=60, cy=60, r=54 */}
      {/* Main front face */}
      <polygon
        points="60,6 114,33 114,87 60,114 6,87 6,33"
        fill="url(#lm-body)"
      />
      {/* Bottom-right 3-D bevel (shadow) — gives the isometric depth */}
      <polygon
        points="114,87 60,114 60,104 114,78"
        fill="url(#lm-dark)"
      />
      {/* Top-left 3-D bevel (highlight) */}
      <polygon
        points="6,33 60,6 60,16 6,43"
        fill="url(#lm-light)"
      />

      {/* ── G letter ──
          Angular flat G:
          - Top bar: full width
          - Left stroke going down
          - Bottom bar: full width
          - Right stroke going up halfway
          - Crossbar: inner right half
          All in dark navy, inset from hex edges.
      */}

      {/* Outer G shape (dark navy fill) */}
      <path
        fill="#071D4F"
        d="
          M 34 30
          L 90 30
          L 90 48
          L 52 48
          L 52 60
          L 90 60
          L 90 90
          L 34 90
          L 34 72
          L 70 72
          L 70 68
          L 52 68
          L 52 60
          L 34 60
          Z
        "
      />

      {/* White G counter-shape — the actual letter visible as light */}
      <path
        fill="white"
        fillOpacity="0.18"
        d="
          M 34 30
          L 90 30
          L 90 48
          L 52 48
          L 52 60
          L 90 60
          L 90 90
          L 34 90
          L 34 72
          L 70 72
          L 70 68
          L 52 68
          L 52 60
          L 34 60
          Z
        "
      />

      {/* Top highlight stripe on G — bevel top edge */}
      <rect x="34" y="30" width="56" height="5" fill="#4AADFF" opacity="0.45" rx="1" />

      {/* Inner G — the open letter shape in the actual brand blue (lighter) */}
      {/* This fills the negative space of the G with the hex body colour */}
      <path
        fill="url(#lm-body)"
        d="
          M 52 48
          L 72 48
          L 72 60
          L 52 60
          Z
        "
      />
      <path
        fill="url(#lm-body)"
        d="
          M 72 30
          L 90 30
          L 90 48
          L 72 48
          Z
        "
      />
      <path
        fill="url(#lm-body)"
        d="
          M 72 60
          L 90 60
          L 90 68
          L 72 68
          Z
        "
      />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  xs: { mark: 'h-6 w-6',   text: 'text-base' },
  sm: { mark: 'h-8 w-8',   text: 'text-lg'   },
  md: { mark: 'h-10 w-10', text: 'text-xl'   },
  lg: { mark: 'h-12 w-12', text: 'text-2xl'  },
  xl: { mark: 'h-16 w-16', text: 'text-3xl'  },
};

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const { mark, text } = sizeMap[size];
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark className={cn('shrink-0', mark)} />
      {showText && (
        <span className={cn('font-display font-extrabold tracking-tight', text)}>
          <span className="text-foreground/60">Gluco</span>
          <span className="text-[#0F5CE8] dark:text-[#2E8BFF]">Guide</span>
        </span>
      )}
    </div>
  );
}
