import { Link, useRouteError, isRouteErrorResponse } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/Logo';

/** Standalone route error page (for router boundary errors). */
export function ErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 500;
  const message = isRouteErrorResponse(error)
    ? error.statusText || error.data
    : error instanceof Error
      ? error.message
      : 'Something went wrong.';

  return <ErrorBoundaryFallback status={status} message={message} />;
}

/** Reusable fallback for both the class ErrorBoundary and router errors. */
export function ErrorBoundaryFallback({
  error,
  status = 500,
  message,
  onReset,
}: {
  error?: Error | null;
  status?: number;
  message?: string;
  onReset?: () => void;
}) {
  const code = status;
  const text = message ?? error?.message ?? 'An unexpected error occurred.';

  return (
    <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-mesh px-4 py-12">
      <div className="bg-medical-grid absolute inset-0 opacity-30" />
      <div className="absolute -top-20 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-danger/15 blur-3xl animate-breathe" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg text-center"
      >
        <div className="mb-6 flex justify-center">
          <Logo size="md" />
        </div>

        <motion.div
          initial={{ scale: 0.8, rotate: -6 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-danger/10 text-danger ring-1 ring-danger/20"
        >
          <AlertTriangle className="h-10 w-10" strokeWidth={1.8} />
        </motion.div>

        <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-gradient">{code}</p>
        <h1 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">
          {code === 404 ? 'Page not found' : 'Application error'}
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {code === 404
            ? 'The page you are looking for may have moved or no longer exists.'
            : text}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {onReset ? (
            <button
              onClick={onReset}
              className="ripple group inline-flex h-11 items-center gap-2 rounded-2xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:-translate-y-0.5"
            >
              <RefreshCw className="h-4 w-4 transition-transform group-hover:rotate-180" />
              Try again
            </button>
          ) : (
            <Link
              to="/"
              className="ripple group inline-flex h-11 items-center gap-2 rounded-2xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:-translate-y-0.5"
            >
              <Home className="h-4 w-4" />
              Back to home
            </Link>
          )}
          <Link
            to="/"
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-all hover:bg-accent"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
