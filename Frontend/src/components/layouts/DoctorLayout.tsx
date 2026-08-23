import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  FileText,
  BarChart3,
  History,
  Settings,
  Menu,
  X,
  ArrowLeft,
  Stethoscope,
  Bell,
  Search,
  Home,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { Breadcrumbs, NavHistoryButtons } from '@/components/Breadcrumbs';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBreadcrumbs } from '@/hooks/useBreadcrumbs';
import { useNavHistory } from '@/hooks/useNavHistory';
import { cn } from '@/lib/utils';
import { easeOut } from '@/components/motion';

export function DoctorLayout() {
  const { t, dir } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const reverse = dir === 'rtl';
  const crumbs = useBreadcrumbs();
  const { canBack, canForward, goBack, goForward } = useNavHistory();

  // Scroll the main content panel to the top on every route change.
  useEffect(() => {
    const el = document.getElementById('doctor-content');
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navItems = [
    { label: t.doctor.nav.dashboard, to: '/doctor', icon: LayoutDashboard, end: true },
    { label: t.doctor.nav.patients, to: '/doctor/patients', icon: Users, end: false },
    { label: t.doctor.nav.settings, to: '/doctor/settings', icon: Settings, end: false },
  ];

  const SidebarContent = (
    <div className="flex h-full flex-col bg-sidebar/80 backdrop-blur-xl">
      <div className="flex h-18 items-center border-b border-border px-5">
        <Link to="/doctor" className="transition-transform hover:scale-105">
          <Logo size="sm" />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        <p className="px-3 pb-2 pt-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {t.doctor.title}
        </p>
        {navItems.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: reverse ? 12 : -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + i * 0.04 }}
          >
            <NavLink
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-brand-gradient text-primary-foreground shadow-glow'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn('h-5 w-5 shrink-0 transition-transform group-hover:scale-110', isActive && 'drop-shadow')} />
                  <span className="truncate">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-dot"
                      className="absolute end-2 h-1.5 w-1.5 rounded-full bg-primary-foreground"
                    />
                  )}
                </>
              )}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          to="/"
          className="group flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
          {t.nav.home}
        </Link>
      </div>
    </div>
  );

  const currentLabel =
    navItems.find((n) => (n.end ? location.pathname === n.to : location.pathname.startsWith(n.to) && n.to !== '/doctor'))?.label ??
    t.doctor.nav.dashboard;

  return (
    <div className="flex h-screen overflow-hidden bg-mesh">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-20 start-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />

      {/* Desktop sidebar */}
      <aside className="relative hidden w-72 shrink-0 border-border bg-sidebar/50 lg:block lg:border-e">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: reverse ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: reverse ? '100%' : '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 z-50 w-72 border-border bg-sidebar shadow-float lg:hidden rtl:end-0 ltr:start-0 rtl:border-s ltr:border-e"
            >
              {SidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="relative flex flex-1 flex-col overflow-hidden">
        <a
          href="#doctor-content"
          className="sr-only z-[100] rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          Skip to content
        </a>
        <header className="glass-nav flex h-18 shrink-0 items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground transition-all hover:bg-accent lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <NavHistoryButtons
              canBack={canBack}
              canForward={canForward}
              onBack={goBack}
              onForward={goForward}
            />
            <button
              onClick={() => navigate('/')}
              className="hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent hover:border-primary/40 hover:text-primary sm:inline-flex"
            >
              <Home className="h-4 w-4" />
              <span className="hidden lg:inline">{t.nav.home}</span>
            </button>
            <div>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-healthy animate-pulse" />
                {t.doctor.title}
              </p>
              <h1 className="font-display text-lg font-bold leading-tight text-foreground">{currentLabel}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden md:block">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder={t.doctor.toolbar.search}
                className="h-10 w-56 rounded-xl border border-border bg-card/70 ps-9 pe-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <button
              aria-label="Notifications"
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground transition-all hover:bg-accent"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute -end-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-danger ring-2 ring-card" />
            </button>
            <LanguageSwitch compact />
            <ThemeToggle />
            <div className="hidden items-center gap-2.5 rounded-xl border border-border bg-card/70 py-1.5 ps-1.5 pe-3 shadow-soft sm:flex">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand-gradient text-xs font-bold text-primary-foreground shadow-soft">
                <Stethoscope className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-foreground">{t.doctor.title}</p>
                <p className="text-xs text-muted-foreground">{t.doctor.empty.backendPending}</p>
              </div>
            </div>
          </div>
        </header>

        <div id="doctor-content" className="flex-1 overflow-y-auto">
          <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl">
            <Breadcrumbs items={crumbs} />
          </div>
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: easeOut }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Close button overlay handle for mobile when open */}
      {mobileOpen && (
        <button
          onClick={() => setMobileOpen(false)}
          aria-label={t.common.close}
          className="fixed top-4 z-[60] grid h-10 w-10 place-items-center rounded-xl bg-card text-foreground shadow-soft lg:hidden rtl:end-[18rem] ltr:start-[18rem]"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
