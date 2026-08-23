import { History } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { EmptyState } from '@/components/EmptyState';
import { PageHeader } from '@/components/PageHeader';

export function DoctorHistory() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <PageHeader icon={History} title={t.doctor.historyTitle} subtitle={t.doctor.historySubtitle} />
      <div className="rounded-3xl border border-border/70 bg-card/80 shadow-card backdrop-blur-xl">
        <EmptyState
          icon={History}
          title={t.doctor.empty.noHistory}
          description={t.doctor.empty.noHistoryDesc}
          badge={t.doctor.empty.backendPending}
        />
      </div>
    </div>
  );
}
