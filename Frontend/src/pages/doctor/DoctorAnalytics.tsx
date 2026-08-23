import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, PieChart as PieIcon, Activity } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { PlaceholderChart } from '@/components/PlaceholderChart';
import { PageHeader } from '@/components/PageHeader';

export function DoctorAnalytics() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8">
      <PageHeader icon={BarChart3} title={t.doctor.analyticsTitle} subtitle={t.doctor.analyticsSubtitle} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid gap-5 lg:grid-cols-2"
      >
        <PlaceholderChart title={t.doctor.glucoseTrend} icon={TrendingUp} />
        <PlaceholderChart title={t.doctor.hba1cTrend} icon={Activity} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="grid gap-5 lg:grid-cols-2"
      >
        <PlaceholderChart title={t.doctor.riskDistribution} icon={PieIcon} />
        <PlaceholderChart title={t.doctor.predictionBreakdown} icon={BarChart3} />
      </motion.div>
    </div>
  );
}
