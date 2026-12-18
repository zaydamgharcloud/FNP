"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "it" | "fr" | "ar";

type Dictionary = {
  nav: {
    home: string;
    products: string;
    services: string;
    realizations: string;
    about: string;
    faq: string;
    contact: string;
    quote: string;
  };
  common: {
    phone: string;
    address: string;
    writeNow: string;
    seeGallery: string;
    allRights: string;
    products: string;
    services: string;
    contact: string;
    menu: string;
    language: string;
  };
  footer: {
    installation: string;
    repair: string;
    warranty: string;
    legal: string;
    privacy: string;
    windows: string;
    doors: string;
    shutters: string;
    screens: string;
    garage: string;
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaQuote: string;
    ctaProducts: string;
    whyTitle: string;
    whyLead: string;
    reasons: { title: string; text: string }[];
    productsTitle: string;
    productsLead: string;
    realizationsTitle: string;
    realizationsLead: string;
    processTitle: string;
    processLead: string;
    steps: string[];
    testimonialsTitle: string;
    faqTitle: string;
    contactTitle: string;
    contactLead: string;
    quoteFormTitle: string;
  };
  form: {
    name: string;
    phone: string;
    email: string;
    city: string;
    product: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    products: string[];
  };
  whatsapp: string;
  site: {
    name: string;
    tagline: string;
    description: string;
  };
  product: {
    learnMore: string;
    models: string;
    colors: string;
    gallery: string;
    quoteForProduct: string;
  };
  productsPage: {
    title: string;
    lead: string;
  };
  faqPage: {
    title: string;
    lead: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  fr: {
    nav: {
      home: "Accueil",
      products: "Produits",
      services: "Services",
      realizations: "Réalisations",
      about: "À propos",
      faq: "FAQ",
      contact: "Contact",
      quote: "Demander un devis",
    },
    common: {
      phone: "Téléphone",
      address: "Adresse",
      writeNow: "Écrire maintenant",
      seeGallery: "Voir la galerie →",
      allRights: "Tous droits réservés.",
      products: "Produits",
      services: "Services",
      contact: "Contact",
      menu: "Menu",
      language: "Langue",
    },
    footer: {
      installation: "Installation",
      repair: "Réparation",
      warranty: "Garantie",
      legal: "Mentions légales",
      privacy: "Politique de confidentialité",
      windows: "Fenêtres PVC",
      doors: "Portes d'entrée",
      shutters: "Volets",
      screens: "Moustiquaires",
      garage: "Portes de garage",
    },
    home: {
      eyebrow: "Fenêtres PVC • Portes • Volets • Moustiquaires",
      title: "Des solutions sur mesure pour votre maison",
      subtitle: "Fabrication sur mesure — Installation professionnelle — Produits certifiés CE",
      ctaQuote: "Demander un devis",
      ctaProducts: "Découvrir nos produits",
      whyTitle: "Pourquoi nous choisir",
      whyLead: "Quatre engagements concrets, du premier rendez-vous au service après-vente.",
      reasons: [
        {
          title: "Installation professionnelle",
          text: "Poseurs expérimentés, chantier propre, respect des délais.",
        },
        {
          title: "Produits certifiés CE",
          text: "Menuiseries conformes, performances mesurables.",
        },
        {
          title: "Garantie qualité",
          text: "Matériaux sélectionnés et finitions contrôlées.",
        },
        {
          title: "Service après-vente",
          text: "Un interlocuteur unique après la livraison.",
        },
      ],
      productsTitle: "Nos produits",
      productsLead:
        "Fenêtres, portes, volets, moustiquaires, baies et portes de garage — tout est fabriqué sur mesure.",
      realizationsTitle: "Nos réalisations",
      realizationsLead: "Maison, appartement, villa — cliquez pour ouvrir en plein écran.",
      processTitle: "Notre processus",
      processLead: "Un parcours simple, du premier appel jusqu’au suivi.",
      steps: [
        "Prise de contact",
        "Visite et prise de mesures",
        "Devis gratuit",
        "Fabrication",
        "Installation",
        "Service après-vente",
      ],
      testimonialsTitle: "Avis clients",
      faqTitle: "Questions fréquentes",
      contactTitle: "Contact rapide",
      contactLead: "Téléphone, WhatsApp, adresse — ou un devis en quelques champs.",
      quoteFormTitle: "Formulaire de devis",
    },
    form: {
      name: "Nom",
      phone: "Téléphone",
      email: "Email",
      city: "Ville",
      product: "Produit souhaité",
      message: "Message",
      send: "Envoyer",
      sending: "Envoi…",
      success: "Merci. Nous vous recontactons rapidement.",
      error: "Une erreur est survenue. Réessayez ou appelez-nous.",
      products: [
        "Fenêtres PVC",
        "Portes d'entrée",
        "Volets roulants",
        "Volets battants",
        "Moustiquaires",
        "Baies vitrées",
        "Portes de garage",
        "Autre",
      ],
    },
    whatsapp: "Bonjour, je souhaite un devis.",
    site: {
      name: "ZAHIR INFISSI",
      tagline: "Des solutions sur mesure pour votre maison",
      description:
        "Fabrication et installation de fenêtres PVC, portes d'entrée, volets, moustiquaires, baies vitrées et portes de garage. Produits certifiés CE, pose professionnelle.",
    },
    product: {
      learnMore: "En savoir plus →",
      models: "Différents modèles",
      colors: "Couleurs",
      gallery: "Galerie",
      quoteForProduct: "Demander un devis pour ce produit",
    },
    productsPage: {
      title: "Nos produits",
      lead: "Toutes les catégories, fabriquées sur mesure et posées par nos équipes.",
    },
    faqPage: {
      title: "FAQ",
      lead: "Les réponses les plus demandées, avant même le premier rendez-vous.",
    },
  },
  it: {
    nav: {
      home: "Home",
      products: "Prodotti",
      services: "Servizi",
      realizations: "Realizzazioni",
      about: "Chi siamo",
      faq: "FAQ",
      contact: "Contatti",
      quote: "Richiedi un preventivo",
    },
    common: {
      phone: "Telefono",
      address: "Indirizzo",
      writeNow: "Scrivi ora",
      seeGallery: "Vedi la galleria →",
      allRights: "Tutti i diritti riservati.",
      products: "Prodotti",
      services: "Servizi",
      contact: "Contatti",
      menu: "Menu",
      language: "Lingua",
    },
    footer: {
      installation: "Installazione",
      repair: "Riparazione",
      warranty: "Garanzia",
      legal: "Note legali",
      privacy: "Informativa sulla privacy",
      windows: "Finestre PVC",
      doors: "Porte d'ingresso",
      shutters: "Tapparelle",
      screens: "Zanzariere",
      garage: "Porte garage",
    },
    home: {
      eyebrow: "Finestre PVC • Porte • Tapparelle • Zanzariere",
      title: "Soluzioni su misura per la tua casa",
      subtitle: "Produzione su misura — Installazione professionale — Prodotti certificati CE",
      ctaQuote: "Richiedi un preventivo",
      ctaProducts: "Scopri i nostri prodotti",
      whyTitle: "Perché sceglierci",
      whyLead: "Quattro impegni concreti, dal primo appuntamento all’assistenza post-vendita.",
      reasons: [
        {
          title: "Installazione professionale",
          text: "Posatori esperti, cantiere pulito, rispetto dei tempi.",
        },
        {
          title: "Prodotti certificati CE",
          text: "Infissi conformi, prestazioni misurabili.",
        },
        {
          title: "Garanzia di qualità",
          text: "Materiali selezionati e finiture controllate.",
        },
        {
          title: "Assistenza post-vendita",
          text: "Un unico interlocutore dopo la consegna.",
        },
      ],
      productsTitle: "I nostri prodotti",
      productsLead:
        "Finestre, porte, tapparelle, zanzariere, vetrate e porte garage — tutto prodotto su misura.",
      realizationsTitle: "Le nostre realizzazioni",
      realizationsLead: "Casa, appartamento, villa — clicca per aprire a schermo intero.",
      processTitle: "Il nostro processo",
      processLead: "Un percorso semplice, dalla prima chiamata al follow-up.",
      steps: [
        "Primo contatto",
        "Sopralluogo e misure",
        "Preventivo gratuito",
        "Produzione",
        "Installazione",
        "Assistenza post-vendita",
      ],
      testimonialsTitle: "Recensioni clienti",
      faqTitle: "Domande frequenti",
      contactTitle: "Contatto rapido",
      contactLead: "Telefono, WhatsApp, indirizzo — oppure un preventivo in pochi campi.",
      quoteFormTitle: "Modulo preventivo",
    },
    form: {
      name: "Nome",
      phone: "Telefono",
      email: "Email",
      city: "Città",
      product: "Prodotto desiderato",
      message: "Messaggio",
      send: "Invia",
      sending: "Invio…",
      success: "Grazie. Ti ricontatteremo al più presto.",
      error: "Si è verificato un errore. Riprova o chiamaci.",
      products: [
        "Finestre PVC",
        "Porte d'ingresso",
        "Tapparelle",
        "Persiane",
        "Zanzariere",
        "Vetrate",
        "Porte garage",
        "Altro",
      ],
    },
    whatsapp: "Buongiorno, vorrei un preventivo.",
    site: {
      name: "ZAHIR INFISSI",
      tagline: "Soluzioni su misura per la tua casa",
      description:
        "Produzione e installazione di finestre PVC, porte d'ingresso, tapparelle, zanzariere, vetrate e porte garage. Prodotti certificati CE, posa professionale.",
    },
    product: {
      learnMore: "Scopri di più →",
      models: "Diversi modelli",
      colors: "Colori",
      gallery: "Galleria",
      quoteForProduct: "Richiedi un preventivo per questo prodotto",
    },
    productsPage: {
      title: "I nostri prodotti",
      lead: "Tutte le categorie, prodotte su misura e installate dai nostri team.",
    },
    faqPage: {
      title: "FAQ",
      lead: "Le risposte più richieste, già prima del primo appuntamento.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      products: "المنتجات",
      services: "الخدمات",
      realizations: "الأعمال",
      about: "من نحن",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      quote: "اطلب عرض سعر",
    },
    common: {
      phone: "الهاتف",
      address: "العنوان",
      writeNow: "اكتب الآن",
      seeGallery: "عرض المعرض ←",
      allRights: "جميع الحقوق محفوظة.",
      products: "المنتجات",
      services: "الخدمات",
      contact: "اتصل بنا",
      menu: "القائمة",
      language: "اللغة",
    },
    footer: {
      installation: "التركيب",
      repair: "الإصلاح",
      warranty: "الضمان",
      legal: "إشعارات قانونية",
      privacy: "سياسة الخصوصية",
      windows: "نوافذ PVC",
      doors: "أبواب المدخل",
      shutters: "مصراع دوار",
      screens: "شبك البعوض",
      garage: "أبواب المرآب",
    },
    home: {
      eyebrow: "نوافذ PVC • أبواب • مصاريع • شبك البعوض",
      title: "حلول مصممة خصيصاً لمنزلك",
      subtitle: "تصنيع حسب المقاس — تركيب احترافي — منتجات معتمدة CE",
      ctaQuote: "اطلب عرض سعر",
      ctaProducts: "اكتشف منتجاتنا",
      whyTitle: "لماذا تختارنا",
      whyLead: "أربعة التزامات ملموسة، من الموعد الأول حتى خدمة ما بعد البيع.",
      reasons: [
        {
          title: "تركيب احترافي",
          text: "فنيون ذوو خبرة، موقع نظيف، والتزام بالمواعيد.",
        },
        {
          title: "منتجات معتمدة CE",
          text: "نجارة مطابقة للمعايير الأوروبية وأداء قابل للقياس.",
        },
        {
          title: "ضمان الجودة",
          text: "مواد مختارة بعناية وتشطيبات مراقبة.",
        },
        {
          title: "خدمة ما بعد البيع",
          text: "جهة اتصال واحدة تتابع معك بعد التسليم.",
        },
      ],
      productsTitle: "منتجاتنا",
      productsLead:
        "نوافذ، أبواب، مصاريع، شبك البعوض، واجهات زجاجية وأبواب مرآب — كلها مصنوعة حسب المقاس.",
      realizationsTitle: "أعمالنا",
      realizationsLead: "منزل، شقة، فيلا — انقر لفتح الصورة بملء الشاشة.",
      processTitle: "مراحل العمل",
      processLead: "مسار بسيط وواضح من أول اتصال حتى المتابعة.",
      steps: [
        "التواصل الأول",
        "معاينة وأخذ المقاسات",
        "عرض سعر مجاني",
        "التصنيع",
        "التركيب",
        "خدمة ما بعد البيع",
      ],
      testimonialsTitle: "آراء العملاء",
      faqTitle: "الأسئلة الشائعة",
      contactTitle: "تواصل سريع",
      contactLead: "الهاتف، واتساب، العنوان — أو اطلب عرض سعر في ثوانٍ.",
      quoteFormTitle: "نموذج طلب عرض سعر",
    },
    form: {
      name: "الاسم",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      city: "المدينة",
      product: "المنتج المطلوب",
      message: "الرسالة",
      send: "إرسال",
      sending: "جارٍ الإرسال…",
      success: "شكراً لك. سنتواصل معك في أقرب وقت.",
      error: "حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا.",
      products: [
        "نوافذ PVC",
        "أبواب المدخل",
        "مصراع دوار",
        "مصراع مفصلي",
        "شبك البعوض",
        "واجهات زجاجية",
        "أبواب المرآب",
        "أخرى",
      ],
    },
    whatsapp: "مرحباً، أود الحصول على عرض سعر.",
    site: {
      name: "ZAHIR INFISSI",
      tagline: "حلول مصممة خصيصاً لمنزلك",
      description:
        "تصنيع وتركيب نوافذ PVC، أبواب المدخل، المصاريع، شبك البعوض، الواجهات الزجاجية وأبواب المرآب. منتجات معتمدة CE وتركيب احترافي.",
    },
    product: {
      learnMore: "اعرف المزيد ←",
      models: "موديلات مختلفة",
      colors: "الألوان",
      gallery: "معرض الصور",
      quoteForProduct: "اطلب عرض سعر لهذا المنتج",
    },
    productsPage: {
      title: "منتجاتنا",
      lead: "جميع الفئات مصنوعة حسب المقاس ومركبة من طرف فرقنا.",
    },
    faqPage: {
      title: "الأسئلة الشائعة",
      lead: "أكثر الأسئلة شيوعاً وإجاباتها قبل الموعد الأول.",
    },
  },
};

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = "zahir-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("it");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved === "it" || saved === "fr" || saved === "ar") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
