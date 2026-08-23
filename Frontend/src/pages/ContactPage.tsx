import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, Linkedin, Github, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export function ContactPage() {
  const { t } = useLanguage();

  const schema = z.object({
    fullName: z.string().min(1, t.contact.required),
    email: z.string().email(t.contact.invalidEmail),
    organization: z.string().optional(),
    subject: z.string().min(1, t.contact.required),
    message: z.string().min(1, t.contact.required),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', organization: '', subject: '', message: '' },
  });

  const onSubmit = async (_data: FormValues) => {
    await new Promise((r) => setTimeout(r, 900));
    reset();
    alert(t.contact.success);
  };

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border bg-mesh py-24">
        <div className="bg-medical-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        <div className="absolute -top-24 start-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-3xl animate-breathe" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary shadow-soft backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.nav.contact}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {t.contact.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-primary to-secondary" />
              <h2 className="font-display text-xl font-bold text-foreground">{t.contact.formTitle}</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.contact.fullName} error={errors.fullName?.message}>
                    <Input
                      placeholder={t.contact.fullNamePlaceholder}
                      {...register('fullName')}
                      className={cn('h-12', errors.fullName && 'border-danger focus-visible:ring-danger')}
                    />
                  </Field>
                  <Field label={t.contact.email} error={errors.email?.message}>
                    <Input
                      type="email"
                      placeholder={t.contact.emailPlaceholder}
                      {...register('email')}
                      className={cn('h-12', errors.email && 'border-danger focus-visible:ring-danger')}
                    />
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.contact.organization}>
                    <Input placeholder={t.contact.organizationPlaceholder} {...register('organization')} className="h-12" />
                  </Field>
                  <Field label={t.contact.subject} error={errors.subject?.message}>
                    <Input
                      placeholder={t.contact.subjectPlaceholder}
                      {...register('subject')}
                      className={cn('h-12', errors.subject && 'border-danger focus-visible:ring-danger')}
                    />
                  </Field>
                </div>
                <Field label={t.contact.message} error={errors.message?.message}>
                  <Textarea
                    rows={5}
                    placeholder={t.contact.messagePlaceholder}
                    {...register('message')}
                    className={cn(errors.message && 'border-danger focus-visible:ring-danger')}
                  />
                </Field>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="ripple h-12 w-full gap-2 bg-brand-gradient text-base font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      {t.contact.sending}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 rtl:rotate-180" />
                      {t.contact.send}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur-xl">
              <div className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-secondary to-primary" />
              <h2 className="font-display text-xl font-bold text-foreground">{t.contact.infoTitle}</h2>
              <ul className="mt-5 space-y-2.5">
                <ContactRow icon={Mail} label={t.contact.emailLabel} value="hello@glucoguide.ai" href="mailto:hello@glucoguide.ai" />
                <ContactRow icon={Phone} label={t.contact.phoneLabel} value="+1 (000) 000-0000" href="tel:+10000000000" />
                <ContactRow icon={Linkedin} label={t.contact.linkedinLabel} value="linkedin.com/company/glucoguide" href="#" />
                <ContactRow icon={Github} label={t.contact.githubLabel} value="github.com/glucoguide" href="#" />
              </ul>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 shadow-card backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-border p-5">
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">{t.contact.mapTitle}</h3>
                  <p className="text-xs text-muted-foreground">{t.contact.mapSubtitle}</p>
                </div>
                <MapPin className="h-5 w-5 text-secondary" />
              </div>
              <div className="relative aspect-[4/3] bg-medical-grid bg-accent/40">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary shadow-soft">
                      <MapPin className="h-7 w-7" />
                    </div>
                    <p className="text-sm font-medium">Google Maps</p>
                    <p className="text-xs">Placeholder</p>
                  </div>
                </div>
                <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary shadow-glow animate-pulse-ring" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 rounded-2xl border border-healthy/20 bg-healthy/5 p-4 shadow-soft"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-healthy" />
              <p className="text-sm text-foreground">{t.contact.success}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center gap-3 rounded-xl border border-transparent p-3 transition-all hover:border-border hover:bg-accent"
      >
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-all group-hover:scale-110 group-hover:bg-brand-gradient group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="truncate text-sm font-medium text-foreground">{value}</p>
        </div>
      </a>
    </li>
  );
}
