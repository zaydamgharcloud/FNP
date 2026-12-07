export const site = {
  name: "Fenêtres & Portes",
  tagline: "Des solutions sur mesure pour votre maison",
  description:
    "Fabrication et installation de fenêtres PVC, portes d'entrée, volets, moustiquaires, baies vitrées et portes de garage. Produits certifiés CE, pose professionnelle.",
  phoneDisplay: process.env.PHONE_DISPLAY || "+33 1 23 45 67 89",
  phoneHref: "tel:+33123456789",
  whatsapp: process.env.WHATSAPP_NUMBER || "33123456789",
  email: "contact@fenetres-portes.fr",
  address: "12 Avenue des Artisans, 69003 Lyon",
  hours: [
    { day: "Lundi – Vendredi", time: "8h00 – 18h00" },
    { day: "Samedi", time: "9h00 – 13h00" },
    { day: "Dimanche", time: "Fermé" },
  ],
  zone: "Lyon, Villeurbanne, et toute la région Auvergne-Rhône-Alpes",
  mapsQuery: "12 Avenue des Artisans Lyon",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },
  url: process.env.SITE_URL || "http://localhost:3000",
};

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
