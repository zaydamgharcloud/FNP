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

export type Locale = "fr" | "it";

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
};

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = "zahir-locale";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved === "fr" || saved === "it") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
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
