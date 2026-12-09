export const site = {
  name: "ZAHIR INFISSI",
  tagline: "Des solutions sur mesure pour votre maison",
  description:
    "Fabrication et installation de fenêtres PVC, portes d'entrée, volets, moustiquaires, baies vitrées et portes de garage. Produits certifiés CE, pose professionnelle.",
  phoneDisplay: process.env.PHONE_DISPLAY || "+39 327 911 6434",
  phoneHref: process.env.PHONE_HREF || "tel:+393279116434",
  whatsapp: process.env.WHATSAPP_NUMBER || "393279116434",
  email: "contact@zahir-infissi.it",
  address: "Via Cavalieri Di Vittorio Veneto, 13/5",
  hours: [
    { day: "Lundi – Vendredi", time: "8h00 – 18h00" },
    { day: "Samedi", time: "9h00 – 13h00" },
    { day: "Dimanche", time: "Fermé" },
  ],
  zone: "Via Cavalieri Di Vittorio Veneto et alentours",
  mapsQuery: "Via Cavalieri Di Vittorio Veneto, 13/5",
  social: {
    facebook: "https://www.facebook.com/share/1EKNwd4nsj/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/zahir_infissi",
  },
  url: process.env.SITE_URL || "http://localhost:3000",
};
