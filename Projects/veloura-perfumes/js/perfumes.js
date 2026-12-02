/* ======================================================================
   ملف تعديل العطور والأسعار ورقم الواتساب لبراند VELOURA
   ======================================================================
   لتعديل الأسعار أو رقم الواتساب:
   1. غيّر whatsappNumber برقم البراند بصيغة دولية بدون + (مثال: "2010xxxxxxxx").
   2. عدّل الأسعار في قائمة PERFUMES (price50 و price100) أو العروض في OFFERS.
   ====================================================================== */

window.VELOURA_CONFIG = {
  whatsappNumber: "201000009911", // رقم واتساب تجريبي آمن للعرض
  phoneDisplay: "+20 100 000 9911",
  currency: { ar: "ج.م", en: "EGP" }
};

window.VELOURA_PERFUMES = [
  {
    id: "vl-1",
    family: "oud",
    tag: { ar: "الأكثر طلباً", en: "Bestseller" },
    familyLabel: { ar: "شرقي • عود وعنبر", en: "Oriental • Oud & Amber" },
    name: { ar: "عود إليكسير الملكي — Oud Elixir", en: "Royal Oud Elixir" },
    desc: {
      ar: "مزيج فاخر من العود الكمبودي الدافئ والزعفران والعنبر الأسود بتركيز عالٍ وفوحان راقٍ.",
      en: "Rich Cambodian oud layered with saffron, warm resinous amber, and smooth sandalwood."
    },
    notes: {
      ar: ["عود كمبودي", "زعفران", "عنبر أسود"],
      en: ["Cambodian Oud", "Saffron", "Black Amber"]
    },
    juiceColor: ["#f5d98e", "#b97727"],
    price50: 850,
    price100: 1290,
    oldPrice100: 1550
  },
  {
    id: "vl-2",
    family: "floral",
    tag: { ar: "نسائي فاخر", en: "Signature Femme" },
    familyLabel: { ar: "زهور • روز وفانيليا", en: "Floral • Rose & Vanilla" },
    name: { ar: "نوي دو روز — Nuit de Rose", en: "Nuit de Rose Intense" },
    desc: {
      ar: "باقة من الورد الدمشقي الفاخر مع نفحات البرغموت والفانيليا الدافئة والمسك الناعم.",
      en: "Velvety Damask rose petals softened by Madagascar vanilla, white musk, and bergamot."
    },
    notes: {
      ar: ["ورد دمشقي", "فانيليا مدغشقر", "مسك أبيض"],
      en: ["Damask Rose", "Vanilla", "White Musk"]
    },
    juiceColor: ["#f6c3c9", "#a34353"],
    price50: 780,
    price100: 1150,
    oldPrice100: 1380
  },
  {
    id: "vl-3",
    family: "fresh",
    tag: { ar: "منعش ويومي", en: "Fresh Signature" },
    familyLabel: { ar: "أخشاب وحمضيات", en: "Woody Citrus" },
    name: { ar: "إميرالد برغموت — Emerald Citrus", en: "Emerald Bergamot Mist" },
    desc: {
      ar: "افتتاحية مشرقة من البرغموت الإيطالي والهيل الأخضر مع قاعدة خشب الأرز والفيتيفر.",
      en: "Crisp Italian bergamot and green cardamom anchored by clean cedarwood and vetiver."
    },
    notes: {
      ar: ["برغموت إيطالي", "هيل أخضر", "خشب الأرز"],
      en: ["Italian Bergamot", "Cardamom", "Cedarwood"]
    },
    juiceColor: ["#b7e6c9", "#2f7854"],
    price50: 740,
    price100: 1090,
    oldPrice100: null
  },
  {
    id: "vl-4",
    family: "oud",
    tag: { ar: "موسم المساء", en: "Evening Edit" },
    familyLabel: { ar: "سويت وودي • فانيليا", en: "Sweet Amber" },
    name: { ar: "ميدنايت سافران — Midnight Saffron", en: "Midnight Saffron Noir" },
    desc: {
      ar: "عطر مسائي غامض يمتزج فيه الجلد الناعم مع التونكا والباتشولي ولمسة قرفة.",
      en: "Magnetic evening blend of soft suede leather, roasted tonka bean, and aged patchouli."
    },
    notes: {
      ar: ["جلد ناعم", "تونكا", "باتشولي"],
      en: ["Soft Suede", "Tonka Bean", "Patchouli"]
    },
    juiceColor: ["#e6aa7c", "#743118"],
    price50: 820,
    price100: 1220,
    oldPrice100: 1450
  },
  {
    id: "vl-5",
    family: "fresh",
    tag: { ar: "للجنسين", en: "Unisex Icon" },
    familyLabel: { ar: "مسك نقي وبودر", en: "Clean Musk" },
    name: { ar: "وايت فيلفيت — White Velvet Musk", en: "White Velvet Musk" },
    desc: {
      ar: "إحساس النظافة والفخامة الهادئة بالمسك الأبيض وزهر السوسن والياسمين الفرنسي.",
      en: "Luminous clean-skin elegance built around white iris, jasmine, and silky cashmere musk."
    },
    notes: {
      ar: ["مسك الحرير", "زهر السوسن", "ياسمين"],
      en: ["Silky Musk", "White Iris", "Jasmine"]
    },
    juiceColor: ["#f4efe4", "#b4a382"],
    price50: 760,
    price100: 1120,
    oldPrice100: 1300
  },
  {
    id: "vl-6",
    family: "floral",
    tag: { ar: "إصدار محدود", en: "Limited Edition" },
    familyLabel: { ar: "فواكه وزهور دافئة", en: "Fruity Amber" },
    name: { ar: "سولار أمبر — Solar Amber", en: "Solar Amber Glow" },
    desc: {
      ar: "نفحات الكمثرى واليوسفي تتدرج إلى قلب زهر البرتقال والعسل الذهبي الفاخر.",
      en: "Radiant pear and mandarin blossom gliding over orange flower and warm golden honey."
    },
    notes: {
      ar: ["زهر البرتقال", "عسل ذهبي", "خشب صندل"],
      en: ["Orange Blossom", "Golden Honey", "Sandalwood"]
    },
    juiceColor: ["#ffe29a", "#c98520"],
    price50: 790,
    price100: 1180,
    oldPrice100: null
  }
];

window.VELOURA_OFFERS = [
  {
    id: "off-1",
    badge: { ar: "وفّر 650 ج.م", en: "Save 650 EGP" },
    title: { ar: "عرض الثنائي الملكي (عطرين 100 مل)", en: "Royal Duo Bundle (Two 100ml)" },
    desc: {
      ar: "اختر أي عطرين بحجم 100 مل من المجموعة + شحن مجاني لجميع المحافظات + عينتين مجاناً.",
      en: "Pick any two 100ml full-size bottles + free nationwide shipping + 2 complimentary testers."
    },
    price: 1990,
    oldPrice: 2640
  },
  {
    id: "off-2",
    badge: { ar: "هدية جاهزة", en: "Luxury Gift Box" },
    title: { ar: "بوكس الإهداء المخملي الفاخر", en: "Velvet Gift Box Edition" },
    desc: {
      ar: "زجاجة عطر 100 مل داخل صندوق هدايا مخملي أسود مذهب + كارت إهداء مكتوب باسم من تحب.",
      en: "One 100ml Eau de Parfum presented in a gold-embossed velvet gift box with custom note card."
    },
    price: 1350,
    oldPrice: 1650
  },
  {
    id: "off-3",
    badge: { ar: "جرّب المجموعة", en: "Discovery Set" },
    title: { ar: "بوكس التجربة (5 عينات × 10 مل)", en: "Discovery Kit (5 × 10ml Vials)" },
    desc: {
      ar: "5 روائح متنوعة بحجم الجيب تكفي شهرين مع قسيمة خصم 200 ج.م على طلبك القادم بحجم 100 مل.",
      en: "Five 10ml travel atomizers from our signature range plus a 200 EGP voucher toward a full bottle."
    },
    price: 490,
    oldPrice: 650
  }
];
