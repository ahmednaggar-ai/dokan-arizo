/* دكان الاريزو: المنتجات والأسعار والهيدر والسلة. مشترك بين index.html و oils.html و category.html */
"use strict";

/* ===== إعدادات تعدلها ===== */
// رقم واتساب المحل بالصيغة الدولية من غير + (مثال: 2010xxxxxxxx).
// لو سبته فاضي، واتساب هيفتح ويخلي العميل يختار يبعت لمين.
const WHATSAPP = "201558802448";

// بيانات المحل اللي في الفوتر. المواعيد بنظام 24 ساعة: [من، لحد]، و null يعني مقفول
const SHOP = {
  phone: "01558802448",
  address: "جسر السويس، بركة النصر، السلام أول، القاهرة 4642132",
  map: "https://www.google.com/maps/place/%D8%AF%D9%83%D8%A7%D9%86+%D8%A7%D9%84%D8%A7%D8%B1%D9%8A%D8%B2%D9%88/data=!4m2!3m1!1s0x1457f9588141ef8d:0x20482a12593a927",
  hours: [
    ["السبت", [13, 24]],
    ["الأحد", null],
    ["الاتنين", [13, 24]],
    ["التلات", [13, 24]],
    ["الأربع", [13, 24]],
    ["الخميس", [13, 24]],
    ["الجمعة", [13, 24]],
  ],
};

// أقسام المحل، وكل قسم ليه صفحة. الترتيب هنا هو ترتيب الروابط فوق في صفحات الأقسام
const CATS = [
  { slug: "oils", cat: "زيوت", title: "زيوت المحرك" },
  {
    slug: "fluids",
    cat: "سوائل",
    title: "فتيس ورادياتير",
    text: "زيت فتيس أوتوماتيك ومانيوال، ومياه رادياتير جاهزة.",
  },
  {
    slug: "body",
    cat: "فوانيس وبودي",
    title: "فوانيس وبودي",
    text: "فوانيس ومرايات واكصدامات ودفيوزر وعتب.",
  },
  {
    slug: "screens",
    cat: "شاشات",
    title: "شاشات وإضاءة",
    text: "شاشات أندرويد وأمبينت لايت للمقصورة.",
  },
  {
    slug: "electric",
    cat: "كهرباء",
    title: "كهرباء",
    text: "بوجيهات ولمبات وبطاريات.",
  },
  {
    slug: "brakes",
    cat: "فرامل",
    title: "فرامل",
    text: "تيل وطنابير وزيت فرامل.",
  },
  {
    slug: "filters",
    cat: "فلاتر",
    title: "فلاتر",
    text: "فلتر الزيت والهواء والتكييف.",
  },
  {
    slug: "scents",
    cat: "فواحات",
    title: "فواحات",
    text: "فواحات تكييف وتعليق وجيل وزجاج.",
  },
  {
    slug: "accessories",
    cat: "إكسسوارات",
    title: "إكسسوارات",
    text: "دواسات وشواحن ومساحات وحاجات المقصورة.",
  },
];
const pageOf = (cat) => {
  const c = CATS.find((c) => c.cat === cat);
  return c.slug === "oils" ? "oils.html" : "category.html?c=" + c.slug;
};

// "الأكتر طلباً" في الصفحة الرئيسية، وكل منتج منهم بيظهر برضه في صفحة قسمه.
// الأسعار تجريبية. price: 0 معناها "السعر على واتساب". fits: القطعة معمولة لأريزو 5 (ممكن تكتب الموديلات).
// note: ملحوظة بتظهر في صفحة القسم. kind: نوع القطعة، وبيعمل فلتر فوق المنتجات
const PRODUCTS = [
  {
    id: "pads",
    cat: "فرامل",
    name: "طقم تيل فرامل أمامي، رقم \u2066J60-6GN3501080\u2069",
    price: 980,
    fits: true,
    img: "images/p-real-pads.webp",
  },
  {
    id: "disc",
    cat: "فرامل",
    name: "طنبور فرامل أمامي (ديسك)",
    price: 0,
    note: "هنأكد المقاس على موديلك",
    img: "images/p-real-disc.webp",
  },
  {
    id: "air",
    cat: "فلاتر",
    name: "فلتر هواء أريزو 5، رقم \u2066J42-1109111\u2069",
    price: 260,
    fits: true,
    img: "images/p-arrizo-air-filter.webp",
  },
  {
    id: "plugs",
    cat: "كهرباء",
    name: "طقم بوجيهات 4 قطع، رقم \u2066E4G16-3707110\u2069",
    price: 720,
    fits: true,
    img: "images/p-real-plugs.webp",
  },
  {
    id: "oilf",
    cat: "فلاتر",
    name: "فلتر زيت أريزو 5، رقم \u2066480-1012010\u2069",
    price: 190,
    fits: true,
    img: "images/p-arrizo-oil-filter.webp",
  },
  {
    id: "vent",
    cat: "فواحات",
    name: "فواحة تكييف \u2066Areon Vent 7\u2069",
    price: 120,
    img: "images/p-real-areon.webp",
  },
  {
    id: "mats",
    cat: "إكسسوارات",
    name: "طقم دواسات أريزو 5 مجسمة",
    price: 1100,
    fits: true,
    img: "images/p-real-mats.webp",
  },
  {
    id: "holder",
    cat: "إكسسوارات",
    name: "حامل موبايل \u2066Joyroom JR-OK3\u2069",
    price: 299,
    img: "images/p-real-holder.webp",
  },
];
// باقي منتجات الأقسام: بتظهر في صفحة القسم بس. الأسعار استرشادية من أمازون مصر (ديسمبر 2026)
const MORE = [
  {
    id: "mannol-cvt",
    cat: "سوائل",
    name: "زيت فتيس مانول \u2066CVT Variator\u2069، 1 لتر",
    price: 889,
    note: "أوتوماتيك CVT، هنأكد النوع على موديلك",
  },
  {
    id: "profi-cvt",
    cat: "سوائل",
    name: "زيت فتيس \u2066PROFI-CAR CVT\u2069، 1 لتر",
    price: 770,
    note: "أوتوماتيك CVT، هنأكد النوع على موديلك",
  },
  {
    id: "bendix-cvt",
    cat: "سوائل",
    name: "زيت فتيس بندكس \u2066Gold CVT Multi\u2069، 1 لتر",
    price: 375,
    note: "أوتوماتيك CVT، هنأكد النوع على موديلك",
  },
  {
    id: "mannol-gl4",
    cat: "سوائل",
    name: "زيت فتيس مانول \u2066FWD 75W-85 GL-4\u2069، 1 لتر",
    price: 590,
    note: "مانيوال، هنأكد النوع على موديلك",
  },
  {
    id: "kraftmax-gl4",
    cat: "سوائل",
    name: "زيت فتيس \u2066KraftMax 75W-90 GL-4\u2069، 1 لتر",
    price: 290,
    note: "مانيوال، هنأكد النوع على موديلك",
  },
  {
    id: "total-coolant",
    cat: "سوائل",
    name: "مياه رادياتير توتال \u2066Coolelf Auto Supra\u2069، 4 لتر",
    price: 649,
    note: "جاهزة من غير تخفيف",
  },
  {
    id: "shell-coolant",
    cat: "سوائل",
    name: "مياه رادياتير شل \u2066Coolant Essential\u2069، 4 لتر",
    price: 598,
    note: "جاهزة من غير تخفيف",
  },
  {
    id: "mannol-coolant",
    cat: "سوائل",
    name: "مياه رادياتير مانول \u2066G12+\u2069، 5 لتر",
    price: 651,
    note: "جاهزة من غير تخفيف",
  },
  {
    id: "liqui-coolant",
    cat: "سوائل",
    name: "مياه رادياتير ليكوي مولي \u2066RAF 12+\u2069، 1 لتر",
    price: 375,
    note: "جاهزة من غير تخفيف",
  },
  {
    id: "bosch-dot4",
    cat: "فرامل",
    name: "زيت فرامل بوش \u2066DOT 4 HP\u2069، نص لتر",
    price: 381,
  },
  {
    id: "ate-dot4",
    cat: "فرامل",
    name: "زيت فرامل \u2066ATE SL DOT 4\u2069، نص لتر",
    price: 370,
  },
  {
    id: "mannol-dot4",
    cat: "فرامل",
    name: "زيت فرامل مانول \u2066DOT 4\u2069، نص لتر",
    price: 308,
  },
  {
    id: "liqui-dot4",
    cat: "فرامل",
    name: "زيت فرامل ليكوي مولي \u2066DOT 4\u2069، 250 مل",
    price: 375,
  },
  {
    id: "osram-h7",
    cat: "كهرباء",
    name: "لمبة كشاف أوسرام \u2066H7 55W\u2069",
    price: 266,
    note: "راجع مقاس لمبة عربيتك",
  },
  {
    id: "osram-night",
    cat: "كهرباء",
    name: "لمبتين أوسرام \u2066Night Breaker Laser H7\u2069",
    price: 1861,
    note: "راجع مقاس لمبة عربيتك",
  },
  {
    id: "battery",
    cat: "كهرباء",
    name: "بطارية فولتير \u2066AGM 60Ah\u2069",
    price: 7072,
    note: "راجع مقاس البطارية القديمة",
  },
  {
    id: "cabin",
    cat: "فلاتر",
    name: "فلتر تكييف أريزو 5، رقم \u2066J60-8107910\u2069",
    price: 0,
    fits: true,
  },
  {
    id: "trees-black",
    cat: "فواحات",
    name: "معطر تعليق \u2066Little Trees Black Ice\u2069",
    price: 125,
  },
  {
    id: "trees-vanilla",
    cat: "فواحات",
    name: "معطر تعليق \u2066Little Trees Vanillaroma\u2069",
    price: 115,
  },
  {
    id: "trees-vent",
    cat: "فواحات",
    name: "فواحة تكييف \u2066Little Trees New Car\u2069، 4 قطع",
    price: 257,
  },
  {
    id: "trees-can",
    cat: "فواحات",
    name: "علبة معطرة \u2066Little Trees Black Ice\u2069",
    price: 275,
  },
  {
    id: "areon-ken",
    cat: "فواحات",
    name: "علبة معطرة \u2066Areon Ken Black Crystal\u2069",
    price: 250,
  },
  {
    id: "areon-gum",
    cat: "فواحات",
    name: "جيل معطر \u2066Areon Bubble Gum\u2069",
    price: 352,
  },
  {
    id: "areon-passion",
    cat: "فواحات",
    name: "جيل معطر \u2066Areon Passion\u2069",
    price: 355,
  },
  {
    id: "anker",
    cat: "إكسسوارات",
    name: "شاحن سيارة أنكر \u206630W\u2069 بمخرجين",
    price: 405,
  },
  {
    id: "baseus",
    cat: "إكسسوارات",
    name: "شاحن سيارة بيسوس \u206640W\u2069 بمخرجين",
    price: 840,
  },
  {
    id: "shade",
    cat: "إكسسوارات",
    name: "شمسية للزجاج الأمامي بتتطبق",
    price: 124,
  },
  {
    id: "steering",
    cat: "إكسسوارات",
    name: "كسوة دركسيون شكل كربون، مقاس 15 بوصة",
    price: 305,
  },
  {
    id: "wipers",
    cat: "إكسسوارات",
    name: "طقم مساحات بوش \u2066Aerotwin\u2069، 26 و 20 بوصة",
    price: 1256,
    note: "راجع مقاس مساحات عربيتك",
  },
  {
    id: "head-led",
    cat: "فوانيس وبودي",
    kind: "فوانيس",
    name: "فانوس أمامي ليد",
    price: 0,
    fits: "موديل 2016 لـ 2019",
  },
  {
    id: "head-pair",
    cat: "فوانيس وبودي",
    kind: "فوانيس",
    name: "طقم فوانيس أمامية يمين وشمال",
    price: 0,
    fits: "موديل 2016 لـ 2019",
  },
  {
    id: "head-plus",
    cat: "فوانيس وبودي",
    kind: "فوانيس",
    name: "فانوس أمامي أريزو 5 \u2066Plus\u2069",
    price: 0,
    fits: "\u2066Plus\u2069 موديل 2019",
  },
  {
    id: "tail",
    cat: "فوانيس وبودي",
    kind: "فوانيس",
    name: "فانوس خلفي",
    price: 0,
    fits: "موديل 2016",
  },
  {
    id: "fog-rear",
    cat: "فوانيس وبودي",
    kind: "فوانيس",
    name: "فانوس شبورة خلفي",
    price: 0,
    fits: true,
  },
  {
    id: "mirror",
    cat: "فوانيس وبودي",
    kind: "مرايات",
    name: "مراية جنب بإشارة",
    price: 0,
    fits: true,
  },
  {
    id: "mirror-heat",
    cat: "فوانيس وبودي",
    kind: "مرايات",
    name: "مراية جنب بتسخين",
    price: 0,
    fits: true,
  },
  {
    id: "mirror-elec",
    cat: "فوانيس وبودي",
    kind: "مرايات",
    name: "مراية جنب كهربا",
    price: 0,
    fits: true,
  },
  {
    id: "bumper-front",
    cat: "فوانيس وبودي",
    kind: "اكصدامات",
    name: "اكصدام أمامي بالشبكة",
    price: 0,
    fits: "موديل 2016 لـ 2019",
  },
  {
    id: "bumper-gx",
    cat: "فوانيس وبودي",
    kind: "اكصدامات",
    name: "اكصدام أمامي أريزو \u2066GX\u2069",
    price: 0,
    note: "لفئة GX، هنأكد على موديلك",
  },
  {
    id: "bumper-rear",
    cat: "فوانيس وبودي",
    kind: "اكصدامات",
    name: "اكصدام خلفي",
    price: 0,
    fits: "موديل 2016 لـ 2019",
  },
  {
    id: "bumper-rear24",
    cat: "فوانيس وبودي",
    kind: "اكصدامات",
    name: "اكصدام خلفي مدهون بالدفيوزر",
    price: 0,
    fits: "موديل 2024",
  },
  {
    id: "grille",
    cat: "فوانيس وبودي",
    kind: "اكصدامات",
    name: "شبكة أمامية كروم",
    price: 0,
    fits: true,
  },
  {
    id: "diffuser",
    cat: "فوانيس وبودي",
    kind: "دفيوزر وعتب",
    name: "دفيوزر خلفي بشكل 4 شكمانات",
    price: 0,
    note: "مقاس عام، هنأكد التركيب على موديلك",
  },
  {
    id: "corners",
    cat: "فوانيس وبودي",
    kind: "دفيوزر وعتب",
    name: "زوايا للاكصدام الخلفي، قطعتين",
    price: 0,
    note: "مقاس عام",
  },
  {
    id: "skirts",
    cat: "فوانيس وبودي",
    kind: "دفيوزر وعتب",
    name: "طقم عتب جانبي كربون",
    price: 0,
    note: "الصورة للشكل، والمقاس يتأكد على موديلك",
  },
  {
    id: "sill",
    cat: "فوانيس وبودي",
    kind: "دفيوزر وعتب",
    name: "شريط حماية لعتبة الباب شكل كربون",
    price: 0,
    note: "بيتقص على المقاس",
  },
  {
    id: "screen-tesla",
    cat: "شاشات",
    name: "شاشة أندرويد طولية بفتحات التكييف",
    price: 0,
    fits: "موديل 2016 لـ 2018",
  },
  {
    id: "screen-9",
    cat: "شاشات",
    name: "شاشة أندرويد 9 بوصة",
    price: 0,
    note: "محتاجة فريم على مقاس عربيتك",
  },
  {
    id: "fascia",
    cat: "شاشات",
    name: "فريم شاشة أندرويد للتابلوه",
    price: 0,
    fits: true,
  },
  {
    id: "screen-port",
    cat: "شاشات",
    name: "شاشة متنقلة 11.4 بوصة \u2066CarPlay\u2069 و \u2066Android Auto\u2069",
    price: 0,
    note: "بتتحط على التابلوه من غير فك",
  },
  {
    id: "ambient-18",
    cat: "شاشات",
    name: "طقم أمبينت لايت: شرايط وحلقات سماعات وإضاءة أرضية",
    price: 0,
    note: "مقاس عام",
  },
  {
    id: "ambient-app",
    cat: "شاشات",
    name: "طقم أمبينت لايت بتحكم من الموبايل",
    price: 0,
    note: "مقاس عام",
  },
].map((p) => ({ ...p, img: `images/p-real-${p.id}.webp` }));
// طقم الزيت: راجع سعر اللتر وعدد اللترات وسعر الطقم
const KIT = { liters: 4, liter: 675, price: 3040 };
const EXTRA = [
  {
    id: "kit",
    name: `طقم الزيت: ${KIT.liters} لتر كاسترول \u2066EDGE 5W-30\u2069 وفلتر زيت وفلتر هواء`,
    price: KIT.price,
    img: "images/kit-castrol-1l.webp",
  },
];
// شركات الزيوت بترتيب ظهورها في صفحة الزيوت
const BRANDS = [
  { id: "castrol", name: "كاسترول", en: "Castrol" },
  { id: "shell", name: "شل", en: "Shell" },
  { id: "mobil", name: "موبيل", en: "Mobil" },
  { id: "total", name: "توتال", en: "TotalEnergies" },
  { id: "liqui", name: "ليكوي مولي", en: "LIQUI MOLY" },
  { id: "motul", name: "موتول", en: "Motul" },
];
// الأسعار استرشادية من تقارير السوق (سبتمبر لديسمبر 2026)، عدّلها على سعر محلك.
// sizes: أحجام العبوات باللتر وسعر كل حجم. 0 معناها "السعر على واتساب"، اكتب السعر وهيظهر لوحده.
// km: التغيير كل كام ألف كيلو. photo: حجم العبوة اللي في الصورة، ولو مش مكتوب يبقى 4.
const FULL = "تخليقي بالكامل",
  SEMI = "نصف تخليقي",
  MINERAL = "معدني";
const OILS = [
  {
    brand: "castrol",
    id: "edge-5w30",
    line: "EDGE",
    grade: "5W-30",
    type: FULL,
    km: 10,
    sizes: { 1: 675, 4: 2500 },
    spec: "API SN · ACEA A5/B5",
    text: "خفيف، وبيوصل لأجزاء الموتور بسرعة وهو بارد.",
  },
  {
    brand: "castrol",
    id: "edge-5w40",
    line: "EDGE",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 2420 },
    spec: "API SN/CF · ACEA A3/B4",
    text: "أتقل من الـ 5W-30 والموتور سخن، ومناسب أكتر للحر.",
  },
  {
    brand: "castrol",
    id: "magnatec-10w40",
    line: "MAGNATEC",
    grade: "10W-40",
    type: SEMI,
    km: 5,
    sizes: { 1: 0, 4: 0, 5: 1499 },
    spec: "API SN",
    text: "معمول لزحمة المدينة، والوقوف والتشغيل كل شوية.",
  },
  {
    brand: "castrol",
    id: "gtx-20w50",
    line: "GTX",
    grade: "20W-50",
    type: MINERAL,
    km: 5,
    sizes: { 4: 0 },
    spec: "API SL",
    text: "للموتورات القديمة، وينفع للعربيات اللي ماشية بالغاز الطبيعي.",
  },
  {
    brand: "castrol",
    id: "gtx-high-mileage",
    line: "GTX High Mileage",
    grade: "20W-50",
    type: MINERAL,
    km: 5,
    sizes: { 4: 0 },
    spec: "API SG/CD",
    text: "للموتور اللي مشي مسافات طويلة.",
  },
  {
    brand: "castrol",
    id: "edge-10w60",
    line: "EDGE",
    grade: "10W-60",
    type: FULL,
    km: 10,
    sizes: { 4: 0 },
    spec: "API SN · ACEA A3/B4",
    text: "لموتورات الأداء العالي، مش الاختيار المعتاد لأريزو 5.",
  },

  {
    brand: "shell",
    id: "shell-ultra-5w30",
    line: "Helix Ultra",
    grade: "5W-30",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0 },
    spec: "API SP · ACEA A3/B4",
    text: "أعلى فئة في زيوت شل هيلكس، ولزوجته خفيفة.",
  },
  {
    brand: "shell",
    id: "shell-ultra-5w40",
    line: "Helix Ultra",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 2696, 5: 3089 },
    spec: "",
    text: "نفس فئة ألترا، بس أتقل والموتور سخن.",
  },
  {
    brand: "shell",
    id: "shell-hx8-5w40",
    line: "Helix HX8",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 4: 0 },
    spec: "API SN/CF · ACEA A3/B4",
    text: "تخليقي بالكامل، وفئته تحت الألترا على طول.",
  },
  {
    brand: "shell",
    id: "shell-hx5-15w50",
    line: "Helix HX5",
    grade: "15W-50",
    type: MINERAL,
    km: 5,
    sizes: { 1: 0, 4: 1375 },
    spec: "API SL/CF",
    text: "اختيار اقتصادي لتغيير كل 5,000 كم.",
  },

  {
    brand: "mobil",
    id: "mobil-1-5w40",
    line: "Mobil 1 FS",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 2650 },
    spec: "",
    text: "أعلى فئة عند موبيل، ومعمول لحماية الموتور من التآكل.",
  },
  {
    brand: "mobil",
    id: "mobil-1-5w50",
    line: "Mobil 1",
    grade: "5W-50",
    type: FULL,
    km: 10,
    sizes: { 4: 0 },
    spec: "",
    text: "لزوجة عالية للسواقة الشديدة، مش الاختيار المعتاد لأريزو 5.",
  },
  {
    brand: "mobil",
    id: "mobil-xhp-15w50",
    line: "Mobil Super XHP",
    grade: "15W-50",
    type: "",
    km: 5,
    sizes: { 4: 1495 },
    spec: "",
    text: "لتغيير كل 5,000 كم، زي ما مكتوب على العبوة.",
  },
  {
    brand: "mobil",
    id: "mobil-special-20w50",
    line: "Mobil Special",
    grade: "20W-50",
    type: "",
    km: 3,
    sizes: { 1: 0, 4: 0 },
    spec: "",
    text: "لتغيير كل 3,000 كم، وأنسب للموتورات القديمة.",
  },

  {
    brand: "total",
    id: "total-ineo-5w30",
    line: "Quartz INEO MC3",
    grade: "5W-30",
    type: FULL,
    km: 10,
    sizes: { 1: 780, 4: 2950 },
    spec: "API SN PLUS/CF · ACEA C3",
    text: "رماده قليل، فبيحافظ على دبة البيئة.",
    photo: 1,
  },
  {
    brand: "total",
    id: "total-9000-5w40",
    line: "Quartz 9000",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0, 5: 0 },
    spec: "API SN/CF · ACEA A3/B4",
    text: "للبنزين والديزل، ولكل ظروف السواقة.",
    photo: 1,
  },
  {
    brand: "total",
    id: "total-7000-10w40",
    line: "Quartz 7000",
    grade: "10W-40",
    type: SEMI,
    km: 5,
    sizes: { 1: 390, 4: 1415, 5: 1700 },
    spec: "API SN/CF · ACEA A3/B4",
    text: "وسط بين المعدني والتخليقي بالكامل في السعر.",
    photo: 1,
  },
  {
    brand: "total",
    id: "total-5000-20w50",
    line: "Quartz 5000",
    grade: "20W-50",
    type: MINERAL,
    km: 5,
    sizes: { 1: 297, 4: 1145 },
    spec: "API SL",
    text: "زيت تقيل واقتصادي، وأنسب للموتورات القديمة.",
  },

  {
    brand: "liqui",
    id: "liqui-special-5w30",
    line: "Special Tec AA",
    grade: "5W-30",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0, 5: 0 },
    spec: "API SQ · ILSAC GF-7A",
    text: "معمول لموتورات البنزين الآسيوية والأمريكية.",
  },
  {
    brand: "liqui",
    id: "liqui-molygen-5w40",
    line: "Molygen New Generation",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0, 5: 0 },
    spec: "API SN · ACEA A3/B4",
    text: "فيه إضافة موليجن اللي بتقلل الاحتكاك.",
  },
  {
    brand: "liqui",
    id: "liqui-toptec-5w40",
    line: "Top Tec 4100",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 4: 0, 5: 0 },
    spec: "API SQ · ACEA C3",
    text: "رماده قليل، ومناسب للعربيات الأوروبية الحديثة.",
  },
  {
    brand: "liqui",
    id: "liqui-molygen-10w40",
    line: "Molygen New Generation",
    grade: "10W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0, 5: 0 },
    spec: "API SN · ACEA A3/B4",
    text: "نفس إضافة موليجن بلزوجة أتقل.",
  },

  {
    brand: "motul",
    id: "motul-econergy-5w30",
    line: "8100 Eco-nergy",
    grade: "5W-30",
    type: FULL,
    km: 10,
    sizes: { 5: 0 },
    spec: "API SP · ACEA A5/B5",
    text: "لزوجته خفيفة عشان يوفر في البنزين.",
    photo: 5,
  },
  {
    brand: "motul",
    id: "motul-xcess-5w40",
    line: "8100 X-cess gen2",
    grade: "5W-40",
    type: FULL,
    km: 10,
    sizes: { 1: 0, 4: 0, 5: 0 },
    spec: "API SP · ACEA A3/B4",
    text: "للعربيات الحديثة والموتورات القوية.",
  },
  {
    brand: "motul",
    id: "motul-4100-10w40",
    line: "4100 SYN-nergy",
    grade: "10W-40",
    type: "تكنولوجيا تخليقية",
    km: 5,
    sizes: { 4: 0, 5: 0 },
    spec: "API SP/CF · ACEA A3/B4",
    text: "للبنزين والديزل، بتيربو أو من غير.",
  },
  {
    brand: "motul",
    id: "motul-4100-15w50",
    line: "4100 SYN-nergy",
    grade: "15W-50",
    type: "تكنولوجيا تخليقية",
    km: 5,
    sizes: { 4: 0, 5: 0 },
    spec: "API SP · ACEA A3/B4",
    text: "للعربيات اللي مشيت كتير، وبيقلل استهلاك الزيت.",
  },
].map((o) => ({
  ...o,
  photo: o.photo || 4,
  img: `images/${o.brand === "castrol" ? "castrol" : "oil"}-${o.id}.webp`,
}));
// كل حجم منتج لوحده في السلة. الـ 4 لتر رقمه من غير زيادة، والباقي زي edge-5w30@1
const OIL_1L = { "edge-5w30": "images/castrol-edge-5w30-1l.webp" };
const oilItem = (o, l) => {
  // \u2066 و \u2069 بيثبتوا ترتيب الإنجليزي جوه الجملة العربي
  const own = l === 1 && OIL_1L[o.id];
  return {
    id: l === 4 ? o.id : `${o.id}@${l}`,
    size: l,
    price: o.sizes[l],
    cat: "زيوت",
    img: own || o.img,
    photo: own ? 1 : o.photo,
    name: `زيت ${BRANDS.find((b) => b.id === o.brand).name} \u2066${o.line} ${o.grade}\u2069 عبوة ${l} لتر`,
  };
};
const OIL_ITEMS = OILS.flatMap((o) =>
  Object.keys(o.sizes).map((l) => oilItem(o, +l)),
);
// الزيت اللي بيظهر أول واحد في منتجات الصفحة الرئيسية، بنفس اسمه وسعره في صفحة الزيوت
PRODUCTS.unshift({
  ...OIL_ITEMS.find((p) => p.id === "edge-5w30"),
  img: "images/p-real-castrol.webp",
});
const SCENTS = [
  {
    name: "عود",
    hint: "خشبي ودافي",
    text: "ريحة خشبية تقيلة بتفضل في المقصورة، ومناسبة للشتا والمشاوير الطويلة.",
    c: "#C9772B",
  },
  {
    name: "فانيليا",
    hint: "حلو وهادي",
    text: "ريحة حلوة وهادية من غير ما تبقى تقيلة في الزحمة.",
    c: "#E8C98A",
  },
  {
    name: "ليمون",
    hint: "منعش وخفيف",
    text: "ريحة منعشة بتفوّق الصبح وبتغطي على ريحة الأكل والسجاير.",
    c: "#B9C832",
  },
  {
    name: "قهوة",
    hint: "قوي ومحمّص",
    text: "ريحة بن محمّص لأصحاب المشاوير بدري.",
    c: "#7A4A2B",
  },
];
// "عربيتك بتشتكي من إيه؟": كل شكوى وسببها المحتمل والقطع اللي بتحلها (أرقام منتجات من فوق).
// stop: تحذير بيظهر لو المشكلة فيها خطر. راجع الكلام ده مع الميكانيكي بتاعك
const FAULTS = [
  {
    name: "صفارة مع الفرامل",
    cause: "غالباً تيل الفرامل قرب يخلص. غيّره قبل ما ياكل في الطنبور.",
    items: ["pads", "disc"],
  },
  {
    name: "دواسة الفرامل بتغوّط",
    cause: "ممكن زيت الفرامل ناقص أو قديم، أو فيه تهريب.",
    stop: "متسوقش العربية قبل ما الفرامل تتكشف.",
    items: ["bosch-dot4", "ate-dot4", "mannol-dot4"],
  },
  {
    name: "الحرارة بتعلى",
    cause: "ممكن مياه الرادياتير ناقصة أو فيه تهريب.",
    stop: "اقف واطفي الموتور، ومتفتحش غطا الرادياتير وهو سخن.",
    items: ["total-coolant", "shell-coolant", "mannol-coolant"],
  },
  {
    name: "التكييف ضعيف",
    cause:
      "ابدأ بفلتر التكييف، لأنه لما بيتسد الهوا بيقل. لو متحسنش يبقى التكييف محتاج كشف.",
    items: ["cabin"],
  },
  {
    name: "الموتور بيرعش",
    cause: "ممكن البوجيهات خلصت أو فلتر الهوا مسدود.",
    items: ["plugs", "air"],
  },
  {
    name: "بتدور بالعافية",
    cause: "غالباً البطارية ضعفت. ولو البطارية سليمة، راجع البوجيهات.",
    items: ["battery", "plugs"],
  },
  {
    name: "النقلات بتنتش",
    cause: "ممكن زيت الفتيس ناقص أو قديم. ابعتلنا موديلك عشان نأكد النوع.",
    items: ["mannol-cvt", "mannol-gl4"],
  },
  {
    name: "النور ضعيف بالليل",
    cause: "ممكن اللمبة ضعفت أو الفانوس نفسه اصفرّ.",
    items: ["osram-h7", "osram-night", "head-led"],
  },
];

// منتجات قسم: الأكتر طلباً الأول وبعده الباقي
const inCat = (cat) => [...PRODUCTS, ...MORE].filter((p) => p.cat === cat);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) => n.toLocaleString("en-US") + " ج.م";
const ASK = "السعر على واتساب",
  priceOf = (p) => (p.price ? money(p.price) : ASK);
const icon = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ===== الهيدر ===== */
const top_ = $("#top"),
  nav = $("#nav"),
  menuBtn = $("#menuBtn");
const setMenu = (on) => {
  nav.classList.toggle("open", on);
  top_.classList.toggle("menu", on);
  menuBtn.setAttribute("aria-expanded", on);
};
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = (e) => {
  if (e.target.closest("a")) setMenu(false);
};

/* ===== روابط الأقسام فوق في صفحات الأقسام ===== */
const drawCatNav = (now) => {
  $("#catNav").innerHTML = CATS.map(
    (c) =>
      `<a href="${pageOf(c.cat)}"${c.slug === now ? ' aria-current="page"' : ""}>${c.title}</a>`,
  ).join("");
  $("#catNav [aria-current]").scrollIntoView({
    block: "nearest",
    inline: "center",
    behavior: "instant",
  }); // على الموبايل الشريط بيتسحب
};

/* ===== الفوتر ===== */
{
  const at = $("#film") ? "" : "index.html";
  const clock = (h) =>
    h === 24 || h === 0
      ? "12 بالليل"
      : h === 12
        ? "12 الضهر"
        : h < 12
          ? h + " الصبح"
          : h - 12 + (h < 16 ? " الضهر" : h < 19 ? " العصر" : " بالليل");
  // اليوم والساعة بتوقيت القاهرة، حتى لو جهاز العميل على توقيت تاني
  const now = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Cairo",
      weekday: "short",
      hour: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  const today = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(
      now.weekday,
    ),
    slot = SHOP.hours[today][1];
  const open = slot && +now.hour >= slot[0] && +now.hour < slot[1];
  $("#footer").innerHTML = `<div class="wrap">
    <div>
      <a class="logo" href="${at || "#film"}"><img src="images/logo.webp" alt="" width="62" height="62">دكان الاريزو</a>
      <p>قطع غيار وزيوت وإكسسوارات لعربيات أريزو 5. متجر مستقل، مش تابع لشركة شيري.</p>
      <nav aria-label="روابط"><a href="${at}#cats">الأقسام</a><a href="${at}#products">المنتجات</a><a href="oils.html">زيوت المحرك</a><a href="${at}#kit">طقم الزيت</a><a href="${at}#check">عربيتك بتشتكي؟</a><a href="${at}#ask">صوّر القطعة</a></nav>
    </div>
    <address>
      <h2>زورنا أو كلمنا</h2>
      <a class="tel" href="tel:+2${SHOP.phone}" dir="ltr">${SHOP.phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3")}</a>
      <p>${SHOP.address}</p>
      <a class="btn amber" href="${SHOP.map}" target="_blank" rel="noopener">افتح المكان على الخريطة</a>
    </address>
    <div>
      <h2>مواعيد المحل <span class="${open ? "open" : ""}">${open ? "مفتوح دلوقتي" : "مقفول دلوقتي"}</span></h2>
      <dl>${SHOP.hours.map(([d, h], i) => `<div${i === today ? ' class="today"' : ""}><dt>${d}</dt><dd>${h ? `${clock(h[0])} لـ ${clock(h[1])}` : "مقفول"}</dd></div>`).join("")}</dl>
    </div>
  </div>`;
}

/* ===== موديل العربية ===== */
const find = (id) =>
  PRODUCTS.find((p) => p.id === id) ||
  MORE.find((p) => p.id === id) ||
  OIL_ITEMS.find((p) => p.id === id) ||
  EXTRA.find((p) => p.id === id) ||
  (id.startsWith("scent:") && {
    id,
    name: "فواحة زجاج، ريحة " + id.slice(6),
    price: 150,
    img: "images/cat-fresh.webp",
  });
let year = "2022";
try {
  year = localStorage.getItem("dokan-year") || year;
} catch {}
const setYear = (y) => {
  year = y;
  try {
    localStorage.setItem("dokan-year", y);
  } catch {}
};

/* ===== الحساب =====
   الدخول نفسه في login.js. هنا إيميل اللي داخل بس، عشان الزرار اللي في الهيدر */
// true: الدخول من غير أي تحقق، وبيودي على لوحة الأرقام. خليها false قبل ما الموقع ينزل للعملاء
const OPEN_LOGIN = true;
let user = "";
try {
  user = localStorage.getItem("dokan-user") || "";
} catch {}
const drawUser = () => {
  $("#userBtn span").textContent = user ? "حسابي" : "دخول";
  $("#userBtn").classList.toggle("in", !!user);
  $("#userBtn").href = user && OPEN_LOGIN ? "dashboard.html" : "login.html";
};
const setUser = (mail) => {
  user = mail;
  try {
    localStorage.setItem("dokan-user", mail);
  } catch {}
  drawUser();
};
drawUser();

/* ===== السلة ===== */
let cart = {},
  sent = null; // آخر طلب اتفتح في واتساب، عشان يقدر يرجّعه
try {
  cart = JSON.parse(localStorage.getItem("dokan-cart")) || {};
} catch {}
for (const id in cart) if (!find(id) || !(cart[id] > 0)) delete cart[id];
const drawer = $("#drawer"),
  veil = $("#veil"),
  countEl = $("#cartCount");
function drawCart() {
  const items = Object.entries(cart),
    n = items.reduce((s, [, q]) => s + q, 0),
    total = items.reduce((s, [id, q]) => s + (find(id).price || 0) * q, 0);
  const open = items.some(([id]) => !find(id).price),
    sum = !open
      ? money(total)
      : total
        ? money(total) + " + اللي سعره على واتساب"
        : ASK;
  countEl.textContent = n;
  countEl.hidden = !n;
  $("#cartList").innerHTML =
    items
      .map(([id, q]) => {
        const p = find(id);
        return `<li><img src="${p.img}" alt=""><div><b>${p.name.replace(/\w+(-\w+)+/g, '<span class="nb">$&</span>')}</b>${priceOf(p)}<div class="row"><span class="qty"><button data-q="1" data-id="${id}" aria-label="زوّد">${icon("plus")}</button><span>${q}</span><button data-q="-1" data-id="${id}" aria-label="قلل">${icon("minus")}</button></span><button class="remove" data-del="${id}" aria-label="حذف ${p.name} من السلة">${icon("trash")}حذف</button></div></div></li>`;
      })
      .join("") ||
    (sent
      ? '<li class="empty"><b>طلبك اتفتح في واتساب</b>دوس إرسال هناك عشان يوصلنا. لو مبعتوش، رجّع السلة زي ما كانت.<button class="btn" data-undo>رجّع السلة</button></li>'
      : "") ||
    '<li class="empty">السلة فاضية. دوس على + جنب أي قطعة عشان تضيفها.</li>';
  $("#cartFoot").hidden = !n;
  $("#cartClear").hidden = items.length < 2;
  $("#cartTotal").textContent = sum;
  const msg =
    "طلب من دكان الاريزو (أريزو 5 موديل " +
    year +
    "):\n" +
    items
      .map(
        ([id, q]) =>
          `${q} × ${find(id).name} = ${find(id).price ? money(find(id).price * q) : "محتاج السعر"}`,
      )
      .join("\n") +
    "\nالإجمالي: " +
    sum;
  $("#checkout").href =
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  try {
    localStorage.setItem("dokan-cart", JSON.stringify(cart));
  } catch {}
}
function add(id, from) {
  sent = null;
  cart[id] = (cart[id] || 0) + 1;
  drawCart();
  const bump = () => {
    countEl.classList.remove("bump");
    void countEl.offsetWidth;
    countEl.classList.add("bump");
  };
  if (!from || calm) return bump();
  const a = from.getBoundingClientRect(),
    b = $("#cartOpen").getBoundingClientRect(),
    img = new Image();
  img.src = find(id).img;
  img.className = "fly";
  img.alt = "";
  Object.assign(img.style, {
    left: a.left + "px",
    top: a.top + "px",
    width: a.width + "px",
    height: a.height + "px",
  });
  document.body.append(img);
  const dx = b.left + b.width / 2 - a.left - a.width / 2,
    dy = b.top + b.height / 2 - a.top - a.height / 2;
  img.animate(
    [
      { transform: "none" },
      {
        transform: `translate(${dx * 0.5}px,${dy * 0.5 - 90}px) scale(.55) rotate(-9deg)`,
        offset: 0.5,
      },
      { transform: `translate(${dx}px,${dy}px) scale(.06)`, opacity: 0.5 },
    ],
    { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" },
  ).onfinish = () => {
    img.remove();
    bump();
  };
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (!b) return;
  const box = b.closest(".card,.oil,.equation,.fix li");
  add(b.dataset.add, box && $("img", box));
});
$("#cartList").onclick = (e) => {
  if (e.target.closest("[data-undo]")) {
    cart = sent;
    sent = null;
    drawCart();
    return $("#cartClose").focus();
  }
  const b = e.target.closest("[data-q],[data-del]");
  if (!b) return;
  const id = b.dataset.del || b.dataset.id,
    at = $$("#cartList .remove").findIndex((r) => r.dataset.del === id);
  cart[id] = b.dataset.del ? 0 : cart[id] + +b.dataset.q;
  if (cart[id] < 1) delete cart[id];
  drawCart();
  // الليستة اتكتبت من جديد: رجّع الفوكس لنفس الزرار، أو للمنتج اللي بعده لو ده اتشال
  const left = $$("#cartList .remove");
  (cart[id]
    ? $(`#cartList [data-q="${b.dataset.q}"][data-id="${id}"]`)
    : left[Math.min(at, left.length - 1)] || $("#cartClose")
  ).focus();
};
// الطلب راح للواتساب: فضّي السلة، بعد ما اللينك يتفتح بالرسالة كاملة
$("#checkout").onclick = () =>
  setTimeout(() => {
    sent = cart;
    cart = {};
    drawCart();
    $("#cartClose").focus();
  });
$("#cartClear").onclick = () => {
  cart = {};
  drawCart();
  $("#cartClose").focus();
};
const setDrawer = (on) => {
  drawer.classList.toggle("open", on);
  drawer.inert = !on;
  veil.hidden = !on;
  document.body.style.overflow = on ? "hidden" : "";
  (on ? $("#cartClose") : $("#cartOpen")).focus();
};
$("#cartOpen").onclick = () => {
  drawCart();
  setDrawer(true);
};
$("#cartClose").onclick = veil.onclick = () => setDrawer(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (drawer.classList.contains("open")) setDrawer(false);
    setMenu(false);
  }
});
