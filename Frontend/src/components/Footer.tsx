import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, ArrowUpRight, HeartPulse } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t.nav.home, to: '/' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ];
  const portals = [
    { label: t.nav.doctorPortal, to: '/doctor' },
    { label: t.nav.patientPortal, to: '/patient' },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-accent/30">
      <div className="bg-medical-grid absolute inset-0 opacity-30" />
      <div className="absolute -top-24 start-1/4 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
      <div className="absolute -top-16 end-1/4 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <SocialIcon href="#" label={t.contact.linkedinLabel} icon={Linkedin} />
              <SocialIcon href="#" label={t.contact.githubLabel} icon={Github} />
              <SocialIcon href="mailto:hello@glucoguide.ai" label={t.contact.emailLabel} icon={Mail} />
              <SocialIcon href="tel:+10000000000" label={t.contact.phoneLabel} icon={Phone} />
            </div>
          </motion.div>

          <FooterColumn title={t.footer.quickLinks} links={quickLinks} delay={0.1} />
          <FooterColumn title={t.footer.portals} links={portals} delay={0.2} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              {t.footer.resources}
            </h4>
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-5 shadow-soft backdrop-blur-xl">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-soft">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">{t.brand}</p>
                  <p className="text-xs text-muted-foreground">{t.hero.badge}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-sm text-muted-foreground sm:flex-row"
        >
          <p>
            &copy; {year} {t.brand}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-healthy animate-pulse" />
            {t.footer.madeWith}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  delay = 0,
}: {
  title: string;
  links: { label: string; to: string }[];
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">{title}</h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100 rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function SocialIcon({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/10 hover:text-primary hover:shadow-soft"
    >
      <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
    </a>
  );
}
