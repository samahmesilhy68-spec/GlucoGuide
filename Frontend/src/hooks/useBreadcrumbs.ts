import type { Crumb } from '@/components/Breadcrumbs';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLocation } from 'react-router-dom';

/** Map the current pathname to a breadcrumb trail. */
export function useBreadcrumbs(): Crumb[] {
  const { t } = useLanguage();
  const location = useLocation();
  const path = location.pathname;

  const home: Crumb = { label: t.nav.home, to: '/' };

  if (path === '/' || path === '') return [home];

  const segments = path.split('/').filter(Boolean);
  const crumbs: Crumb[] = [home];

  const labelFor = (seg: string): string => {
    switch (seg) {
      case 'about':
        return t.nav.about;
      case 'contact':
        return t.nav.contact;
      case 'patient':
        return t.nav.patientPortal;
      case 'doctor':
        return t.nav.doctorPortal;
      case 'patients':
        return t.doctor.nav.patients;
      case 'reports':
        return t.doctor.nav.reports;
      case 'analytics':
        return t.doctor.nav.analytics;
      case 'history':
        return t.doctor.nav.history;
      case 'settings':
        return t.doctor.nav.settings;
      default:
        return seg.charAt(0).toUpperCase() + seg.slice(1);
    }
  };

  let acc = '';
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const last = i === segments.length - 1;
    crumbs.push({ label: labelFor(seg), to: last ? undefined : acc });
  });

  return crumbs;
}
