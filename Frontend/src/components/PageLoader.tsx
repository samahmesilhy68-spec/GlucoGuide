import { Logo } from '@/components/Logo';

/** Full-page Suspense fallback shown while a lazy route chunk loads. */
export function PageLoader() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 bg-mesh">
      <div className="relative">
        <div className="absolute inset-0 animate-breathe rounded-3xl bg-secondary/20 blur-2xl" />
        <div className="relative animate-pulse">
          <Logo size="md" />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 rounded-full bg-secondary"
            style={{ animation: 'breathe 1.4s ease-in-out infinite', animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  );
}
