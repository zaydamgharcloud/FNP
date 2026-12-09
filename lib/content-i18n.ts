import type { FaqItem, Product, Testimonial } from "@/lib/data";
import type { Locale } from "@/lib/i18n";

type ProductCopy = Pick<
  Product,
  "title" | "category" | "shortDescription" | "description" | "advantages" | "models" | "colors"
>;

const productsIt: Record<string, ProductCopy> = {
  "fenetres-pvc": {
    title: "Finestre PVC",
    category: "Finestre",
    shortDescription: "Finestre PVC su misura, isolamento termico e acustico, sicurezza rafforzata.",
    description:
      "Le nostre finestre PVC sono prodotte su misura per ogni apertura. Profili multi-camera, vetri performanti e ferramenta certificata: comfort durevole, manutenzione semplice ed estetica curata, dal bianco classico alle tonalità contemporanee.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Doppio o triplo vetro e profili performanti per limitare le dispersioni.",
      },
      {
        title: "Isolamento acustico",
        text: "Vetri acustici per un interno più silenzioso, anche in città.",
      },
      {
        title: "Sicurezza",
        text: "Cerniere, punti di chiusura e vetro stratificato secondo il livello desiderato.",
      },
    ],
    models: [
      { title: "Vasistas / anta-ribalta", text: "Aerazione sicura e apertura totale secondo le esigenze." },
      { title: "Scorrimento", text: "Risparmio di spazio e grandi aperture verso l’esterno." },
      { title: "Fisso / a bilico", text: "Apporto di luce o ventilazione mirata." },
    ],
    colors: ["Bianco", "Grigio antracite", "Nero", "Rovere dorato", "Grigio chiaro"],
  },
  "portes-entree": {
    title: "Porte d'ingresso",
    category: "Porte",
    shortDescription: "Porte d'ingresso isolanti, sicure e personalizzabili.",
    description:
      "La porta d'ingresso è la firma della tua casa. Proponiamo modelli in PVC, alluminio o misti, con isolamento termico, serrature multipunto e un'ampia scelta di decori, vetri e maniglie.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Pannelli isolanti e guarnizioni perimetrali per una soglia confortevole.",
      },
      {
        title: "Isolamento acustico",
        text: "Riduzione dei rumori di pianerottolo, strada o atrio.",
      },
      {
        title: "Sicurezza",
        text: "Serratura a 5 punti, cilindro di sicurezza e cerniere anti-sfilamento.",
      },
    ],
    models: [
      { title: "Pannello pieno", text: "Massima privacy, decori contemporanei o classici." },
      { title: "Semi-vetrata", text: "Luce naturale senza esporre l’interno." },
      { title: "Vetrata", text: "Accoglienza luminosa per atrii e case contemporanee." },
    ],
    colors: ["Bianco", "Grigio antracite", "Nero", "Rosso bordeaux", "Rovere"],
  },
  "volets-roulants": {
    title: "Tapparelle",
    category: "Tapparelle",
    shortDescription: "Tapparelle manuali o motorizzate, isolamento e oscuramento.",
    description:
      "Le tapparelle proteggono dal sole, dal rumore e dagli sguardi. Installazione in ristrutturazione o nel nuovo, stecche in PVC o alluminio, motorizzazione a filo o radio, e opzioni di sicurezza.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Intercapedine d’aria e manto isolante per estate e inverno.",
      },
      {
        title: "Isolamento acustico",
        text: "Attenuazione dei rumori esterni a manto abbassato.",
      },
      {
        title: "Sicurezza",
        text: "Stecche rinforzate e blocco automatico secondo le gamme.",
      },
    ],
    models: [
      { title: "Manuale", text: "Cinghia o manovella, soluzione economica e affidabile." },
      { title: "Motorizzata", text: "Comfort quotidiano, compatibile con la domotica." },
      { title: "Ristrutturazione", text: "Cassonetto interno o esterno senza pesanti lavori murari." },
    ],
    colors: ["Bianco", "Grigio", "Beige", "Antracite"],
  },
  "volets-battants": {
    title: "Persiane",
    category: "Tapparelle",
    shortDescription: "Persiane in PVC o alluminio, fascino e protezione.",
    description:
      "Le persiane uniscono tradizione e prestazioni. Aste, barre e croci o stecche piene: adattiamo lo stile alla facciata, con opzione motorizzazione.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Barriera aggiuntiva contro il freddo e il caldo.",
      },
      {
        title: "Isolamento acustico",
        text: "Oscuramento completo e attenuazione dei rumori.",
      },
      {
        title: "Sicurezza",
        text: "Cardini, catenacci e opzioni antieffrazione.",
      },
    ],
    models: [
      { title: "A stecche", text: "Ventilazione e luce filtrata." },
      { title: "Piene", text: "Oscuramento totale e look contemporaneo." },
      { title: "Motorizzate", text: "Apertura di gruppo dall’interno." },
    ],
    colors: ["Bianco", "Verde", "Blu grigio", "Antracite", "Legno"],
  },
  "volets-motorises": {
    title: "Tapparelle motorizzate",
    category: "Tapparelle",
    shortDescription: "Motorizzazione radio o a filo per tapparelle e persiane.",
    description:
      "Automatizza le tapparelle esistenti o nuove: telecomando, orologio solare, box domotica. Un gesto per il comfort, la sicurezza apparente e il risparmio energetico.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Chiusura programmata la sera e apertura all’alba.",
      },
      {
        title: "Isolamento acustico",
        text: "Oscuramento semplice, anche in altezza.",
      },
      {
        title: "Sicurezza",
        text: "Simulazione di presenza e chiusura centralizzata.",
      },
    ],
    models: [
      { title: "A filo", text: "Interruttore a muro, robusto e semplice." },
      { title: "Radio", text: "Telecomando, senza tracce nei muri." },
      { title: "Connesse", text: "Controllo da smartphone e scenari." },
    ],
    colors: ["Bianco", "Grigio", "Antracite"],
  },
  moustiquaires: {
    title: "Zanzariere",
    category: "Zanzariere",
    shortDescription: "Fisse, avvolgibili o plissettate: aera senza insetti.",
    description:
      "Goditi l’aria aperta senza zanzare. Telai discreti, reti resistenti, soluzioni per finestre, porte-finestre e vetrate. Produzione alle misure esatte.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Aerazione naturale, meno climatizzazione.",
      },
      {
        title: "Isolamento acustico",
        text: "Rete leggera, telaio a filo, visibilità preservata.",
      },
      {
        title: "Sicurezza",
        text: "Fissaggi curati, uso quotidiano senza sforzo.",
      },
    ],
    models: [
      { title: "Fisse", text: "Ideali per le finestre poco aperte." },
      { title: "Avvolgibili", text: "Scompaiono nel cassonetto fuori stagione." },
      { title: "Plissettate", text: "Perfette per grandi vetrate e porte." },
    ],
    colors: ["Bianco", "Grigio", "Antracite", "Marrone"],
  },
  "baies-vitrees": {
    title: "Vetrate",
    category: "Finestre",
    shortDescription: "Grandi aperture scorrevoli, luce e comfort.",
    description:
      "Le vetrate trasformano il rapporto con l’esterno. Scorrevoli a 2, 3 o 4 ante, soglie accessibili, vetri ad alte prestazioni e colori coordinati alle finestre.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Vetri a controllo solare e taglio termico.",
      },
      {
        title: "Isolamento acustico",
        text: "Assemblaggi adatti alle facciate esposte.",
      },
      {
        title: "Sicurezza",
        text: "Vetro stratificato e ganci multipunto.",
      },
    ],
    models: [
      { title: "Scorrimento classico", text: "Due o tre binari secondo la larghezza." },
      { title: "A scomparsa", text: "Le ante scompaiono nel muro." },
      { title: "Fisso panoramico", text: "Vista libera, ventilazione con anta separata." },
    ],
    colors: ["Bianco", "Grigio antracite", "Nero", "Bicolore"],
  },
  "portes-garage": {
    title: "Porte garage",
    category: "Garage",
    shortDescription: "Sezionali, basculanti o motorizzate, isolate e sicure.",
    description:
      "Installiamo porte garage adatte all’apertura, al soffitto e agli usi. Isolamento, motorizzazione, portoncino e finiture abbinate alla facciata.",
    advantages: [
      {
        title: "Isolamento termico",
        text: "Pannelli sandwich per un garage più confortevole.",
      },
      {
        title: "Isolamento acustico",
        text: "Chiusura morbida, meno risonanza.",
      },
      {
        title: "Sicurezza",
        text: "Rilevamento ostacoli, blocco e codice di accesso.",
      },
    ],
    models: [
      { title: "Sezionale", text: "Si apre a soffitto, risparmio di spazio davanti al garage." },
      { title: "Basculante", text: "Soluzione collaudata, manuale o motorizzata." },
      { title: "Motorizzata", text: "Telecomando, tastierino, illuminazione integrata." },
    ],
    colors: ["Bianco", "Grigio", "Antracite", "Effetto legno"],
  },
};

const faqIt: FaqItem[] = [
  {
    q: "Offrite un preventivo gratuito?",
    a: "Sì. Dopo il primo contatto, visitiamo l’abitazione, rileviamo le misure e prepariamo un preventivo dettagliato senza impegno.",
  },
  {
    q: "I prodotti sono certificati CE?",
    a: "Sì. I nostri infissi rispettano i requisiti europei (marcatura CE) e le prestazioni di isolamento attese in ristrutturazione come nel nuovo.",
  },
  {
    q: "Quali sono i tempi di produzione?",
    a: "In media da 3 a 6 settimane secondo il prodotto, i colori e il periodo. Il termine esatto è indicato sul preventivo.",
  },
  {
    q: "Intervenite anche in appartamento?",
    a: "Sì, in casa, villa, appartamento e locale commerciale. Coordiniamo gli accessi e il cantiere per limitare i disagi.",
  },
  {
    q: "Quale garanzia offrite?",
    a: "Garanzia del produttore sugli infissi e garanzia di posa. L’assistenza post-vendita resta raggiungibile dopo la consegna del lavoro.",
  },
  {
    q: "Potete sostituire vecchie finestre in legno?",
    a: "Sì. Smontiamo l’esistente, adattiamo i telai se necessario e smaltiamo i rifiuti. Una diagnosi viene fatta durante il sopralluogo.",
  },
];

const testimonialsIt: Testimonial[] = [
  { name: "Claire M.", city: "Lyon 3e", text: "Lavoro impeccabile.", rating: 5 },
  { name: "Karim B.", city: "Villeurbanne", text: "Installazione rapida.", rating: 5 },
  { name: "Anne-Sophie L.", city: "Caluire", text: "Qualità davvero ottima.", rating: 5 },
  { name: "Julien P.", city: "Bron", text: "Preventivo chiaro, posa curata, squadra puntuale.", rating: 5 },
  { name: "Nadia R.", city: "Écully", text: "Finestre perfettamente a tenuta, finiture impeccabili.", rating: 5 },
];

export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "fr") return product;
  const copy = productsIt[product.slug];
  if (!copy) return product;
  return { ...product, ...copy };
}

export function localizeFaq(items: FaqItem[], locale: Locale): FaqItem[] {
  if (locale === "fr") return items;
  return items.map((item, i) => faqIt[i] ?? item);
}

export function localizeTestimonials(items: Testimonial[], locale: Locale): Testimonial[] {
  if (locale === "fr") return items;
  return items.map((item, i) => testimonialsIt[i] ?? item);
}

export const productGroups = {
  fr: [
    { title: "Fenêtres PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "Portes d'entrée", slugs: ["portes-entree"] },
    { title: "Volets", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "Moustiquaires", slugs: ["moustiquaires"] },
    { title: "Portes de garage", slugs: ["portes-garage"] },
  ],
  it: [
    { title: "Finestre PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "Porte d'ingresso", slugs: ["portes-entree"] },
    { title: "Tapparelle", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "Zanzariere", slugs: ["moustiquaires"] },
    { title: "Porte garage", slugs: ["portes-garage"] },
  ],
} as const;
