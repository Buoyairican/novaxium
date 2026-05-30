export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    meta: {
      title: "Novaxium — Comptabilité augmentée par l'IA",
      description:
        "Automatisez vos processus comptables avec l'IA. Hébergement souverain au Maroc.",
    },
    nav: {
      solutions: "Solutions",
      security: "Sécurité",
      about: "À propos",
      contact: "Contact",
      bookDemo: "Réserver une démo",
    },
    hero: {
      label: "Comptabilité augmentée",
      kickerBadge: "Rabat Agdal · Maroc",
      titleLines: ["L'axe nouveau", "de la"],
      titleSuffix: "augmentée.",
      subtitle:
        "Nous fusionnons 30 ans de rigueur comptable et l'état de l'art en intelligence artificielle pour transformer la gestion des entreprises marocaines.",
      cta: "Demander une démo",
      secondaryCta: "Découvrir les solutions",
      rotatingWords: ["finance", "comptabilité", "conformité"],
      sovereigntyBadge: "Hébergé souverainement au Maroc",
      scrollCue: "Découvrir",
    },
    solutions: {
      label: "04 — Solutions",
      title: "Des produits, pas des promesses.",
      flagshipTag: "Solution phare",
      flagshipName: "OCR·SAGE",
      flagshipHeadline: "De la facture papier au virement validé.",
      flagshipDesc: "22 règles de contrôle. 0 erreur tolérée. Réconciliation automatique des dossiers de paiement.",
      techBadges: ["Mistral 8x22B", "Tesseract", "Tika", "PostgreSQL", "Sage", "CIEL"],
      demoBadge: "Simulation",
      dropPrompt: "Déposez un document ou cliquez pour lancer l'analyse",
      fileHint: "PDF · JPG · PNG — max 10 MB",
      defaultFile: "facture_2026_0148.pdf",
      statusReady: "prêt",
      stages: ["Lecture du fichier", "OCR — extraction du texte", "Classification du document", "Extraction des champs", "Contrôles de conformité"],
      engineNote: "Le moteur identifie le type de document, puis en extrait les éléments clés.",
      detectedType: "Type détecté",
      docTypeInvoice: "Facture fournisseur",
      confidenceSuffix: "% confiance",
      extractedTitle: "Éléments extraits",
      fieldLabels: { supplier: "Fournisseur", invoiceNo: "N° facture", date: "Date", dueDate: "Échéance", netAmount: "Montant HT", vat: "TVA (20%)", grossAmount: "Montant TTC", ice: "ICE", iban: "IBAN", bank: "Banque" },
      complianceTitle: "Contrôles de conformité",
      complianceLabels: ["Format IBAN", "Cohérence TTC", "TVA déclarée", "N° facture unique", "Validité ICE", "Conformité OHADA", "Délais de paiement", "Signature électronique"],
      verdictPass: "CONFORME",
      verdictFail: "NON CONFORME",
      reset: "Relancer",
      secondary: [
        { title: "Audit IA augmenté", body: "Échantillonnage statistique, détection d'anomalies, justification des contrôles." },
        { title: "Conformité automatisée", body: "Veille réglementaire CNDP, OHADA, CGI — alertes proactives et traçables." },
        { title: "Reporting intelligent", body: "Tableaux de bord générés depuis vos écritures, narratifs explicables." },
      ],
    },
    security: {
      label: "Sécurité",
      title: "Vos données restent au Maroc",
    },
    comparison: {
      label: "Comparaison",
      title: "Avant / Après Novaxium",
    },
    fusion: {
      label: "Fusion IA",
      title: "L'intelligence artificielle au service de la finance",
    },
    vision: {
      label: "Vision",
      title: "Notre vision pour la finance marocaine",
    },
    team: {
      label: "Équipe",
      title: "Les fondateurs",
    },
    partners: {
      label: "Partenaires",
      title: "Ils nous font confiance",
    },
    stats: {
      label: "Chiffres",
      title: "L'impact Novaxium en chiffres",
    },
    trust: {
      label: "Confiance",
      title: "Sécurité et conformité",
    },
    cta: {
      title: "Prêt à transformer votre comptabilité ?",
      button: "Réserver une démo",
    },
    footer: {
      copyright: "© 2024 Novaxium. Tous droits réservés.",
    },
  },
  en: {
    meta: {
      title: "Novaxium — AI-Augmented Accounting",
      description:
        "Automate your accounting processes with AI. Sovereign data hosting in Morocco.",
    },
    nav: {
      solutions: "Solutions",
      security: "Security",
      about: "About",
      contact: "Contact",
      bookDemo: "Book a Demo",
    },
    hero: {
      label: "Augmented Accounting",
      kickerBadge: "Rabat Agdal · Morocco",
      titleLines: ["The new axis of", "augmented"],
      titleSuffix: "",
      subtitle:
        "We merge thirty years of accounting rigor with state-of-the-art AI to transform how Moroccan companies run their business.",
      cta: "Book a Demo",
      secondaryCta: "Discover Solutions",
      rotatingWords: ["finance", "accounting", "compliance"],
      sovereigntyBadge: "Sovereign hosting in Morocco",
      scrollCue: "Discover",
    },
    solutions: {
      label: "04 — Solutions",
      title: "Products, not promises.",
      flagshipTag: "Flagship",
      flagshipName: "OCR·SAGE",
      flagshipHeadline: "From paper invoice to validated payment.",
      flagshipDesc: "22 control rules. Zero errors tolerated. Automatic reconciliation of payment files.",
      techBadges: ["Mistral 8x22B", "Tesseract", "Tika", "PostgreSQL", "Sage", "CIEL"],
      demoBadge: "Simulation",
      dropPrompt: "Drop a document or click to run the analysis",
      fileHint: "PDF · JPG · PNG — max 10 MB",
      defaultFile: "facture_2026_0148.pdf",
      statusReady: "ready",
      stages: ["Reading file", "OCR — text extraction", "Document classification", "Field extraction", "Compliance controls"],
      engineNote: "The engine identifies the document type, then extracts its key elements.",
      detectedType: "Detected type",
      docTypeInvoice: "Supplier invoice",
      confidenceSuffix: "% confidence",
      extractedTitle: "Extracted fields",
      fieldLabels: { supplier: "Supplier", invoiceNo: "Invoice no.", date: "Date", dueDate: "Due date", netAmount: "Net amount", vat: "VAT (20%)", grossAmount: "Gross amount", ice: "ICE", iban: "IBAN", bank: "Bank" },
      complianceTitle: "Compliance controls",
      complianceLabels: ["IBAN format", "Gross amount consistency", "VAT declared", "Unique invoice no.", "ICE validity", "OHADA compliance", "Payment terms", "E-signature"],
      verdictPass: "COMPLIANT",
      verdictFail: "NON COMPLIANT",
      reset: "Restart",
      secondary: [
        { title: "AI-augmented audit", body: "Statistical sampling, anomaly detection, evidence-backed control justification." },
        { title: "Automated compliance", body: "CNDP, OHADA, CGI regulatory watch — proactive, traceable alerts." },
        { title: "Intelligent reporting", body: "Dashboards generated from your ledger, with explainable narratives." },
      ],
    },
    security: {
      label: "Security",
      title: "Your data stays in Morocco",
    },
    comparison: {
      label: "Comparison",
      title: "Before / After Novaxium",
    },
    fusion: {
      label: "AI Fusion",
      title: "Artificial intelligence serving finance",
    },
    vision: {
      label: "Vision",
      title: "Our vision for Moroccan finance",
    },
    team: {
      label: "Team",
      title: "The founders",
    },
    partners: {
      label: "Partners",
      title: "They trust us",
    },
    stats: {
      label: "Numbers",
      title: "Novaxium impact in numbers",
    },
    trust: {
      label: "Trust",
      title: "Security and compliance",
    },
    cta: {
      title: "Ready to transform your accounting?",
      button: "Book a Demo",
    },
    footer: {
      copyright: "© 2024 Novaxium. All rights reserved.",
    },
  },
  ar: {
    meta: {
      title: "نوفاكسيوم — محاسبة معززة بالذكاء الاصطناعي",
      description:
        "أتمتة العمليات المحاسبية بالذكاء الاصطناعي. استضافة سيادية للبيانات في المغرب.",
    },
    nav: {
      solutions: "الحلول",
      security: "الأمان",
      about: "من نحن",
      contact: "اتصل بنا",
      bookDemo: "احجز عرضًا",
    },
    hero: {
      label: "محاسبة معززة",
      kickerBadge: "الرباط أكدال · المغرب",
      titleLines: ["المحور الجديد لل"],
      titleSuffix: "المعززة.",
      subtitle:
        "نمزج ثلاثين عاماً من الصرامة المحاسبية بأحدث تقنيات الذكاء الاصطناعي لتحويل إدارة الشركات المغربية.",
      cta: "اطلب عرضًا توضيحيًا",
      secondaryCta: "اكتشف الحلول",
      rotatingWords: ["المالية", "المحاسبة", "الامتثال"],
      sovereigntyBadge: "استضافة سيادية في المغرب",
      scrollCue: "اكتشف",
    },
    solutions: {
      label: "٠٤ — الحلول",
      title: "منتجات، لا وعود.",
      flagshipTag: "الحل الرئيسي",
      flagshipName: "OCR·SAGE",
      flagshipHeadline: "من الفاتورة الورقية إلى التحويل المُصادق عليه.",
      flagshipDesc: "٢٢ قاعدة رقابة. صفر أخطاء مقبولة. مطابقة تلقائية لملفات الدفع.",
      techBadges: ["Mistral 8x22B", "Tesseract", "Tika", "PostgreSQL", "Sage", "CIEL"],
      demoBadge: "محاكاة",
      dropPrompt: "أسقط مستندًا أو انقر لبدء التحليل",
      fileHint: "PDF · JPG · PNG — حد أقصى 10 ميغابايت",
      defaultFile: "facture_2026_0148.pdf",
      statusReady: "جاهز",
      stages: ["قراءة الملف", "التعرف الضوئي — استخراج النص", "تصنيف المستند", "استخراج الحقول", "فحوصات الامتثال"],
      engineNote: "يحدد المحرك نوع المستند، ثم يستخرج عناصره الأساسية.",
      detectedType: "النوع المكتشف",
      docTypeInvoice: "فاتورة مورد",
      confidenceSuffix: "% ثقة",
      extractedTitle: "الحقول المستخرجة",
      fieldLabels: { supplier: "المورد", invoiceNo: "رقم الفاتورة", date: "التاريخ", dueDate: "تاريخ الاستحقاق", netAmount: "المبلغ الصافي", vat: "الضريبة (20%)", grossAmount: "المبلغ الإجمالي", ice: "ICE", iban: "IBAN", bank: "البنك" },
      complianceTitle: "فحوصات الامتثال",
      complianceLabels: ["صيغة IBAN", "تطابق المبلغ الإجمالي", "الضريبة مصرح بها", "رقم فاتورة فريد", "صلاحية ICE", "امتثال OHADA", "شروط الدفع", "التوقيع الإلكتروني"],
      verdictPass: "مطابق",
      verdictFail: "غير مطابق",
      reset: "إعادة التشغيل",
      secondary: [
        { title: "تدقيق معزز بالذكاء الاصطناعي", body: "أخذ عينات إحصائية، كشف الشذوذ، تبرير الرقابة بالأدلة." },
        { title: "امتثال آلي", body: "رصد تنظيمي لـ CNDP وOHADA وCGI — تنبيهات استباقية وقابلة للتتبع." },
        { title: "تقارير ذكية", body: "لوحات معلومات مُنشأة من قيودك المحاسبية، مع سرديات قابلة للتفسير." },
      ],
    },
    security: {
      label: "الأمان",
      title: "بياناتك تبقى في المغرب",
    },
    comparison: {
      label: "المقارنة",
      title: "قبل وبعد نوفاكسيوم",
    },
    fusion: {
      label: "دمج الذكاء الاصطناعي",
      title: "الذكاء الاصطناعي في خدمة المالية",
    },
    vision: {
      label: "الرؤية",
      title: "رؤيتنا للمالية المغربية",
    },
    team: {
      label: "الفريق",
      title: "المؤسسون",
    },
    partners: {
      label: "الشركاء",
      title: "يثقون بنا",
    },
    stats: {
      label: "الأرقام",
      title: "تأثير نوفاكسيوم بالأرقام",
    },
    trust: {
      label: "الثقة",
      title: "الأمان والامتثال",
    },
    cta: {
      title: "هل أنت مستعد لتحويل محاسبتك؟",
      button: "احجز عرضًا",
    },
    footer: {
      copyright: "© 2024 نوفاكسيوم. جميع الحقوق محفوظة.",
    },
  },
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    solutions: string;
    security: string;
    about: string;
    contact: string;
    bookDemo: string;
  };
  hero: {
    label: string;
    kickerBadge: string;
    titleLines: string[];
    titleSuffix: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
    rotatingWords: string[];
    sovereigntyBadge: string;
    scrollCue: string;
  };
  solutions: {
    label: string;
    title: string;
    flagshipTag: string;
    flagshipName: string;
    flagshipHeadline: string;
    flagshipDesc: string;
    techBadges: string[];
    demoBadge: string;
    dropPrompt: string;
    fileHint: string;
    defaultFile: string;
    statusReady: string;
    stages: string[];
    engineNote: string;
    detectedType: string;
    docTypeInvoice: string;
    confidenceSuffix: string;
    extractedTitle: string;
    fieldLabels: {
      supplier: string;
      invoiceNo: string;
      date: string;
      dueDate: string;
      netAmount: string;
      vat: string;
      grossAmount: string;
      ice: string;
      iban: string;
      bank: string;
    };
    complianceTitle: string;
    complianceLabels: string[];
    verdictPass: string;
    verdictFail: string;
    reset: string;
    secondary: Array<{ title: string; body: string }>;
  };
  security: { label: string; title: string };
  comparison: { label: string; title: string };
  fusion: { label: string; title: string };
  vision: { label: string; title: string };
  team: { label: string; title: string };
  partners: { label: string; title: string };
  stats: { label: string; title: string };
  trust: { label: string; title: string };
  cta: { title: string; button: string };
  footer: { copyright: string };
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
