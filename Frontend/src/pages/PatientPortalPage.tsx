import {
  useEffect,
  useMemo,
  useState,
  forwardRef,
} from 'react';

import type {
  ElementType,
  InputHTMLAttributes,
} from 'react';

import { motion, AnimatePresence } from 'framer-motion';

import {
  useForm,
  Controller,
} from 'react-hook-form';

import {
  zodResolver,
} from '@hookform/resolvers/zod';

import { z } from 'zod';

import {
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  Brain,
  Activity,
  Check,
  User,
  Stethoscope,
  ClipboardList,
  AlertCircle,
  Upload,
  Image as ImageIcon,
  X,
} from 'lucide-react';

import { useLanguage } from '@/contexts/LanguageContext';
import { usePredict } from '@/hooks/useApi';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

import { toast } from 'sonner';

import { LoadingSequence } from '@/components/LoadingSequence';
import { PredictionResult } from '@/components/PredictionResult';

import { cn } from '@/lib/utils';

import type {
  PredictionRequest,
  PredictionResponse,
} from '@/types';


/* =========================================================
   Validation schema
   ========================================================= */

const requiredNum = (
  min: number,
  max: number,
  label: string,
) =>
  z
    .union([z.string(), z.number()])
    .refine(
      (v) =>
        v !== '' &&
        v !== undefined &&
        v !== null,
      {
        message: `${label} is required`,
      },
    )
    .transform((v) =>
      typeof v === 'string'
        ? parseFloat(v)
        : v,
    )
    .refine(
      (v) => !Number.isNaN(v),
      {
        message: `${label} must be a number`,
      },
    )
    .refine(
      (v) => v >= min,
      {
        message: `${label} must be at least ${min}`,
      },
    )
    .refine(
      (v) => v <= max,
      {
        message: `${label} must be at most ${max}`,
      },
    );


const schema = z.object({
  gender: z.enum(
    ['Male', 'Female'],
    {
      message: 'Please select a gender',
    },
  ),

  age: requiredNum(
    1,
    120,
    'Age',
  ).refine(
    (v) => Number.isInteger(v),
    {
      message: 'Age must be an integer',
    },
  ),

  height: requiredNum(
    80,
    250,
    'Height',
  ),

  weight: requiredNum(
    20,
    300,
    'Weight',
  ),

  hba1c: requiredNum(
    3,
    20,
    'HbA1c',
  ),

  glucose_fasting: requiredNum(
    30,
    600,
    'Fasting glucose',
  ),

  glucose_postprandial: requiredNum(
    30,
    800,
    'Postprandial glucose',
  ),

  cholesterol_total: requiredNum(
    50,
    600,
    'Total cholesterol',
  ),

  systolic_bp: requiredNum(
    60,
    260,
    'Systolic BP',
  ),

  insulin_level: requiredNum(
    0,
    200,
    'Insulin level',
  ),

  family_history_diabetes: z.boolean(),

  physically_active: z.boolean(),

  hypertension: z.boolean(),

  heart_disease: z.boolean(),

  previous_diabetes: z.boolean(),
});


type FormValues = z.input<typeof schema>;


/* =========================================================
   Steps
   ========================================================= */

const STEPS = [
  {
    id: 0,
    label: 'Patient Information',
    icon: User,
  },
  {
    id: 1,
    label: 'Clinical Measurements',
    icon: Activity,
  },
  {
    id: 2,
    label: 'Medical History',
    icon: ClipboardList,
  },
];


/* =========================================================
   Medical history checkboxes
   ========================================================= */

const CHECKBOXES: {
  key: keyof FormValues;
  label: string;
  icon: typeof HeartPulse;
  hint?: string;
}[] = [
  {
    key: 'family_history_diabetes',
    label: 'Family History of Diabetes',
    icon: HeartPulse,
  },

  {
    key: 'physically_active',
    label: 'Physically Active',
    icon: Activity,
    hint: '180 min/week if checked, 30 min/week if unchecked',
  },

  {
    key: 'hypertension',
    label: 'Hypertension',
    icon: ShieldCheck,
  },

  {
    key: 'heart_disease',
    label: 'Heart Disease',
    icon: HeartPulse,
  },

  {
    key: 'previous_diabetes',
    label: 'Previous Diabetes Diagnosis',
    icon: Stethoscope,
  },
];


/* =========================================================
   Clinical fields
   ========================================================= */

const CLINICAL_FIELDS = [
  {
    name: 'hba1c',
    label: 'HbA1c',
    unit: '%',
    normal: '< 5.7%',
    tooltip:
      'Glycated hemoglobin — average blood sugar over 2–3 months. Pre-diabetes: 5.7–6.4%. Diabetes: ≥ 6.5%.',
  },

  {
    name: 'glucose_fasting',
    label: 'Fasting Blood Glucose',
    unit: 'mg/dL',
    normal: '70–99 mg/dL',
    tooltip:
      'Blood sugar after ≥8h fasting. Pre-diabetes: 100–125. Diabetes: ≥ 126.',
  },

  {
    name: 'glucose_postprandial',
    label: 'Postprandial Blood Glucose',
    unit: 'mg/dL',
    normal: '< 140 mg/dL',
    tooltip:
      'Blood sugar 2h after a meal. Normal < 140. Diabetes ≥ 200.',
  },

  {
    name: 'cholesterol_total',
    label: 'Total Cholesterol',
    unit: 'mg/dL',
    normal: '< 200 mg/dL',
    tooltip:
      'Desirable < 200. Borderline 200–239. High ≥ 240.',
  },

  {
    name: 'systolic_bp',
    label: 'Systolic Blood Pressure',
    unit: 'mmHg',
    normal: '< 120 mmHg',
    tooltip:
      'Top number — pressure in arteries when the heart beats. Elevated ≥ 120, Stage 1 ≥ 130, Stage 2 ≥ 140.',
  },

  {
    name: 'insulin_level',
    label: 'Insulin Level',
    unit: 'µIU/mL',
    normal: '2–25 µIU/mL',
    tooltip:
      'Fasting insulin. High levels may indicate insulin resistance.',
  },
] as const;


/* =========================================================
   Page phases
   ========================================================= */

type Phase =
  | 'form'
  | 'loading'
  | 'result'
  | 'error';


type InputMode =
  | 'manual'
  | 'upload';


/* =========================================================
   Main page
   ========================================================= */

export function PatientPortalPage() {
  const { t } = useLanguage();

  useDocumentMeta({
    title:
      'Patient Portal — Diabetes Risk Assessment | GlucoGuide',
  });


  /* ---------- State ---------- */

  const [step, setStep] = useState(0);

  const [phase, setPhase] =
    useState<Phase>('form');

  const [result, setResult] =
    useState<PredictionResponse | null>(null);

  const [errorMsg, setErrorMsg] =
    useState('');

  const [triedNext, setTriedNext] =
    useState(false);

  const [inputMode, setInputMode] =
    useState<InputMode>('manual');

  const [uploadedImage, setUploadedImage] =
    useState<File | null>(null);

  const [imagePreview, setImagePreview] =
    useState<string | null>(null);

  /* ---------- OCR state ---------- */
  const [ocrLoading, setOcrLoading] =
    useState(false);

  const [ocrResults, setOcrResults] =
    useState<Record<string, number | null> | null>(null);

  const [ocrError, setOcrError] =
    useState('');


  /* ---------- Reset validation state ---------- */

  useEffect(() => {
    setTriedNext(false);
  }, [step]);


  /* ---------- Form ---------- */

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    control,
    reset,
    getValues,
    formState: {
      errors,
      touchedFields,
    },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),

    mode: 'all',

    defaultValues: {
      gender: undefined,

      age: '',
      height: '',
      weight: '',

      hba1c: '',
      glucose_fasting: '',
      glucose_postprandial: '',
      cholesterol_total: '',
      systolic_bp: '',
      insulin_level: '',

      family_history_diabetes: false,
      physically_active: false,
      hypertension: false,
      heart_disease: false,
      previous_diabetes: false,
    },
  });


  /* =========================================================
     BMI
     ========================================================= */

  const heightVal =
    watch('height');

  const weightVal =
    watch('weight');


  const bmi = useMemo(() => {
    const h =
      typeof heightVal === 'string'
        ? parseFloat(heightVal)
        : heightVal;

    const w =
      typeof weightVal === 'string'
        ? parseFloat(weightVal)
        : weightVal;

    if (
      !h ||
      !w ||
      h <= 0 ||
      Number.isNaN(h) ||
      Number.isNaN(w)
    ) {
      return null;
    }

    const meters = h / 100;

    return (
      Math.round(
        (w / (meters * meters)) * 100,
      ) / 100
    );
  }, [heightVal, weightVal]);


  const bmiCategory =
    useMemo(() => {
      if (bmi === null) {
        return null;
      }

      if (bmi < 18.5) {
        return {
          label: 'Underweight',
          tone: 'text-warning',
        };
      }

      if (bmi < 25) {
        return {
          label: 'Normal',
          tone: 'text-healthy',
        };
      }

      if (bmi < 30) {
        return {
          label: 'Overweight',
          tone: 'text-warning',
        };
      }

      return {
        label: 'Obese',
        tone: 'text-danger',
      };
    }, [bmi]);


  /* =========================================================
     Step validation
     ========================================================= */

  const stepFields: Record<
    number,
    (keyof FormValues)[]
  > = {
    0: [
      'gender',
      'age',
      'height',
      'weight',
    ],

    1: [
      'hba1c',
      'glucose_fasting',
      'glucose_postprandial',
      'cholesterol_total',
      'systolic_bp',
      'insulin_level',
    ],

    2: [
      'family_history_diabetes',
      'physically_active',
      'hypertension',
      'heart_disease',
      'previous_diabetes',
    ],
  };


  const fieldError = (
    field: keyof FormValues,
  ): string | undefined => {
    if (triedNext) {
      return errors[
        field
      ]?.message as string;
    }

    if (
      touchedFields[
        field
      ]
    ) {
      const value =
        getValues(field);

      if (
        value === '' ||
        value === undefined ||
        value === null
      ) {
        return errors[
          field
        ]?.message as string;
      }
    }

    return undefined;
  };


  const stepIsValid =
    stepFields[step].every(
      (field) => {
        if (errors[field]) {
          return false;
        }

        const value =
          getValues(field);

        if (
          typeof value === 'boolean'
        ) {
          return true;
        }

        return (
          value !== '' &&
          value !== undefined &&
          value !== null
        );
      },
    );


  /* =========================================================
     Navigation
     ========================================================= */

  const next = async () => {
    // Next is navigation ONLY. It can never call prediction.
    if (step >= STEPS.length - 1) {
      return;
    }

    setTriedNext(true);

    const valid = await trigger(stepFields[step]);

    if (!valid) {
      return;
    }

    setStep((current) =>
      Math.min(STEPS.length - 1, current + 1),
    );

    setTriedNext(false);
  };


  const back = () => {
    setStep(
      (current) =>
        Math.max(
          0,
          current - 1,
        ),
    );
  };


  /* =========================================================
     Build prediction payload
     ========================================================= */

  const buildPayload = (
    values: FormValues,
  ): PredictionRequest => {
    const num = (
      value: string | number,
    ) =>
      typeof value === 'string'
        ? parseFloat(value)
        : value;

    return {
      age: num(values.age),

      gender: values.gender,

      bmi: bmi ?? 0,

      hba1c: num(values.hba1c),

      glucose_fasting:
        num(values.glucose_fasting),

      glucose_postprandial:
        num(
          values.glucose_postprandial,
        ),

      cholesterol_total:
        num(
          values.cholesterol_total,
        ),

      systolic_bp:
        num(values.systolic_bp),

      family_history_diabetes:
        values.family_history_diabetes
          ? 1
          : 0,

      physical_activity_minutes_per_week:
        values.physically_active
          ? 180
          : 30,

      insulin_level:
        num(values.insulin_level),
    };
  };


  /* =========================================================
     Prediction
     ========================================================= */

  const predict =
    usePredict();


  /*
   * IMPORTANT:
   *
   * The form itself NEVER submits automatically.
   * Prediction is triggered ONLY by the Step 3 button below.
   *
   * Step 0 -> Next -> Step 1
   * Step 1 -> Next -> Step 2
   * Step 2 -> Analyze with AI -> Prediction
   */
  const handleFinalPrediction =
    handleSubmit(async (values: FormValues) => {
      // Extra hard guard: even if this handler is called accidentally,
      // prediction is impossible before Medical History (step 2).
      if (step !== 2) {
        return;
      }

      // Validate the Medical History step one final time.
      const finalValid = await trigger(stepFields[2]);

      if (!finalValid) {
        setTriedNext(true);
        return;
      }

      setPhase('loading');
      setErrorMsg('');

      try {
        const payload = buildPayload(values);

        // THIS is the only place that calls the prediction API.
        const response = await predict.mutate(payload);

        setResult(response);
        setPhase('result');

        toast.success('Analysis complete', {
          description:
            'Prediction results are ready to review.',
        });

        window.dispatchEvent(
          new Event('glucoguide:prediction-complete'),
        );
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Prediction request failed.';

        setErrorMsg(message);
        setPhase('error');

        toast.error('Analysis failed', {
          description: message,
        });
      }
    });

  /* =========================================================
     Reset
     ========================================================= */

  const resetAll = () => {
    reset();

    setResult(null);

    setErrorMsg('');

    setStep(0);

    setPhase('form');

    setInputMode('manual');

    setUploadedImage(null);

    setImagePreview(null);

    setOcrLoading(false);
    setOcrResults(null);
    setOcrError('');
    setTriedNext(false);
  };


  /* =========================================================
     Image upload
     ========================================================= */

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      toast.error(
        'Invalid file',
        {
          description:
            'Please select an image file.',
        },
      );

      return;
    }

    setUploadedImage(file);

    const previewUrl =
      URL.createObjectURL(file);

    setImagePreview(previewUrl);

    toast.success(
      'Image selected',
      {
        description:
          'The analysis image is ready.',
      },
    );
  };


  const removeUploadedImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(
        imagePreview,
      );
    }

    setUploadedImage(null);

    setImagePreview(null);
  };


  /* =========================================================
     OCR
     ========================================================= */

  const analyzeUploadedImage = async () => {
    if (!uploadedImage) {
      toast.error('No image selected', {
        description: 'Please choose a medical analysis image first.',
      });
      return;
    }

    setOcrLoading(true);
    setOcrError('');

    try {
      const formData = new FormData();
      formData.append('file', uploadedImage);

      const response = await fetch(
        'http://127.0.0.1:8000/ocr',
        {
          method: 'POST',
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.detail ||
            data?.error ||
            'OCR request failed.',
        );
      }

      const extracted = data?.lab_results ?? {};

      setOcrResults({
        glucose_fasting:
          extracted.glucose_fasting ?? null,
        glucose_postprandial:
          extracted.glucose_postprandial ?? null,
        cholesterol_total:
          extracted.cholesterol_total ?? null,
        hba1c:
          extracted.hba1c ?? null,
        insulin_level:
          extracted.insulin_level ?? null,
      });

      /*
       * Only values actually returned by OCR are written
       * into the existing manual form.
       *
       * Patient information, history, height, and weight
       * are intentionally NOT inferred from the image.
       */
      reset({
        ...getValues(),
        hba1c:
          extracted.hba1c != null
            ? String(extracted.hba1c)
            : getValues('hba1c'),
        glucose_fasting:
          extracted.glucose_fasting != null
            ? String(extracted.glucose_fasting)
            : getValues('glucose_fasting'),
        glucose_postprandial:
          extracted.glucose_postprandial != null
            ? String(extracted.glucose_postprandial)
            : getValues('glucose_postprandial'),
        cholesterol_total:
          extracted.cholesterol_total != null
            ? String(extracted.cholesterol_total)
            : getValues('cholesterol_total'),
        insulin_level:
          extracted.insulin_level != null
            ? String(extracted.insulin_level)
            : getValues('insulin_level'),
      });

      toast.success('Analysis image processed', {
        description:
          'Detected laboratory values were added to the form. Please complete the missing values.',
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'OCR request failed.';

      setOcrError(message);

      toast.error('OCR failed', {
        description: message,
      });
    } finally {
      setOcrLoading(false);
    }
  };

  const continueFromOcr = () => {
    setInputMode('manual');

    /*
     * Start the normal manual flow at the first step.
     * OCR values already filled into the form remain there.
     */
    setStep(0);

    setTriedNext(false);

    toast.info('Complete missing information', {
      description:
        'Review the detected lab values and enter anything that was not found in the image.',
    });
  };


  /* =========================================================
     Progress
     ========================================================= */

  const progress =
    ((step + 1) /
      STEPS.length) *
    100;


  /* =========================================================
     Loading
     ========================================================= */

  if (phase === 'loading') {
    return (
      <div className="relative overflow-hidden bg-mesh">
        <div className="bg-medical-grid absolute inset-0 opacity-40" />

        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <LoadingSequence active />
        </div>
      </div>
    );
  }


  /* =========================================================
     Result
     ========================================================= */

  if (
    phase === 'result' &&
    result
  ) {
    return (
      <div className="relative overflow-hidden bg-mesh">
        <div className="bg-medical-grid absolute inset-0 opacity-40" />

        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <PredictionResult
            result={result}
            onBack={() =>
              setPhase('form')
            }
            onReset={resetAll}
            onDownloadPdf={() =>
              window.print()
            }
          />
        </div>
      </div>
    );
  }


  /* =========================================================
     Error
     ========================================================= */

  if (phase === 'error') {
    return (
      <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-mesh px-4">
        <div className="bg-medical-grid absolute inset-0 opacity-40" />

        <motion.div
          initial={{
            opacity: 0,
            y: 24,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-danger/20 bg-card/80 p-8 text-center shadow-card backdrop-blur-xl"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-danger to-warning" />

          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-danger/10 text-danger shadow-soft">
            <AlertCircle className="h-8 w-8" />
          </div>

          <h2 className="mt-6 font-display text-2xl font-bold text-foreground">
            Analysis Failed
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The prediction service could not complete your request. Ensure the FastAPI backend is running and the{' '}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              /predict
            </code>{' '}
            endpoint is reachable.
          </p>

          <div className="mt-4 rounded-xl border border-border bg-muted/40 p-3 text-start">
            <p className="text-xs font-medium text-muted-foreground">
              Error details
            </p>

            <p className="mt-1 break-words font-mono text-xs text-danger">
              {errorMsg}
            </p>
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() =>
                setPhase('form')
              }
              className="ripple inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-all hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              Back to Form
            </button>

            <button
              onClick={resetAll}
              className="ripple inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float"
            >
              Start Over
            </button>
          </div>
        </motion.div>
      </div>
    );
  }


  /* =========================================================
     Main form
     ========================================================= */

  return (
    <div className="relative overflow-hidden bg-mesh">
      <div className="bg-medical-grid absolute inset-0 opacity-40" />

      <div className="absolute -top-24 start-1/3 h-72 w-72 rounded-full bg-secondary/15 blur-3xl animate-breathe" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">

        {/* =====================================================
            Header
            ===================================================== */}

        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/70 px-4 py-2 text-sm font-medium text-primary shadow-soft backdrop-blur-xl"
          >
            <HeartPulse className="h-4 w-4" />

            {t.patient.title}
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.05,
            }}
            className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          >
            {t.patient.title}
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
            className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {t.patient.subtitle}
          </motion.p>
        </div>


        {/* =====================================================
            Input mode selector
            ===================================================== */}

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card/70 p-2 shadow-soft backdrop-blur-xl">

            <button
              type="button"
              onClick={() =>
                setInputMode('manual')
              }
              className={cn(
                'flex min-h-[56px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all',
                inputMode === 'manual'
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'text-muted-foreground hover:bg-accent',
              )}
            >
              <ClipboardList className="h-4 w-4" />

              Enter Data Manually
            </button>


            <button
              type="button"
              onClick={() =>
                setInputMode('upload')
              }
              className={cn(
                'flex min-h-[56px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all',
                inputMode === 'upload'
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'text-muted-foreground hover:bg-accent',
              )}
            >
              <Upload className="h-4 w-4" />

              Upload Analysis
            </button>

          </div>
        </div>


        {/* =====================================================
            Upload mode
            ===================================================== */}

        {inputMode === 'upload' && (
          <div className="mx-auto mt-8 max-w-3xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-8 shadow-card backdrop-blur-xl">

              <div className="bg-dots absolute inset-0 opacity-30" />

              <div className="relative">

                <div className="mx-auto flex max-w-xl flex-col items-center text-center">

                  <div className="grid h-16 w-16 place-items-center rounded-3xl bg-primary/10 text-primary">
                    <ImageIcon className="h-8 w-8" />
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-foreground">
                    Upload Medical Analysis
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Upload an image of the patient's medical analysis and use it as an alternative to entering the values manually.
                  </p>


                  {!uploadedImage && (
                    <label
                      htmlFor="analysis-image"
                      className="mt-7 flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 px-6 py-10 transition-all hover:border-primary/60 hover:bg-primary/10"
                    >
                      <Upload className="h-8 w-8 text-primary" />

                      <span className="mt-3 text-sm font-semibold text-foreground">
                        Choose analysis image
                      </span>

                      <span className="mt-1 text-xs text-muted-foreground">
                        PNG, JPG, JPEG
                      </span>

                      <input
                        id="analysis-image"
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        className="hidden"
                        onChange={
                          handleImageUpload
                        }
                      />
                    </label>
                  )}


                  {uploadedImage &&
                    imagePreview && (
                      <div className="mt-7 w-full">

                        <div className="relative overflow-hidden rounded-2xl border border-border bg-muted/30">

                          <img
                            src={imagePreview}
                            alt="Uploaded medical analysis"
                            className="max-h-[500px] w-full object-contain"
                          />

                          <button
                            type="button"
                            onClick={
                              removeUploadedImage
                            }
                            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white transition-all hover:bg-black/80"
                            aria-label="Remove image"
                          >
                            <X className="h-4 w-4" />
                          </button>

                        </div>

                        <div className="mt-3 flex items-center justify-between rounded-xl border border-border bg-muted/30 px-4 py-3">

                          <div className="flex min-w-0 items-center gap-3">
                            <ImageIcon className="h-5 w-5 shrink-0 text-primary" />

                            <span className="truncate text-sm font-medium text-foreground">
                              {uploadedImage.name}
                            </span>
                          </div>

                          <span className="shrink-0 text-xs text-muted-foreground">
                            {(uploadedImage.size / 1024 / 1024).toFixed(2)} MB
                          </span>

                        </div>

                        <button
                          type="button"
                          onClick={analyzeUploadedImage}
                          disabled={ocrLoading}
                          className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105 disabled:pointer-events-none disabled:opacity-60"
                        >
                          <Sparkles className="h-4 w-4" />

                          {ocrLoading
                            ? 'Reading Analysis...'
                            : 'Analyze Uploaded Image'}
                        </button>

                        {ocrError && (
                          <div className="mt-4 rounded-xl border border-danger/20 bg-danger/5 p-4 text-start">
                            <p className="text-sm font-semibold text-danger">
                              OCR could not process the image
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {ocrError}
                            </p>
                          </div>
                        )}

                        {ocrResults && (
                          <div className="mt-5 rounded-2xl border border-primary/15 bg-primary/5 p-5 text-start">
                            <div className="flex items-start gap-3">
                              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-foreground">
                                  Detected Laboratory Values
                                </p>

                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                  Only values actually detected in the image are shown. Missing values will be entered manually.
                                </p>

                                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                                  {[
                                    ['HbA1c', ocrResults.hba1c, '%'],
                                    ['Fasting glucose', ocrResults.glucose_fasting, 'mg/dL'],
                                    ['Postprandial glucose', ocrResults.glucose_postprandial, 'mg/dL'],
                                    ['Total cholesterol', ocrResults.cholesterol_total, 'mg/dL'],
                                    ['Insulin level', ocrResults.insulin_level, 'µIU/mL'],
                                  ].map(([label, value, unit]) => (
                                    <div
                                      key={String(label)}
                                      className="rounded-xl border border-border bg-card px-3 py-2.5"
                                    >
                                      <p className="text-[11px] text-muted-foreground">
                                        {label}
                                      </p>
                                      <p className="mt-0.5 text-sm font-semibold text-foreground">
                                        {value != null
                                          ? `${value} ${unit}`
                                          : 'Not detected'}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                <button
                                  type="button"
                                  onClick={continueFromOcr}
                                  className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-card px-5 text-sm font-semibold text-primary transition-all hover:bg-primary/5"
                                >
                                  Continue & Complete Missing Data
                                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                      </div>
                    )}

                </div>
              </div>
            </div>
          </div>
        )}


        {/* =====================================================
            Manual mode
            ===================================================== */}

        {inputMode === 'manual' && (
          <>
            {/* Stepper */}

            <div className="mx-auto mt-12 max-w-3xl">

              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">
                  {t.patient.step} {step + 1} {t.patient.of} {STEPS.length}
                </span>

                <span className="font-semibold text-primary">
                  {Math.round(progress)}%
                </span>
              </div>


              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted shadow-inner-glow">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: `${progress}%`,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                />
              </div>


              <div className="mt-4 grid grid-cols-3 gap-2">

                {STEPS.map(
                  (item, index) => {
                    const Icon =
                      item.icon;

                    const active =
                      index === step;

                    const done =
                      index < step;

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() =>
                          index <= step &&
                          setStep(index)
                        }
                        className={cn(
                          'group flex items-center justify-center gap-2 rounded-xl border px-2 py-2.5 text-xs font-medium transition-all',

                          active
                            ? 'border-primary bg-primary/10 text-primary shadow-soft'
                            : done
                              ? 'border-healthy/30 bg-healthy/5 text-healthy'
                              : 'border-border bg-card text-muted-foreground',
                        )}
                      >
                        {done ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Icon className="h-3.5 w-3.5" />
                        )}

                        <span className="hidden sm:inline">
                          {item.label}
                        </span>
                      </button>
                    );
                  },
                )}

              </div>
            </div>


            {/* =================================================
                Form
                ================================================= */}

            <form
              onSubmit={(event) => {
                // Prevent browser/Enter-key implicit submission.
                // Navigation and prediction are controlled explicitly below.
                event.preventDefault();
              }}
              className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-5"
            >

              {/* Main form card */}

              <div className="lg:col-span-3">

                <div className="relative flex min-h-[420px] flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-7 shadow-card backdrop-blur-xl sm:p-8">

                  <div className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-primary to-secondary" />

                  <div className="bg-dots absolute inset-0 opacity-30" />


                  <AnimatePresence mode="wait">

                    <motion.div
                      key={step}
                      initial={{
                        opacity: 0,
                        x: 24,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      exit={{
                        opacity: 0,
                        x: -24,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: [
                          0.22,
                          1,
                          0.36,
                          1,
                        ],
                      }}
                      className="relative flex-1"
                    >

                      {/* =================================================
                          STEP 1
                          ================================================= */}

                      {step === 0 && (
                        <div className="space-y-5">

                          <StepTitle
                            icon={User}
                            title="Patient Information"
                            subtitle="Basic demographic and body measurements."
                          />


                          {/* Gender */}

                          <div className="space-y-1.5">

                            <label className="text-sm font-medium text-foreground">
                              Gender
                            </label>

                            <Controller
                              control={control}
                              name="gender"
                              render={({
                                field,
                              }) => (
                                <div className="grid grid-cols-2 gap-3">

                                  {(
                                    [
                                      'Male',
                                      'Female',
                                    ] as const
                                  ).map(
                                    (
                                      gender,
                                    ) => (
                                      <button
                                        key={
                                          gender
                                        }
                                        type="button"
                                        onClick={() =>
                                          field.onChange(
                                            gender,
                                          )
                                        }
                                        className={cn(
                                          'flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-all',

                                          field.value ===
                                            gender
                                            ? 'border-primary bg-primary/10 text-primary shadow-soft'
                                            : 'border-border bg-background/60 text-muted-foreground hover:bg-accent',
                                        )}
                                      >

                                        {gender ===
                                        'Male' ? (
                                          <User className="h-4 w-4" />
                                        ) : (
                                          <HeartPulse className="h-4 w-4" />
                                        )}

                                        {
                                          gender
                                        }

                                      </button>
                                    ),
                                  )}

                                </div>
                              )}
                            />

                            {fieldError(
                              'gender',
                            ) && (
                              <p className="text-xs text-danger">
                                {fieldError(
                                  'gender',
                                )}
                              </p>
                            )}

                          </div>


                          {/* Age / Height / Weight */}

                          <div className="grid gap-5 sm:grid-cols-3">

                            <NumberField
                              id="age"
                              label="Age"
                              unit="yrs"
                              error={fieldError(
                                'age',
                              )}
                              {...register(
                                'age',
                              )}
                            />

                            <NumberField
                              id="height"
                              label="Height"
                              unit="cm"
                              error={fieldError(
                                'height',
                              )}
                              {...register(
                                'height',
                              )}
                            />

                            <NumberField
                              id="weight"
                              label="Weight"
                              unit="kg"
                              error={fieldError(
                                'weight',
                              )}
                              {...register(
                                'weight',
                              )}
                            />

                          </div>


                          {/* BMI */}

                          <div className="space-y-1.5">

                            <label className="text-sm font-medium text-muted-foreground">
                              BMI (auto-calculated)
                            </label>

                            <div className="relative flex h-12 items-center justify-between rounded-xl border border-border bg-muted/30 px-4">

                              <span
                                className={cn(
                                  'font-display text-lg font-bold tabular-nums',

                                  bmi !== null
                                    ? 'text-foreground'
                                    : 'text-muted-foreground/50',
                                )}
                              >
                                {bmi !== null
                                  ? bmi.toFixed(
                                      2,
                                    )
                                  : '—'}

                                {bmi !==
                                  null && (
                                  <span className="ms-1 text-xs font-medium text-muted-foreground">
                                    kg/m²
                                  </span>
                                )}
                              </span>


                              {bmiCategory && (
                                <span
                                  className={cn(
                                    'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                                    bmiCategory.tone,
                                    'bg-current/10',
                                  )}
                                >

                                  <span
                                    className={cn(
                                      'h-1.5 w-1.5 rounded-full',
                                      bmiCategory.tone.replace(
                                        'text-',
                                        'bg-',
                                      ),
                                    )}
                                  />

                                  {
                                    bmiCategory.label
                                  }

                                </span>
                              )}

                            </div>

                            <p className="text-[11px] text-muted-foreground">
                              Calculated as weight / (height in m)² — updates automatically.
                            </p>

                          </div>

                        </div>
                      )}


                      {/* =================================================
                          STEP 2
                          ================================================= */}

                      {step === 1 && (
                        <div className="space-y-5">

                          <StepTitle
                            icon={Activity}
                            title="Clinical Measurements"
                            subtitle="Lab values and vitals with reference ranges."
                          />

                          <div className="grid gap-5 sm:grid-cols-2">

                            {CLINICAL_FIELDS.map(
                              (field) => (
                                <ClinicalField
                                  key={
                                    field.name
                                  }
                                  id={
                                    field.name
                                  }
                                  label={
                                    field.label
                                  }
                                  unit={
                                    field.unit
                                  }
                                  normalRange={
                                    field.normal
                                  }
                                  tooltip={
                                    field.tooltip
                                  }
                                  error={fieldError(
                                    field.name as keyof FormValues,
                                  )}
                                  {...register(
                                    field.name,
                                  )}
                                />
                              ),
                            )}

                          </div>

                        </div>
                      )}


                      {/* =================================================
                          STEP 3
                          ================================================= */}

                      {step === 2 && (
                        <div className="space-y-5">

                          <StepTitle
                            icon={
                              ClipboardList
                            }
                            title="Medical History"
                            subtitle="Check all conditions that apply to the patient."
                          />


                          <div className="space-y-3">

                            {CHECKBOXES.map(
                              (item) => (
                                <Controller
                                  key={
                                    item.key
                                  }
                                  control={
                                    control
                                  }
                                  name={
                                    item.key
                                  }
                                  render={({
                                    field,
                                  }) => {

                                    const Icon =
                                      item.icon;

                                    return (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          field.onChange(
                                            !field.value,
                                          )
                                        }
                                        className={cn(
                                          'group flex w-full items-center gap-4 rounded-2xl border p-4 text-start transition-all',

                                          field.value
                                            ? 'border-primary bg-primary/5 shadow-soft'
                                            : 'border-border bg-background/50 hover:bg-accent',
                                        )}
                                      >

                                        <div
                                          className={cn(
                                            'grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition-all',

                                            field.value
                                              ? 'border-primary bg-brand-gradient text-primary-foreground'
                                              : 'border-muted-foreground/40 text-transparent',
                                          )}
                                        >
                                          <Check className="h-4 w-4" />
                                        </div>


                                        <div
                                          className={cn(
                                            'grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors',

                                            field.value
                                              ? 'bg-primary/10 text-primary'
                                              : 'bg-muted text-muted-foreground',
                                          )}
                                        >
                                          <Icon className="h-5 w-5" />
                                        </div>


                                        <div className="min-w-0 flex-1">

                                          <p className="text-sm font-semibold text-foreground">
                                            {
                                              item.label
                                            }
                                          </p>

                                          {item.hint && (
                                            <p className="text-xs text-muted-foreground">
                                              {
                                                item.hint
                                              }
                                            </p>
                                          )}

                                        </div>

                                      </button>
                                    );
                                  }}
                                />
                              ),
                            )}

                          </div>

                        </div>
                      )}

                    </motion.div>

                  </AnimatePresence>


                  {/* =================================================
                      Navigation
                      ================================================= */}

                  <div className="relative mt-6 flex items-center justify-between border-t border-border pt-5">

                    <button
                      type="button"
                      onClick={back}
                      disabled={
                        step === 0
                      }
                      className="ripple inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-all hover:bg-accent disabled:opacity-40"
                    >
                      <ArrowLeft className="h-4 w-4 rtl:rotate-180" />

                      {t.common.previous}
                    </button>


                    {step ===
                    STEPS.length -
                      1 ? (
                      <button
                        type="button"
                        onClick={handleFinalPrediction}
                        disabled={phase === 'loading'}
                        className="ripple group inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Sparkles className="h-4 w-4" />

                        Analyze with AI
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={
                          next
                        }
                        disabled={
                          !stepIsValid
                        }
                        className="ripple group inline-flex h-11 items-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:shadow-float hover:brightness-105 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {t.common.next}

                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                      </button>
                    )}

                  </div>

                </div>

              </div>


              {/* =====================================================
                  Side panel
                  ===================================================== */}

              <div className="space-y-6 lg:col-span-2">

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.15,
                  }}
                  className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-brand-gradient p-6 text-white shadow-glow"
                >

                  <div className="bg-medical-grid absolute inset-0 opacity-20" />

                  <div className="absolute -top-10 -end-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative">

                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur-xl">
                      <Brain className="h-6 w-6" />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold">
                      {t.patient.infoTitle}
                    </h3>

                    <ul className="mt-4 space-y-2.5">

                      {t.patient.infoPoints.map(
                        (
                          point,
                          index,
                        ) => (
                          <li
                            key={
                              index
                            }
                            className="flex items-start gap-2 text-sm text-white/90"
                          >
                            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-white" />

                            {point}
                          </li>
                        ),
                      )}

                    </ul>

                  </div>

                </motion.div>

              </div>

            </form>
          </>
        )}

      </div>
    </div>
  );
}


/* =========================================================
   Step title
   ========================================================= */

function StepTitle({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: ElementType;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">

      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-gradient text-primary-foreground shadow-glow">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          {title}
        </h2>

        <p className="text-xs text-muted-foreground">
          {subtitle}
        </p>
      </div>

    </div>
  );
}


/* =========================================================
   Number field
   ========================================================= */

const NumberField =
  forwardRef<
    HTMLInputElement,
    {
      id: string;
      label: string;
      unit: string;
      error?: string;
    } & InputHTMLAttributes<HTMLInputElement>
  >(
    function NumberField(
      {
        id,
        label,
        unit,
        error,
        ...props
      },
      ref,
    ) {
      return (
        <div className="space-y-1.5">

          <label
            htmlFor={id}
            className="text-sm font-medium text-foreground"
          >
            {label}
          </label>


          <div
            className={cn(
              'group relative flex items-center rounded-xl border bg-background/60 transition-all focus-within:shadow-soft',

              error
                ? 'border-danger focus-within:ring-2 focus-within:ring-danger/20'
                : 'border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20',
            )}
          >

            <input
              ref={ref}
              id={id}
              inputMode="decimal"
              className="h-12 w-full border-0 bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              {...props}
            />


            <span className="pointer-events-none absolute end-3 text-xs font-medium text-muted-foreground">
              {unit}
            </span>

          </div>


          {error && (
            <p className="text-xs text-danger">
              {error}
            </p>
          )}

        </div>
      );
    },
  );

NumberField.displayName =
  'NumberField';
  /* =========================================================
   Clinical field
   ========================================================= */

const ClinicalField =
  forwardRef<
    HTMLInputElement,
    {
      id: string;
      label: string;
      unit: string;
      normalRange: string;
      tooltip?: string;
      error?: string;
    } & InputHTMLAttributes<HTMLInputElement>
  >(
    function ClinicalField(
      {
        id,
        label,
        unit,
        normalRange,
        tooltip,
        error,
        ...props
      },
      ref,
    ) {
      return (
        <div className="space-y-1.5">

          {/* Label */}
          <div className="flex items-center justify-between gap-2">

            <label
              htmlFor={id}
              className="text-sm font-medium text-foreground"
            >
              {label}
            </label>

            <span className="text-[11px] font-medium text-muted-foreground">
              Normal: {normalRange}
            </span>

          </div>


          {/* Input */}
          <div
            className={cn(
              'group relative flex items-center rounded-xl border bg-background/60 transition-all focus-within:shadow-soft',

              error
                ? 'border-danger focus-within:ring-2 focus-within:ring-danger/20'
                : 'border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20',
            )}
          >

            <input
              ref={ref}
              id={id}
              type="number"
              inputMode="decimal"
              step="any"
              className="h-12 w-full border-0 bg-transparent px-4 pe-20 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              {...props}
            />

            <span className="pointer-events-none absolute end-3 text-xs font-medium text-muted-foreground">
              {unit}
            </span>

          </div>


          {/* Error */}
          {error && (
            <p className="text-xs text-danger">
              {error}
            </p>
          )}


          {/* Tooltip / explanation */}
          {tooltip && !error && (
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {tooltip}
            </p>
          )}

        </div>
      );
    },
  );

ClinicalField.displayName =
  'ClinicalField';