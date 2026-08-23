import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Globe, ShieldCheck, Palette } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { PageHeader } from '@/components/PageHeader';

export function DoctorSettings() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-3xl space-y-8">
      <PageHeader icon={SettingsIcon} title={t.doctor.settingsTitle} subtitle={t.doctor.settingsSubtitle} />

      <SettingsSection icon={Bell} title={t.doctor.notifications} delay={0.1}>
        <ToggleRow label={t.doctor.highRiskAlerts} defaultChecked />
        <ToggleRow label={t.doctor.weeklyReport} defaultChecked />
        <ToggleRow label={t.doctor.newPatientDigest} />
      </SettingsSection>

      <SettingsSection icon={Palette} title={t.doctor.display} delay={0.16}>
        <ToggleRow label={t.doctor.compactMode} />
        <div className="flex items-center justify-between py-4">
          <span className="text-sm text-foreground">{t.common.darkMode}</span>
          <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
        </div>
      </SettingsSection>

      <SettingsSection icon={Globe} title={t.doctor.language} delay={0.22}>
        <div className="py-4">
          <LanguageSwitch />
        </div>
      </SettingsSection>

      <SettingsSection icon={ShieldCheck} title={t.doctor.notifications} delay={0.28}>
        <p className="px-1 py-4 text-sm leading-relaxed text-muted-foreground">
          {t.doctor.empty.noHistoryDesc}
        </p>
      </SettingsSection>
    </div>
  );
}

function SettingsSection({
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card/80 shadow-card backdrop-blur-xl transition-colors hover:border-primary/20"
    >
      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-center gap-3 border-b border-border p-5">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary/10 text-secondary ring-1 ring-secondary/20">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-base font-bold text-foreground">{title}</h3>
      </div>
      <div className="divide-y divide-border px-5">{children}</div>
    </motion.div>
  );
}

function ToggleRow({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between py-4">
      <span className="text-sm text-foreground">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
