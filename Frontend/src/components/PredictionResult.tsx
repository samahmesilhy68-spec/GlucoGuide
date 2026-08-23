import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, FileDown, AlertTriangle, ShieldCheck, Activity, Stethoscope, Lightbulb, Bot } from 'lucide-react';
import { PREDICTION_COMPLETE_EVENT } from '@/components/AiChatButton';
import { GaugeChart } from '@/components/GaugeChart';
import { cn } from '@/lib/utils';
import type { PredictionResponse } from '@/types';

interface PredictionResultProps {
  result: PredictionResponse;
  onBack: () => void;
  onReset: () => void;
  onDownloadPdf: () => void;
}

function riskTone(risk?: string): 'healthy' | 'warning' | 'danger' {
  const r = (risk ?? '').toLowerCase();

  if (r.includes('low')) return 'healthy';
  if (r.includes('mod') || r.includes('med')) return 'warning';
  return 'danger';
}

function predictionTone(pred?: string): {
  text: string;
  bg: string;
  ring: string;
  icon: typeof AlertTriangle;
} {
  const p = (pred ?? '').toLowerCase();

  if (p.includes('type 2')) {
    return {
      text: 'text-danger',
      bg: 'bg-danger/10',
      ring: 'ring-danger/20',
      icon: AlertTriangle,
    };
  }

  if (p.includes('type 1')) {
    return {
      text: 'text-primary',
      bg: 'bg-primary/10',
      ring: 'ring-primary/20',
      icon: AlertTriangle,
    };
  }

  if (p.includes('gestational')) {
    return {
      text: 'text-orange',
      bg: 'bg-orange/10',
      ring: 'ring-orange/20',
      icon: AlertTriangle,
    };
  }

  if (p.includes('pre')) {
    return {
      text: 'text-warning',
      bg: 'bg-warning/10',
      ring: 'ring-warning/20',
      icon: AlertTriangle,
    };
  }

  return {
    text: 'text-healthy',
    bg: 'bg-healthy/10',
    ring: 'ring-healthy/20',
    icon: ShieldCheck,
  };
}

/** توليد شرح طبي احترافي بديل في حالة غيابه من الـ API */
function getFallbackExplanation(prediction?: string, riskLevel?: string): string {
  const p = (prediction ?? '').toLowerCase();
  
  if (p.includes('type 2')) {
    return 'The Machine Learning evaluation indicates key glycemic indicators aligned with Type 2 Diabetes. This is typically driven by insulin resistance, elevated fasting glucose, or sustained higher HbA1c levels.';
  }
  if (p.includes('pre')) {
    return 'The analysis places blood glucose levels within the Pre-Diabetes threshold. Early intervention through active lifestyle adjustments and dietary monitoring can prevent further progression.';
  }
  if (p.includes('type 1')) {
    return 'The model detected persistent hyperglycemia markers characteristic of Type 1 Diabetes, suggesting reduced or absent autoimmune insulin secretion.';
  }
  if (p.includes('gestational')) {
    return 'Glucose readings indicate Gestational Diabetes markers. Targeted carbohydrate control and localized glucose tracking are recommended during pregnancy.';
  }
  
  if (riskLevel?.toLowerCase().includes('low') || p.includes('no diabetes')) {
    return 'Biometric parameters and glycemic markers are within optimal ranges, reflecting low risk of diabetes indicators.';
  }

  return 'Comprehensive analysis evaluates glycemic indices and patient demographic risk profiles to deliver this prediction score.';
}

/** توليد توصية طبية بديلة في حالة غيابها من الـ API */
function getFallbackRecommendation(prediction?: string): string {
  const p = (prediction ?? '').toLowerCase();

  if (p.includes('no diabetes')) {
    return 'Maintain a balanced nutritious diet, sustain routine daily physical exercise, and perform regular yearly blood screenings.';
  }

  return 'Schedule an appointment with a primary care physician or endocrinologist for confirmation testing (HbA1c/OGTT) and personalized clinical guidance.';
}

export function PredictionResult({
  result,
  onBack,
  onReset,
  onDownloadPdf,
}: PredictionResultProps) {

  console.log('Prediction Result:', result);

  const tone = riskTone(result?.risk_level);
  const predTone = predictionTone(result?.prediction);
  const PredIcon = predTone.icon;
  const confidence = Math.round((result?.confidence ?? 0) * 100) / 100;

  // استخراج النواقص مع دعم المسميات المختلفة للـ API
  const rawExplanation = 
    result?.explanation || 
    (result as unknown as Record<string, string>)?.medical_explanation || 
    (result as unknown as Record<string, string>)?.analysis_explanation;

  const rawRecommendation = 
    result?.recommendation || 
    (result as unknown as Record<string, string>)?.medical_recommendation;

  const finalExplanation = 
    rawExplanation && rawExplanation !== 'No explanation available.' 
      ? rawExplanation 
      : getFallbackExplanation(result?.prediction, result?.risk_level);

  const finalRecommendation = 
    rawRecommendation && rawRecommendation !== 'Consult your physician.' && rawRecommendation !== 'No recommendation available.'
      ? rawRecommendation 
      : getFallbackRecommendation(result?.prediction);

  const goToAiChat = () => {
    window.dispatchEvent(new Event(PREDICTION_COMPLETE_EVENT));
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-healthy/20 bg-healthy/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-healthy">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-healthy opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-healthy" />
          </span>
          Analysis Complete
        </span>
        <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          AI Medical Report
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Gauge + prediction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-card backdrop-blur-xl lg:col-span-1"
        >
          <div className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-primary to-secondary" />
          <div className="flex flex-col items-center">
            <GaugeChart value={confidence} label="Model Confidence" sublabel=" " tone={tone === 'danger' ? 'danger' : tone === 'warning' ? 'warning' : 'primary'} />
            <div className={cn('mt-6 flex w-full items-center gap-3 rounded-2xl p-4 ring-1', predTone.bg, predTone.ring)}>
              <div className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl', predTone.bg, predTone.text)}>
                <PredIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Prediction</p>
                <p className={cn('truncate font-display text-lg font-bold', predTone.text)}>{result.prediction ?? 'Unknown'}</p>
              </div>
            </div>
            <div className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-muted/40 p-4">
              <div className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl', tone === 'healthy' ? 'bg-healthy/10 text-healthy' : tone === 'warning' ? 'bg-warning/10 text-warning' : 'bg-danger/10 text-danger')}>
                <Activity className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Risk Level</p>
                <p className="truncate font-display text-lg font-bold text-foreground">{result.risk_level ?? 'Unknown'}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Explanation + recommendation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="space-y-6 lg:col-span-2"
        >
          <ResultCard icon={Stethoscope} title="Medical Explanation" text={finalExplanation} tone="primary" delay={0.2} />
          <ResultCard icon={Lightbulb} title="Recommendation" text={finalRecommendation} tone="secondary" delay={0.28} />

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onReset}
              className="ripple group inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5" />
              Make Another Prediction
            </button>
            <button
              onClick={goToAiChat}
              className="ripple group inline-flex h-12 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105"
            >
              <Bot className="h-4 w-4" />
              Go to AI Chat
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </button>
            <button
              onClick={onBack}
              className="ripple inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent"
            >
              <RotateCcw className="h-4 w-4" />
              Back
            </button>
            <button
              onClick={onDownloadPdf}
              className="ripple inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground shadow-soft transition-all hover:bg-accent"
            >
              <FileDown className="h-4 w-4" />
              Download PDF
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ResultCard({
  icon: Icon,
  title,
  text,
  tone,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
  tone: 'primary' | 'secondary';
  delay: number;
}) {
  const tones = {
    primary: { bg: 'bg-primary/10', text: 'text-primary', bar: 'from-primary to-secondary' },
    secondary: { bg: 'bg-secondary/10', text: 'text-secondary', bar: 'from-secondary to-primary' },
  };
  const t = tones[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="group relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-7 shadow-card backdrop-blur-xl transition-colors hover:border-primary/20 hover:shadow-glow"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.7, delay }}
        className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r ${t.bar}`}
      />
      <div className="flex items-start gap-4">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${t.bg} ${t.text} transition-transform duration-500 group-hover:scale-110`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}