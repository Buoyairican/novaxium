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
      label: "Solutions",
      title: "Automatisez chaque étape de votre cycle comptable",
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
      label: "Solutions",
      title: "Automate every step of your accounting cycle",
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
      label: "الحلول",
      title: "أتمتة كل خطوة في دورتك المحاسبية",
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
  solutions: { label: string; title: string };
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
