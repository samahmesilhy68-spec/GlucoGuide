import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { PatientsTable } from '@/components/PatientsTable';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePatients } from '@/hooks/useApi';
import { PageHeader } from '@/components/PageHeader';

export function DoctorPatients() {
  const { t } = useLanguage();
  const { data: patients, loading, refetch } = usePatients();

  return (
    <div className="space-y-8">
      <PageHeader icon={Users} title={t.doctor.patientsTitle} subtitle={t.doctor.patientsSubtitle} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <PatientsTable patients={patients ?? []} loading={loading} onRefresh={refetch} />
      </motion.div>
    </div>
  );
}
