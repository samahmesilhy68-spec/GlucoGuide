import type { Language } from '@/types';

export const translations = {
  en: {
    // Brand
    brand: 'GlucoGuide',
    tagline: 'AI-Based Diabetes Prediction & Classification using Machine Learning',

    // Nav
    nav: {
      home: 'Home',
      about: 'About',
      contact: 'Contact',
      doctorPortal: 'Doctor Portal',
      patientPortal: 'Patient Portal',
    },

    // Common
    common: {
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      viewAll: 'View All',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      analyzing: 'Analyzing',
      analyze: 'Analyze',
      language: 'Language',
      theme: 'Theme',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
    },

    // Hero
    hero: {
      subtitle: 'AI-Based Diabetes Prediction & Classification',
      description:
        'Empowering healthcare professionals with AI-driven diabetes prediction, intelligent patient assessment and evidence-based recommendations.',
      doctorPortal: 'Doctor Portal',
      patientPortal: 'Patient Portal',
      trustedBy: 'Trusted by leading healthcare institutions',
      badge: 'Powered by XGBoost Machine Learning',

    },

    // Features
    features: {
      title: 'A complete clinical intelligence platform',
      subtitle:
        'Everything healthcare professionals need to predict, classify, and manage diabetes with confidence.',
      items: [
        {
          icon: 'Brain',
          title: 'AI Diabetes Prediction',
          description:
            'Advanced machine learning models predict diabetes risk from clinical and lifestyle indicators with measurable confidence.',
        },
        {
          icon: 'Layers',
          title: 'Diabetes Classification',
          description:
            'Classify predicted cases into Type 1, Type 2, or Gestational diabetes using supervised learning pipelines.',
        },
        {
          icon: 'FileText',
          title: 'Medical Reports',
          description:
            'Generate structured, exportable medical reports summarizing risk, classification, and recommended actions.',
        },
        {
          icon: 'History',
          title: 'Patient History',
          description:
            'Maintain longitudinal patient records to track glucose, HbA1c, and risk trends over time.',
        },
        {
          icon: 'LayoutDashboard',
          title: 'Doctor Dashboard',
          description:
            'A unified workspace to monitor patients, review cases, and act on insights at a glance.',
        },
        {
          icon: 'Stethoscope',
          title: 'Clinical Decision Support',
          description:
            'Surface evidence-based recommendations that support, not replace, the clinician\u2019s judgment.',
        },
        {
          icon: 'ShieldCheck',
          title: 'Evidence-Based Recommendations',
          description:
            'Every suggestion is grounded in clinical guidelines and explainable model output.',
        },
        {
          icon: 'Lock',
          title: 'Secure Medical Data',
          description:
            'Role-based access and encrypted storage keep sensitive patient data protected at every layer.',
        },
      ],
    },

    // About
    about: {
      title: 'About GlucoGuide',
      subtitle:
        'A clinically-aware AI platform built to support diabetes prevention, classification, and care.',
      missionTitle: 'Our Mission',
      missionText:
        'To democratize early diabetes detection by giving every clinician an AI assistant that predicts risk accurately, classifies disease intelligently, and recommends actions grounded in evidence.',
      visionTitle: 'Our Vision',
      visionText:
        'A future where no diabetes case goes undetected \u2014 where AI and clinicians work together to deliver proactive, personalized, and preventive care at scale.',
      objectivesTitle: 'Objectives',
      objectives: [
        'Reduce time-to-diagnosis for diabetes through automated risk prediction.',
        'Improve classification accuracy across Type 1, Type 2, and Gestational diabetes.',
        'Support clinicians with explainable, evidence-based recommendations.',
        'Enable longitudinal patient monitoring and trend analysis.',
        'Lay the foundation for retrieval-augmented clinical guidance.',
      ],
      pipelineTitle: 'Machine Learning Pipeline',
      pipelineSubtitle:
        'From raw clinical data to a validated prediction, the pipeline is engineered for reliability and clinical interpretability.',
      pipelineSteps: [
        {
          title: 'Data Collection',
          description:
            'Clinical, laboratory, and lifestyle indicators are gathered and normalized into a structured feature set.',
        },
        {
          title: 'Preprocessing',
          description:
            'Missing values are imputed, features are scaled, and categorical variables are encoded for model consumption.',
        },
        {
          title: 'Feature Engineering',
          description:
            'Domain-informed features such as HbA1c bands and BMI categories improve signal quality.',
        },
        {
          title: 'XGBoost Training',
          description:
            'A gradient-boosted ensemble is trained and validated to deliver robust, accurate predictions.',
        },
        {
          title: 'Prediction & Classification',
          description:
            'The model outputs diabetes risk and classifies cases into the appropriate diabetes category.',
        },
        {
          title: 'Clinical Output',
          description:
            'Results are translated into a structured, clinician-readable report with recommendations.',
        },
      ],
      xgboostTitle: 'Why XGBoost',
      xgboostText:
        'XGBoost is a gradient-boosted decision tree algorithm chosen for its strong performance on tabular clinical data, built-in handling of missing values, and interpretable feature importance \u2014 all critical for medical decision support.',
      xgboostPoints: [
        'High accuracy on structured clinical datasets',
        'Robust to missing and imbalanced data',
        'Feature importance for clinical explainability',
        'Fast inference suitable for point-of-care use',
      ],
      ragTitle: 'Future RAG Integration',
      ragText:
        'We are building retrieval-augmented generation (RAG) capabilities so the platform can reason over up-to-date clinical guidelines, research, and the patient\u2019s own history before producing recommendations.',
      ragPoints: [
        'Grounded answers from trusted clinical sources',
        'Citations for every recommendation',
        'Context-aware to each patient case',
        'Continuously updated knowledge base',
      ],
      cdsTitle: 'Clinical Decision Support',
      cdsText:
        'GlucoGuide is designed as a decision-support layer \u2014 it never replaces the clinician. Every prediction is paired with explainable signals and evidence-based next steps the physician can accept, modify, or override.',
      nutritionTitle: 'Nutrition Recommendation System',
      nutritionText:
        'On the roadmap is a nutrition recommendation engine that translates a patient\u2019s risk profile and classification into practical, culturally-aware dietary guidance to support long-term management.',
      nutritionPoints: [
        'Personalized meal patterns by risk profile',
        'Carbohydrate and glycemic load awareness',
        'Culturally adapted food suggestions',
        'Integrated with patient monitoring history',
      ],
    },

    // Contact
    contact: {
      title: 'Get in touch',
      subtitle:
        'Questions about deployment, integration, or a clinical pilot? Our team is ready to help.',
      formTitle: 'Send us a message',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Dr. Jane Smith',
      email: 'Email',
      emailPlaceholder: 'you@hospital.com',
      organization: 'Organization',
      organizationPlaceholder: 'Hospital or clinic name',
      subject: 'Subject',
      subjectPlaceholder: 'How can we help?',
      message: 'Message',
      messagePlaceholder: 'Tell us a little about your needs...',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent. We\u2019ll be in touch shortly.',
      invalidEmail: 'Please enter a valid email address.',
      required: 'This field is required.',
      infoTitle: 'Contact Information',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      mapTitle: 'Find us',
      mapSubtitle: 'Our headquarters and research lab',
    },

    // Doctor portal
    doctor: {
      title: 'Doctor Portal',
      welcome: 'Welcome back, Doctor',
      nav: {
        dashboard: 'Dashboard',
        patients: 'Patients',
        reports: 'Reports',
        analytics: 'Analytics',
        history: 'History',
        settings: 'Settings',
      },
      cards: {
        totalPatients: 'Total Patients',
        positiveCases: 'Positive Cases',
        negativeCases: 'Negative Cases',
        highRisk: 'High Risk Patients',
        needsAttention: 'Needs attention',
      },
      recentPatients: 'Recent Patients',
      recentPatientsSubtitle: 'Latest assessments across your patient panel',
      table: {
        patientId: 'Patient ID',
        prediction: 'Prediction',
        confidence: 'Confidence',
        date: 'Date',
        status: 'Status',
        risk: 'Risk',
        actions: 'Actions',
        allRisks: 'All risks',
        allPredictions: 'All predictions',
        allStatuses: 'All statuses',
        healthy: 'Healthy',
        warning: 'Warning',
        highRisk: 'High Risk',
        noDiabetes: 'No Diabetes',
        preDiabetes: 'Pre-Diabetes',
        gestational: 'Gestational Diabetes',
        type1: 'Type 1 Diabetes',
        type2: 'Type 2 Diabetes',
        notPredicted: 'Not Predicted Yet',
        finalized: 'Finalized',
        draft: 'Draft',
        statusPending: 'Pending Review',
        noData: 'No patient data available.',
        noResults: 'No patients match your filters.',
        placeholder: '--',
      },
      toolbar: {
        search: 'Search patients',
        filter: 'Filter',
        refresh: 'Refresh',
        exportPdf: 'Export PDF',
        disabledHint: 'Available once backend data is connected.',
      },
      empty: {
        noPatients: 'No patient records.',
        noPatientsDesc: 'Patient records will appear here once the backend is connected.',
        noReports: 'No reports generated.',
        noReportsDesc: 'Generated clinical reports will appear here once the backend is connected.',
        noAnalytics: 'No analytics available yet.',
        noAnalyticsDesc: 'Analytics will populate here once patient data is available.',
        noHistory: 'No patient history available.',
        noHistoryDesc: 'Longitudinal records will appear here once patients are monitored.',
        backendPending: 'Awaiting backend connection',
      },
      patientsTitle: 'Patient Management',
      patientsSubtitle: 'View, filter, and triage your full patient panel.',
      reportsTitle: 'Medical Reports',
      reportsSubtitle: 'Generated clinical reports from recent assessments.',
      reportName: 'Report',
      reportDate: 'Date',
      reportType: 'Type',
      reportStatus: 'Status',
      reportRisk: 'Risk',
      statusFinalized: 'Finalized',
      statusPending: 'Pending Review',
      statusDraft: 'Draft',
      typePrediction: 'Prediction',
      typeClassification: 'Classification',
      typeFollowup: 'Follow-up',
      analyticsTitle: 'Analytics',
      analyticsSubtitle: 'Population-level insights across your patient panel.',
      riskDistribution: 'Risk Distribution',
      predictionBreakdown: 'Prediction Breakdown',
      glucoseTrend: 'Average Glucose Trend',
      hba1cTrend: 'HbA1c Distribution',
      historyTitle: 'Patient History',
      historySubtitle: 'Longitudinal records for your monitored patients.',
      settingsTitle: 'Settings',
      settingsSubtitle: 'Configure your workspace and notification preferences.',
      notifications: 'Notifications',
      highRiskAlerts: 'High-risk patient alerts',
      weeklyReport: 'Weekly summary report',
      newPatientDigest: 'New patient digest',
      display: 'Display',
      compactMode: 'Compact mode',
      language: 'Language',
    },

    // Patient portal
    patient: {
      title: 'Patient Portal',
      subtitle: 'A guided, step-by-step diabetes risk assessment.',
      step: 'Step',
      of: 'of',
      comingSoon: 'Assessment will appear here',
      comingSoonText:
        'The multi-step intake form is being prepared. You will be guided through your health indicators, lifestyle, and family history before analysis.',
      analyze: 'Analyze',
      infoTitle: 'Why this assessment matters',
      infoPoints: [
        'Early detection of diabetes risk',
        'Personalized classification of diabetes type',
        'Evidence-based recommendations for care',
        'Private and secure \u2014 your data stays protected',
      ],
      steps: ['Health Profile', 'Lifestyle', 'Family History', 'Review'],
    },

    // Footer
    footer: {
      description:
        'AI-driven diabetes prediction and clinical decision support for the modern healthcare team.',
      quickLinks: 'Quick Links',
      portals: 'Portals',
      resources: 'Resources',
      rights: 'All rights reserved.',
      madeWith: 'Built for healthcare professionals.',
    },

    // AI chat
    chat: {
      title: 'GlucoGuide Assistant',
      subtitle: 'AI medical assistant',
      comingSoon: 'The assistant will be available soon.',
    },

    // 404
    notFound: {
      title: 'Page not found',
      subtitle: 'The page you are looking for does not exist or has been moved.',
      backHome: 'Back to Home',
    },
  },

  ar: {
    brand: 'غلوكوغايد',
    tagline: 'التنبؤ بمرض السكري وتصنيفه باستخدام الذكاء الاصطناعي وتعلّم الآلة',

    nav: {
      home: 'الرئيسية',
      about: 'حول',
      contact: 'تواصل معنا',
      doctorPortal: 'بوابة الطبيب',
      patientPortal: 'بوابة المريض',
    },

    common: {
      getStarted: 'ابدأ الآن',
      learnMore: 'اعرف المزيد',
      viewAll: 'عرض الكل',
      search: 'بحث',
      filter: 'تصفية',
      sort: 'ترتيب',
      close: 'إغلاق',
      back: 'رجوع',
      next: 'التالي',
      previous: 'السابق',
      analyzing: 'جارٍ التحليل',
      analyze: 'تحليل',
      language: 'اللغة',
      theme: 'السمة',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الداكن',
    },

    hero: {
      subtitle: 'التنبؤ بمرض السكري وتصنيفه بالذكاء الاصطناعي',
      description:
        'تمكين المتخصصين في الرعاية الصحية بالتنبؤ الذكي بمرض السكري، والتقييم المتقدم للمريض، والتوصيات المبنية على الأدلة العلمية.',
      doctorPortal: 'بوابة الطبيب',
      patientPortal: 'بوابة المريض',
      trustedBy: 'موثوق به من قبل مؤسسات الرعاية الصحية الرائدة',
      badge: 'مدعوم بتعلّم الآلة XGBoost',

    },

    features: {
      title: 'منصة ذكاء سريري متكاملة',
      subtitle:
        'كل ما يحتاجه المتخصصون في الرعاية الصحية للتنبؤ بمرض السكري وتصنيفه وإدارته بثقة.',
      items: [
        {
          icon: 'Brain',
          title: 'التنبؤ بالسكري بالذكاء الاصطناعي',
          description:
            'نماذج تعلّم آلة متقدمة تتنبأ بخطر الإصابة بالسكري من المؤشرات السريرية ونمط الحياة بدقة قابلة للقياس.',
        },
        {
          icon: 'Layers',
          title: 'تصنيف مرض السكري',
          description:
            'تصنيف الحالات المتوقعة إلى السكري من النوع الأول أو الثاني أو سكري الحمل باستخدام خطوط تعلّم خاضعة للإشراف.',
        },
        {
          icon: 'FileText',
          title: 'التقارير الطبية',
          description:
            'إنشاء تقارير طبية منظمة قابلة للتصدير تلخص مستوى الخطر والتصنيف والإجراءات الموصى بها.',
        },
        {
          icon: 'History',
          title: 'سجل المريض',
          description:
            'حافظ على سجلات مرضى طولية لتتبع نسبة الجلوكوز والهيموغلوبين السكري ومستويات الخطر عبر الزمن.',
        },
        {
          icon: 'LayoutDashboard',
          title: 'لوحة الطبيب',
          description:
            'مساحة عمل موحدة لمراقبة المرضى ومراجعة الحالات والتصرف بناءً على الرؤى في لمحة واحدة.',
        },
        {
          icon: 'Stethoscope',
          title: 'دعم القرار السريري',
          description:
            'إبراز توصيات مبنية على الأدلة تدعم حكم الطبيب ولا تحل محله.',
        },
        {
          icon: 'ShieldCheck',
          title: 'توصيات مبنية على الأدلة',
          description:
            'كل توصية تستند إلى الإرشادات السريرية ونموذج قابل للتفسير.',
        },
        {
          icon: 'Lock',
          title: 'بيانات طبية آمنة',
          description:
            'الوصول القائم على الأدوار والتخزين المشفّر يحميان بيانات المرضى الحساسة في كل طبقة.',
        },
      ],
    },

    about: {
      title: 'حول غلوكوغايد',
      subtitle: 'منصة ذكاء اصطناعي واعية سريرياً لدعم الوقاية من السكري وتصنيفه ورعايته.',
      missionTitle: 'مهمتنا',
      missionText:
        'إتاحة الكشف المبكر عن السكري لكل طبيب عبر مساعد ذكاء اصطناعي يتنبأ بالخطر بدقة، ويصنّف المرض بذكاء، ويوصي بإجراءات مبنية على الأدلة.',
      visionTitle: 'رؤيتنا',
      visionText:
        'مستقبل لا يمر فيه أي حالة سكري دون اكتشاف — حيث يعمل الذكاء الاصطناعي والأطباء معاً لتقديم رعاية استباقية وشخصية وقائية على نطاق واسع.',
      objectivesTitle: 'الأهداف',
      objectives: [
        'تقليل الزمن اللازم للتشخيص عبر التنبؤ الآلي بالخطر.',
        'تحسين دقة التصنيف بين سكري النوع الأول والثاني وسكري الحمل.',
        'دعم الأطباء بتوصيات قابلة للتفسير ومبنية على الأدلة.',
        'تمكين المراقبة الطولية للمريض وتحليل الاتجاهات.',
        'تأسيس أساس للإرشاد السريري المعزّز بالاسترجاع.',
      ],
      pipelineTitle: 'خط أنابيب تعلّم الآلة',
      pipelineSubtitle:
        'من البيانات السريرية الخام إلى تنبؤ موثّق، صُمّم خط الأنابيب للموثوقية والقابلية للتفسير السريري.',
      pipelineSteps: [
        {
          title: 'جمع البيانات',
          description:
            'تُجمَع المؤشرات السريرية والمخبرية ونمط الحياة وتُطبّع إلى مجموعة سمات منظمة.',
        },
        {
          title: 'المعالجة المسبقة',
          description:
            'تُعالَج القيم المفقودة وتُقيّس السمات وتُرمّز المتغيرات الفئوية لاستهلاك النموذج.',
        },
        {
          title: 'هندسة السمات',
          description:
            'سمات مستنبطة من المجال مثل فئات الهيموغلوبين السكري ومؤشر كتلة الجسم تحسّن جودة الإشارة.',
        },
        {
          title: 'تدريب XGBoost',
          description:
            'يُدرّب نموذج تعزيز تدرّجي ويُتحقّق منه لتقديم تنبؤات دقيقة ومتينة.',
        },
        {
          title: 'التنبؤ والتصنيف',
          description:
            'يُخرج النموذج خطر السكري ويصنّف الحالات إلى الفئة المناسبة من السكري.',
        },
        {
          title: 'المُخرجات السريرية',
          description:
            'تُترجَم النتائج إلى تقرير سريري منظمة قابل للقراءة مع توصيات.',
        },
      ],
      xgboostTitle: 'لماذا XGBoost',
      xgboostText:
        'XGBoost خوارزمية أشجار قرار معزّزة بالتدرّج، اختيرت لأدائها القوي على البيانات السريرية المجدولة، ومعالجتها المدمجة للقيم المفقودة، وأهمية سماتها القابلة للتفسير — كل ذلك حاسم لدعم القرار الطبي.',
      xgboostPoints: [
        'دقة عالية على البيانات السريرية المنظمة',
        'متينة ضد البيانات المفقودة وغير المتوازنة',
        'أهمية السمات للتفسير السريري',
        'استنتاج سريع مناسب لنقطة الرعاية',
      ],
      ragTitle: 'تكامل RAG المستقبلي',
      ragText:
        'نعمل على إمكانات التوليد المعزّز بالاسترجاع (RAG) ليتمكن النظام من الاستدلال فوق الإرشادات السريرية المحدّثة والأبحاث وسجل المريض نفسه قبل تقديم التوصيات.',
      ragPoints: [
        'إجابات مبنية على مصادر سريرية موثوقة',
        'استشهادات لكل توصية',
        'سياقيّ لكل حالة مريض',
        'قاعدة معرفة تُحدّث باستمرار',
      ],
      cdsTitle: 'دعم القرار السريري',
      cdsText:
        'صُمّم غلوكوغايد كطبقة دعم قرار — لا يحل محل الطبيب أبداً. كل تنبؤ مقترن بإشارات قابلة للتفسير وخطوات تالية مبنية على الأدلة يمكن للطبيب قبولها أو تعديلها أو تجاوزها.',
      nutritionTitle: 'نظام التوصيات الغذائية',
      nutritionText:
        'ضمن خارطة الطريق محرك توصيات غذائية يترجم ملف خطر المريض وتصنيفه إلى إرشادات غذائية عملية ومراعية للثقافة لدعم الإدارة طويلة الأمد.',
      nutritionPoints: [
        'أنماط وجبات شخصية وفق ملف الخطر',
        'الوعي بالكربوهيدرات والحمل السكري',
        'اقتراحات غذائية متكيّفة ثقافياً',
        'متكامل مع سجل مراقبة المريض',
      ],
    },

    contact: {
      title: 'تواصل معنا',
      subtitle: 'أسئلة حول النشر أو التكامل أو تجربة سريرية؟ فريقنا جاهز للمساعدة.',
      formTitle: 'أرسل لنا رسالة',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'د. جين سميث',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'you@hospital.com',
      organization: 'المؤسسة',
      organizationPlaceholder: 'اسم المستشفى أو العيادة',
      subject: 'الموضوع',
      subjectPlaceholder: 'كيف يمكننا المساعدة؟',
      message: 'الرسالة',
      messagePlaceholder: 'أخبرنا قليلاً عن احتياجاتك...',
      send: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال...',
      success: 'تم إرسال الرسالة. سنتواصل معك قريباً.',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      required: 'هذا الحقل مطلوب.',
      infoTitle: 'معلومات التواصل',
      emailLabel: 'البريد',
      phoneLabel: 'الهاتف',
      linkedinLabel: 'لينكدإن',
      githubLabel: 'جيت هاب',
      mapTitle: 'موقعنا',
      mapSubtitle: 'مقرّنا ومختبر الأبحاث',
    },

    doctor: {
      title: 'بوابة الطبيب',
      welcome: 'مرحباً بعودتك أيها الطبيب',
      nav: {
        dashboard: 'لوحة التحكم',
        patients: 'المرضى',
        reports: 'التقارير',
        analytics: 'التحليلات',
        history: 'السجل',
        settings: 'الإعدادات',
      },
      cards: {
        totalPatients: 'إجمالي المرضى',
        positiveCases: 'الحالات الإيجابية',
        negativeCases: 'الحالات السلبية',
        highRisk: 'مرضى الخطر العالي',
        needsAttention: 'يحتاج اهتمام',
      },
      recentPatients: 'المرضى الأخيرون',
      recentPatientsSubtitle: 'أحدث التقييمات في لوحة مرضاك',
      table: {
        patientId: 'معرّف المريض',
        prediction: 'التنبؤ',
        confidence: 'الثقة',
        date: 'التاريخ',
        status: 'الحالة',
        risk: 'الخطر',
        actions: 'إجراءات',
        allRisks: 'كل المخاطر',
        allPredictions: 'كل التنبؤات',
        allStatuses: 'كل الحالات',
        healthy: 'صحي',
        warning: 'تحذير',
        highRisk: 'خطر عالٍ',
        noDiabetes: 'لا يوجد سكري',
        preDiabetes: 'ما قبل السكري',
        gestational: 'سكري الحمل',
        type1: 'السكري من النوع الأول',
        type2: 'السكري من النوع الثاني',
        notPredicted: 'لم يتم التنبؤ بعد',
        finalized: 'معتمد',
        draft: 'مسودة',
        statusPending: 'قيد المراجعة',
        noData: 'لا توجد بيانات مرضى متاحة.',
        noResults: 'لا يوجد مرضى يطابقون عوامل التصفية.',
        placeholder: '--',
      },
      toolbar: {
        search: 'بحث في المرضى',
        filter: 'تصفية',
        refresh: 'تحديث',
        exportPdf: 'تصدير PDF',
        disabledHint: 'متاح بعد ربط بيانات الخادم.',
      },
      empty: {
        noPatients: 'لا توجد سجلات مرضى.',
        noPatientsDesc: 'ستظهر سجلات المرضى هنا بعد ربط الخادم.',
        noReports: 'لا توجد تقارير مُولّدة.',
        noReportsDesc: 'ستظهر التقارير السريرية المُولّدة هنا بعد ربط الخادم.',
        noAnalytics: 'لا تتوفر تحليلات بعد.',
        noAnalyticsDesc: 'ستظهر التحليلات هنا عند توفر بيانات المرضى.',
        noHistory: 'لا يتوفر سجل مرضى.',
        noHistoryDesc: 'ستظهر السجلات الطولية هنا عند مراقبة المرضى.',
        backendPending: 'بانتظار ربط الخادم',
      },
      patientsTitle: 'إدارة المرضى',
      patientsSubtitle: 'اعرض ورشّح وفرّز لوحة مرضاك الكاملة.',
      reportsTitle: 'التقارير الطبية',
      reportsSubtitle: 'تقارير سريرية مُولّدة من التقييمات الأخيرة.',
      reportName: 'التقرير',
      reportDate: 'التاريخ',
      reportType: 'النوع',
      reportStatus: 'الحالة',
      reportRisk: 'الخطر',
      statusFinalized: 'تم الاعتماد',
      statusPending: 'قيد المراجعة',
      statusDraft: 'مسودة',
      typePrediction: 'تنبؤ',
      typeClassification: 'تصنيف',
      typeFollowup: 'متابعة',
      analyticsTitle: 'التحليلات',
      analyticsSubtitle: 'رؤى على مستوى السكان في لوحة مرضاك.',
      riskDistribution: 'توزيع الخطر',
      predictionBreakdown: 'تفصيل التنبؤ',
      glucoseTrend: 'اتجاه متوسط الجلوكوز',
      hba1cTrend: 'توزيع الهيموغلوبين السكري',
      historyTitle: 'سجل المريض',
      historySubtitle: 'سجلات طولية لمرضاك الخاضعين للمراقبة.',
      settingsTitle: 'الإعدادات',
      settingsSubtitle: 'اضبط مساحة عملك وتفضيلات الإشعارات.',
      notifications: 'الإشعارات',
      highRiskAlerts: 'تنبيهات المرضى عاليي الخطر',
      weeklyReport: 'تقرير الملخص الأسبوعي',
      newPatientDigest: 'ملخص المرضى الجدد',
      display: 'العرض',
      compactMode: 'الوضع المضغوط',
      language: 'اللغة',
    },

    patient: {
      title: 'بوابة المريض',
      subtitle: 'تقييم موجّه خطوة بخطوة لخطر الإصابة بالسكري.',
      step: 'الخطوة',
      of: 'من',
      comingSoon: 'سيظهر التقييم هنا',
      comingSoonText:
        'نموذج الاستيعاب متعدد الخطوات قيد الإعداد. ستُرشد خلال مؤشراتك الصحية ونمط حياتك وتاريخ عائلتك قبل التحليل.',
      analyze: 'تحليل',
      infoTitle: 'لماذا يهم هذا التقييم',
      infoPoints: [
        'الكشف المبكر عن خطر السكري',
        'تصنيف شخصي لنوع السكري',
        'توصيات مبنية على الأدلة للرعاية',
        'خاص وآمن — بياناتك تبقى محمية',
      ],
      steps: ['الملف الصحي', 'نمط الحياة', 'التاريخ العائلي', 'المراجعة'],
    },

    footer: {
      description:
        'تنبؤ ذكي بالسكري ودعم قرار سريري لفريق الرعاية الصحية الحديث.',
      quickLinks: 'روابط سريعة',
      portals: 'البوابات',
      resources: 'موارد',
      rights: 'جميع الحقوق محفوظة.',
      madeWith: 'صُمّم للمتخصصين في الرعاية الصحية.',
    },

    chat: {
      title: 'مساعد غلوكوغايد',
      subtitle: 'مساعد طبي ذكي',
      comingSoon: 'سيكون المساعد متاحاً قريباً.',
    },

    notFound: {
      title: 'الصفحة غير موجودة',
      subtitle: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
      backHome: 'العودة إلى الرئيسية',
    },
  },
} as const;

export type TranslationKey = typeof translations.en;

export function getTranslations(lang: Language): TranslationKey {
  return translations[lang] as TranslationKey;
}
