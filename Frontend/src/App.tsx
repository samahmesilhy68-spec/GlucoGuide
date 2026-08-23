import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { PageLoader } from '@/components/PageLoader';
import { PublicLayout } from '@/components/layouts/PublicLayout';
import { DoctorLayout } from '@/components/layouts/DoctorLayout';
import { Toaster } from '@/components/ui/sonner';

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })));

const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PatientPortalPage = lazy(() => import('@/pages/PatientPortalPage').then((m) => ({ default: m.PatientPortalPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const ErrorPage = lazy(() => import('@/pages/ErrorPage').then((m) => ({ default: m.ErrorPage })));
const DoctorDashboard = lazy(() => import('@/pages/doctor/DoctorDashboard').then((m) => ({ default: m.DoctorDashboard })));
const DoctorPatients = lazy(() => import('@/pages/doctor/DoctorPatients').then((m) => ({ default: m.DoctorPatients })));
const DoctorReports = lazy(() => import('@/pages/doctor/DoctorReports').then((m) => ({ default: m.DoctorReports })));
const DoctorAnalytics = lazy(() => import('@/pages/doctor/DoctorAnalytics').then((m) => ({ default: m.DoctorAnalytics })));
const DoctorHistory = lazy(() => import('@/pages/doctor/DoctorHistory').then((m) => ({ default: m.DoctorHistory })));
const DoctorSettings = lazy(() => import('@/pages/doctor/DoctorSettings').then((m) => ({ default: m.DoctorSettings })));

const withSuspense = (node: React.ReactNode) => <Suspense fallback={<PageLoader />}>{node}</Suspense>;

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    errorElement: withSuspense(<ErrorPage />),
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/about', element: withSuspense(<AboutPage />) },
      { path: '/contact', element: withSuspense(<ContactPage />) },
      { path: '/patient', element: withSuspense(<PatientPortalPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
  {
    path: '/doctor',
    element: <DoctorLayout />,
    errorElement: withSuspense(<ErrorPage />),
    children: [
      { index: true, element: withSuspense(<DoctorDashboard />) },
      { path: 'patients', element: withSuspense(<DoctorPatients />) },
      { path: 'reports', element: withSuspense(<DoctorReports />) },
      { path: 'analytics', element: withSuspense(<DoctorAnalytics />) },
      { path: 'history', element: withSuspense(<DoctorHistory />) },
      { path: 'settings', element: withSuspense(<DoctorSettings />) },
    ],
  },
]);

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <RouterProvider router={router} />
          <Toaster position="top-right" richColors closeButton />
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
