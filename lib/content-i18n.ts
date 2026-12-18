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

const productsAr: Record<string, ProductCopy> = {
  "fenetres-pvc": {
    title: "نوافذ PVC",
    category: "نوافذ",
    shortDescription: "نوافذ PVC حسب المقاس، عزل حراري وصوتي، وأمان معزز.",
    description:
      "تُصنع نوافذنا من PVC حسب المقاس لكل فتحة. بروفيلات متعددة الغرف، زجاج عالي الأداء ومفصلات معتمدة: راحة دائمة، صيانة سهلة وتشطيب أنيق من الأبيض الكلاسيكي إلى الألوان العصرية.",
    advantages: [
      {
        title: "عزل حراري",
        text: "زجاج مزدوج أو ثلاثي وبروفيلات عالية الكفاءة للحد من فقدان الحرارة.",
      },
      {
        title: "عزل صوتي",
        text: "زجاج عازل للصوت لهدوء أكبر داخل المنزل حتى في وسط المدينة.",
      },
      {
        title: "الأمان",
        text: "مفصلات ونقاط إغلاق وزجاج مصفح حسب مستوى الحماية المطلوب.",
      },
    ],
    models: [
      { title: "فتح مائل / قلاب", text: "تهوية آمنة وفتح كامل حسب الحاجة." },
      { title: "منزلق", text: "توفير للمساحة وفتحات واسعة نحو الخارج." },
      { title: "ثابت / محوري", text: "إضاءة طبيعية أو تهوية موجهة." },
    ],
    colors: ["أبيض", "رمادي أنثراسيت", "أسود", "بلوط ذهبي", "رمادي فاتح"],
  },
  "portes-entree": {
    title: "أبواب المدخل",
    category: "أبواب",
    shortDescription: "أبواب مدخل عازلة وآمنة وقابلة للتخصيص.",
    description:
      "باب المدخل هو واجهة منزلك. نوفر موديلات من PVC أو الألمنيوم أو مختلطة، مع عزل حراري وأقفال متعددة النقاط وتشكيلة واسعة من التصاميم والزجاج والمقابض.",
    advantages: [
      {
        title: "عزل حراري",
        text: "ألواح عازلة وحشوات محيطية لمدخل مريح ومغلق بإحكام.",
      },
      {
        title: "عزل صوتي",
        text: "تقليل ضوضاء الدرج والشارع والمدخل.",
      },
      {
        title: "الأمان",
        text: "قفل من 5 نقاط، أسطوانة أمان ومفصلات مقاومة للخلع.",
      },
    ],
    models: [
      { title: "لوح كامل", text: "خصوصية قصوى وتصاميم عصرية أو كلاسيكية." },
      { title: "نصف زجاجي", text: "إضاءة طبيعية دون كشف الداخل." },
      { title: "زجاجي", text: "استقبال مشرق للمداخل والمنازل الحديثة." },
    ],
    colors: ["أبيض", "رمادي أنثراسيت", "أسود", "أحمر بوردو", "خشب البلوط"],
  },
  "volets-roulants": {
    title: "مصراع دوار",
    category: "مصاريع",
    shortDescription: "مصاريع دوارة يدوية أو كهربائية، عزل وتعتيم.",
    description:
      "تحمي المصاريع الدوارة من الشمس والضوضاء والتطفل. تركيب في التجديد أو البناء الجديد، شرائح PVC أو ألمنيوم، تشغيل سلكي أو لاسلكي مع خيارات أمان.",
    advantages: [
      {
        title: "عزل حراري",
        text: "طبقة هواء وستارة عازلة لصيف أكثر برودة وشتاء أكثر دفئاً.",
      },
      {
        title: "عزل صوتي",
        text: "تخفيف الضجيج الخارجي عند إغلاق المصراع.",
      },
      {
        title: "الأمان",
        text: "شرائح مقواة وقفل أوتوماتيكي حسب الفئة.",
      },
    ],
    models: [
      { title: "يدوي", text: "حزام أو ذراع، حل اقتصادي وموثوق." },
      { title: "كهربائي", text: "راحة يومية ومتوافق مع المنزل الذكي." },
      { title: "للتجديد", text: "صندوق داخلي أو خارجي دون أعمال بناء كبيرة." },
    ],
    colors: ["أبيض", "رمادي", "بيج", "أنثراسيت"],
  },
  "volets-battants": {
    title: "مصراع مفصلي",
    category: "مصاريع",
    shortDescription: "مصاريع مفصلية من PVC أو الألمنيوم، أناقة وحماية.",
    description:
      "تجمع المصاريع المفصلية بين الطابع التقليدي والأداء الحديث. شرائح مفتوحة أو مغلقة بالكامل: نكيّف التصميم مع واجهة منزلك مع خيار التشغيل الكهربائي.",
    advantages: [
      {
        title: "عزل حراري",
        text: "حاجز إضافي ضد البرد والحرارة.",
      },
      {
        title: "عزل صوتي",
        text: "تعتيم كامل وتخفيف للضوضاء.",
      },
      {
        title: "الأمان",
        text: "مفصلات وأقفال وخيارات مقاومة للاقتحام.",
      },
    ],
    models: [
      { title: "بشرائح", text: "تهوية وإضاءة مفلترة." },
      { title: "مغلق بالكامل", text: "تعتيم تام ومظهر عصري." },
      { title: "كهربائي", text: "فتح جماعي من داخل المنزل." },
    ],
    colors: ["أبيض", "أخضر", "أزرق رمادي", "أنثراسيت", "خشبي"],
  },
  "volets-motorises": {
    title: "مصاريع كهربائية",
    category: "مصاريع",
    shortDescription: "تحكم لاسلكي أو سلكي للمصاريع الدوارة والمفصلية.",
    description:
      "حوّل مصاريعك الحالية أو الجديدة إلى أوتوماتيكية: جهاز تحكم عن بُعد، مؤقت شمسي، أو ربط بالمنزل الذكي. لمسة واحدة للراحة والأمان وتوفير الطاقة.",
    advantages: [
      {
        title: "عزل حراري",
        text: "إغلاق مبرمج مساءً وفتح عند الفجر.",
      },
      {
        title: "عزل صوتي",
        text: "تعتيم سهل حتى للنوافذ المرتفعة.",
      },
      {
        title: "الأمان",
        text: "محاكاة التواجد في المنزل وإغلاق مركزي.",
      },
    ],
    models: [
      { title: "سلكي", text: "مفتاح جداري متين وبسيط." },
      { title: "لاسلكي", text: "جهاز تحكم عن بُعد دون تكسير الجدران." },
      { title: "متصل بالهاتف", text: "تحكم عبر الهاتف الذكي وسيناريوهات تلقائية." },
    ],
    colors: ["أبيض", "رمادي", "أنثراسيت"],
  },
  moustiquaires: {
    title: "شبك البعوض",
    category: "شبك البعوض",
    shortDescription: "ثابت أو قابل للطي أو بليسيه: تهوية دون حشرات.",
    description:
      "استمتع بالهواء النقي دون بعوض. إطارات أنيقة، شبك متين، وحلول للنوافذ والأبواب الزجاجية والواجهات. تصنيع بالمقاسات الدقيقة.",
    advantages: [
      {
        title: "عزل حراري",
        text: "تهوية طبيعية وتقليل الاعتماد على التكييف.",
      },
      {
        title: "عزل صوتي",
        text: "شبك خفيف وإطار مدمج يحافظ على وضوح الرؤية.",
      },
      {
        title: "الأمان",
        text: "تثبيت محكم واستخدام يومي سلس دون جهد.",
      },
    ],
    models: [
      { title: "ثابت", text: "مثالي للنوافذ قليلة الفتح." },
      { title: "قابل لللف", text: "يختفي داخل الصندوق خارج الموسم." },
      { title: "بليسيه", text: "مثالي للواجهات الزجاجية والأبواب الكبيرة." },
    ],
    colors: ["أبيض", "رمادي", "أنثراسيت", "بني"],
  },
  "baies-vitrees": {
    title: "واجهات زجاجية",
    category: "نوافذ",
    shortDescription: "فتحات منزلقة واسعة، إضاءة وراحة.",
    description:
      "تغيّر الواجهات الزجاجية علاقة منزلك بالخارج. منزلقة بـ 2 أو 3 أو 4 ضلف، عتبات مريحة، زجاج عالي الكفاءة وألوان متناسقة مع النوافذ.",
    advantages: [
      {
        title: "عزل حراري",
        text: "زجاج عازل للشمس وفاصل حراري.",
      },
      {
        title: "عزل صوتي",
        text: "تركيب مناسب للواجهات المعرضة للضوضاء.",
      },
      {
        title: "الأمان",
        text: "زجاج مصفح وأقفال متعددة النقاط.",
      },
    ],
    models: [
      { title: "انزلاق كلاسيكي", text: "مساران أو ثلاثة حسب العرض." },
      { title: "مخفي داخل الجدار", text: "تختفي الضلف داخل الجدار لفتح كامل." },
      { title: "بانورامي ثابت", text: "إطلالة مفتوحة مع تهوية بضلفة منفصلة." },
    ],
    colors: ["أبيض", "رمادي أنثراسيت", "أسود", "ثنائي اللون"],
  },
  "portes-garage": {
    title: "أبواب المرآب",
    category: "مرآب",
    shortDescription: "مقطعية أو قلاب أو كهربائية، معزولة وآمنة.",
    description:
      "نركب أبواب مرآب مناسبة للفتحة والسقف والاستخدام. عزل حراري، تشغيل كهربائي، باب خدمة مدمج وتشطيبات متناسقة مع الواجهة.",
    advantages: [
      {
        title: "عزل حراري",
        text: "ألواح ساندويتش لمرآب أكثر راحة.",
      },
      {
        title: "عزل صوتي",
        text: "إغلاق سلس وهادئ دون اهتزاز.",
      },
      {
        title: "الأمان",
        text: "حساس عوائق، قفل محكم ورمز دخول.",
      },
    ],
    models: [
      { title: "مقطعي", text: "يفتح نحو السقف ويوفر المساحة أمام المرآب." },
      { title: "قلاب", text: "حل عملي ومجرب، يدوي أو كهربائي." },
      { title: "كهربائي", text: "جهاز تحكم، لوحة مفاتيح وإضاءة مدمجة." },
    ],
    colors: ["أبيض", "رمادي", "أنثراسيت", "مظهر خشبي"],
  },
};

const faqAr: FaqItem[] = [
  {
    q: "هل تقدمون عرض سعر مجاني؟",
    a: "نعم. بعد التواصل الأول، نزور المنزل لأخذ المقاسات وإعداد عرض سعر مفصل دون أي التزام.",
  },
  {
    q: "هل المنتجات معتمدة بشهادة CE؟",
    a: "نعم. جميع منتجاتنا مطابقة للمعايير الأوروبية (علامة CE) وتوفر العزل المطلوب في التجديد والبناء الجديد.",
  },
  {
    q: "ما هي مدة التصنيع؟",
    a: "في المتوسط من 3 إلى 6 أسابيع حسب المنتج والألوان والفترة. يتم تحديد الموعد الدقيق في عرض السعر.",
  },
  {
    q: "هل تعملون أيضاً في الشقق السكنية؟",
    a: "نعم، في المنازل والفيلات والشقق والمحلات التجارية. ننسق العمل ونحافظ على نظافة المكان لتقليل الإزعاج.",
  },
  {
    q: "ما هو الضمان المقدم؟",
    a: "ضمان المصنّع على النوافذ والأبواب وضمان على التركيب. وتبقى خدمة ما بعد البيع متاحة بعد التسليم.",
  },
  {
    q: "هل يمكنكم استبدال النوافذ الخشبية القديمة؟",
    a: "نعم. نقوم بفك النوافذ القديمة وتكييف الإطارات عند الحاجة والتخلص من المخلفات بعد الفحص أثناء المعاينة.",
  },
];

const testimonialsAr: Testimonial[] = [
  { name: "Claire M.", city: "Lyon 3e", text: "عمل متقن للغاية.", rating: 5 },
  { name: "Karim B.", city: "Villeurbanne", text: "تركيب سريع واحترافي.", rating: 5 },
  { name: "Anne-Sophie L.", city: "Caluire", text: "جودة ممتازة حقاً.", rating: 5 },
  { name: "Julien P.", city: "Bron", text: "عرض سعر واضح، تركيب دقيق، وفريق ملتزم بالمواعيد.", rating: 5 },
  { name: "Nadia R.", city: "Écully", text: "نوافذ محكمة الإغلاق وتشطيب رائع.", rating: 5 },
];

const productDictionaries: Partial<Record<Locale, Record<string, ProductCopy>>> = {
  it: productsIt,
  ar: productsAr,
};

const faqDictionaries: Partial<Record<Locale, FaqItem[]>> = {
  it: faqIt,
  ar: faqAr,
};

const testimonialDictionaries: Partial<Record<Locale, Testimonial[]>> = {
  it: testimonialsIt,
  ar: testimonialsAr,
};

export function localizeProduct(product: Product, locale: Locale): Product {
  const copy = productDictionaries[locale]?.[product.slug];
  if (!copy) return product;
  return { ...product, ...copy };
}

export function localizeFaq(items: FaqItem[], locale: Locale): FaqItem[] {
  const localized = faqDictionaries[locale];
  if (!localized) return items;
  return items.map((item, i) => localized[i] ?? item);
}

export function localizeTestimonials(items: Testimonial[], locale: Locale): Testimonial[] {
  const localized = testimonialDictionaries[locale];
  if (!localized) return items;
  return items.map((item, i) => localized[i] ?? item);
}

export const productGroups = {
  it: [
    { title: "Finestre PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "Porte d'ingresso", slugs: ["portes-entree"] },
    { title: "Tapparelle", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "Zanzariere", slugs: ["moustiquaires"] },
    { title: "Porte garage", slugs: ["portes-garage"] },
  ],
  fr: [
    { title: "Fenêtres PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "Portes d'entrée", slugs: ["portes-entree"] },
    { title: "Volets", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "Moustiquaires", slugs: ["moustiquaires"] },
    { title: "Portes de garage", slugs: ["portes-garage"] },
  ],
  ar: [
    { title: "نوافذ PVC", slugs: ["fenetres-pvc", "baies-vitrees"] },
    { title: "أبواب المدخل", slugs: ["portes-entree"] },
    { title: "مصاريع", slugs: ["volets-roulants", "volets-battants", "volets-motorises"] },
    { title: "شبك البعوض", slugs: ["moustiquaires"] },
    { title: "أبواب المرآب", slugs: ["portes-garage"] },
  ],
} as const;
