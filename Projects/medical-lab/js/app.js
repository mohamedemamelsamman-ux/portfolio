/**
 * EliteCare Medical Laboratory — Interactive Application Script
 * Bilingual (AR/EN), Test Directory Search & Filter, Price/Fasting Estimator,
 * Sample Result Lookup with Reference Range Bars & Print Report, and Home Visit Booking.
 */

const LAB_TESTS = [
  {
    id: "cbc",
    cat: "hematology",
    catLabel: { ar: "أمراض الدم", en: "Hematology" },
    name: { ar: "صورة دم كاملة (CBC)", en: "Complete Blood Count (CBC)" },
    price: 180,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "3 ساعات", en: "3 Hours" }
  },
  {
    id: "hba1c",
    cat: "biochemistry",
    catLabel: { ar: "الكيمياء والوظائف", en: "Biochemistry" },
    name: { ar: "السكر التراكمي (HbA1c)", en: "Hemoglobin A1c (HbA1c)" },
    price: 220,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "4 ساعات", en: "4 Hours" }
  },
  {
    id: "lipid",
    cat: "biochemistry",
    catLabel: { ar: "الكيمياء والوظائف", en: "Biochemistry" },
    name: { ar: "دهون الدم والكوليسترول (Lipid Profile)", en: "Full Lipid Profile" },
    price: 310,
    fasting: true,
    fastingText: { ar: "صيام 10–12 ساعة", en: "10–12 hrs fasting" },
    time: { ar: "4 ساعات", en: "4 Hours" }
  },
  {
    id: "liver",
    cat: "biochemistry",
    catLabel: { ar: "الكيمياء والوظائف", en: "Biochemistry" },
    name: { ar: "وظائف الكبد الكاملة (ALT, AST, Bilirubin)", en: "Liver Function Panel" },
    price: 290,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "5 ساعات", en: "5 Hours" }
  },
  {
    id: "kidney",
    cat: "biochemistry",
    catLabel: { ar: "الكيمياء والوظائف", en: "Biochemistry" },
    name: { ar: "وظائف الكلى (Urea, Creatinine, Uric Acid)", en: "Kidney Function Panel" },
    price: 240,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "4 ساعات", en: "4 Hours" }
  },
  {
    id: "tsh",
    cat: "hormones",
    catLabel: { ar: "الهرمونات والغدة", en: "Hormones" },
    name: { ar: "تحليل الغدة الدرقية (TSH, Free T3, T4)", en: "Thyroid Profile (TSH, FT3, FT4)" },
    price: 420,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "6 ساعات", en: "6 Hours" }
  },
  {
    id: "vitd",
    cat: "vitamins",
    catLabel: { ar: "الفيتامينات", en: "Vitamins" },
    name: { ar: "فيتامين د (Vitamin D3 25-OH)", en: "Vitamin D (25-OH)" },
    price: 480,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "6 ساعات", en: "6 Hours" }
  },
  {
    id: "ferritin",
    cat: "hematology",
    catLabel: { ar: "أمراض الدم", en: "Hematology" },
    name: { ar: "مخزون الحديد والأنيميا (Ferritin & Iron)", en: "Serum Ferritin & Iron" },
    price: 360,
    fasting: true,
    fastingText: { ar: "صيام 8 ساعات صباحاً", en: "8 hrs morning fast" },
    time: { ar: "5 ساعات", en: "5 Hours" }
  },
  {
    id: "b12",
    cat: "vitamins",
    catLabel: { ar: "الفيتامينات", en: "Vitamins" },
    name: { ar: "فيتامين ب12 للأعصاب (Vitamin B12)", en: "Vitamin B12 Level" },
    price: 390,
    fasting: false,
    fastingText: { ar: "لا يشترط الصيام", en: "No fasting required" },
    time: { ar: "6 ساعات", en: "6 Hours" }
  }
];

const LAB_PACKAGES = [
  {
    id: "pkg-basic",
    featured: false,
    ribbon: null,
    title: { ar: "باقة الاطمئنان الأساسية", en: "Essential Wellness Package" },
    desc: { ar: "فحص دوري سريع لأهم المؤشرات الحيوية للجسم", en: "Quick routine screening of core body biomarkers" },
    price: 590,
    oldPrice: 890,
    items: [
      { ar: "صورة دم كاملة (CBC)", en: "Complete Blood Count (CBC)" },
      { ar: "سكر صائم وتراكمي (FBS & HbA1c)", en: "Fasting Glucose & HbA1c" },
      { ar: "وظائف الكبد والكلى الأساسية", en: "Core Liver & Kidney Tests" },
      { ar: "تحليل بول كامل", en: "Complete Urine Analysis" }
    ]
  },
  {
    id: "pkg-vip",
    featured: true,
    ribbon: { ar: "الأكثر طلباً", en: "Most Popular" },
    title: { ar: "باقة الفحص الشامل VIP", en: "Comprehensive VIP Checkup" },
    desc: { ar: "تغطية كاملة للدم، الدهون، الغدة، الفيتامينات، والأعضاء الحيوية", en: "Full screening for blood, lipids, thyroid, vitamins & vital organs" },
    price: 1450,
    oldPrice: 2250,
    items: [
      { ar: "صورة دم كاملة + مخزون الحديد", en: "CBC + Serum Ferritin" },
      { ar: "دهون الدم والكوليسترول الكامل", en: "Complete Lipid Profile" },
      { ar: "وظائف الكبد والكلى الكاملة", en: "Full Liver & Kidney Panel" },
      { ar: "فيتامين د + فيتامين B12 + TSH", en: "Vitamin D + B12 + Thyroid TSH" },
      { ar: "سحب عينة منزلي مجاني 100%", en: "100% Free Home Sample Collection" }
    ]
  },
  {
    id: "pkg-diabetes",
    featured: false,
    ribbon: null,
    title: { ar: "باقة متابعة السكر والضغط", en: "Diabetes & Cardiac Care" },
    desc: { ar: "مصممة لمرضى السكري وارتفاع ضغط الدم للمتابعة الدورية", en: "Designed for regular diabetes and cardiovascular monitoring" },
    price: 780,
    oldPrice: 1120,
    items: [
      { ar: "السكر التراكمي (HbA1c)", en: "Hemoglobin A1c (HbA1c)" },
      { ar: "الكوليسترول والدهون الثلاثية", en: "Cholesterol & Triglycerides" },
      { ar: "وظائف الكلى والزلال الدقيق", en: "Kidney Function & Microalbumin" },
      { ar: "معامل الالتهاب (hs-CRP)", en: "High-Sensitivity CRP" }
    ]
  }
];

const SAMPLE_REPORTS = {
  "LAB-2026-101": {
    code: "LAB-2026-101",
    patientName: { ar: "كريم طارق المنصوري", en: "Karim Tarek El-Mansoury" },
    ageGender: { ar: "34 سنة / ذكر", en: "34 Yrs / Male" },
    doctor: { ar: "د. شريف عبد الرحمن (باطنة)", en: "Dr. Sherif Abdelrahman" },
    date: "2026-12-02 • 11:40 AM",
    results: [
      { name: "Hemoglobin (Hb)", value: 14.6, unit: "g/dL", range: "13.5 – 17.5", status: "normal", pct: 64 },
      { name: "White Blood Cells (WBC)", value: 6.8, unit: "10^3/uL", range: "4.0 – 11.0", status: "normal", pct: 48 },
      { name: "Fasting Blood Glucose", value: 92, unit: "mg/dL", range: "70 – 100", status: "normal", pct: 68 },
      { name: "HbA1c (Glycated)", value: 5.3, unit: "%", range: "4.0 – 5.6", status: "normal", pct: 72 },
      { name: "Total Cholesterol", value: 176, unit: "mg/dL", range: "< 200", status: "normal", pct: 58 },
      { name: "TSH (Thyroid)", value: 2.15, unit: "mIU/L", range: "0.4 – 4.2", status: "normal", pct: 50 }
    ],
    comment: {
      ar: "جميع المؤشرات الحيوية ضمن المعدل الطبيعي الآمن. يُنصح بالاستمرار على المتابعة الدورية كل 6 أشهر.",
      en: "All biomarkers fall safely within normal clinical reference ranges. Routine 6-month follow-up recommended."
    }
  },
  "LAB-2026-102": {
    code: "LAB-2026-102",
    patientName: { ar: "سارة محمود حسنين", en: "Sara Mahmoud Hassanein" },
    ageGender: { ar: "29 سنة / أنثى", en: "29 Yrs / Female" },
    doctor: { ar: "د. هبة مصطفى (غدد صماء)", en: "Dr. Heba Mostafa" },
    date: "2026-12-02 • 10:15 AM",
    results: [
      { name: "Vitamin D (25-OH)", value: 18.4, unit: "ng/mL", range: "30.0 – 100.0", status: "low", pct: 22 },
      { name: "Serum Ferritin", value: 26.0, unit: "ng/mL", range: "15.0 – 150.0", status: "normal", pct: 32 },
      { name: "HbA1c (Glycated)", value: 6.1, unit: "%", range: "4.0 – 5.6", status: "high", pct: 86 },
      { name: "Hemoglobin (Hb)", value: 12.4, unit: "g/dL", range: "12.0 – 15.5", status: "normal", pct: 35 },
      { name: "TSH (Thyroid)", value: 2.8, unit: "mIU/L", range: "0.4 – 4.2", status: "normal", pct: 62 }
    ],
    comment: {
      ar: "يوجد نقص ملحوظ في فيتامين د وارتفاع طفيف في السكر التراكمي (مرحلة ما قبل السكري). يُرجى مراجعة الطبيب المعالج لضبط الجرعات والنظام الغذائي.",
      en: "Vitamin D deficiency and mildly elevated HbA1c (prediabetes range) noted. Please consult your physician for supplementation and dietary guidance."
    }
  }
};

const i18n = {
  ar: {
    "demo.badge": "نموذج مشروع تفاعلي",
    "demo.desc": "تصميم وتطوير واجهة نظام معمل تحاليل طبية متكامل — بواسطة م. محمد إمام السمان",
    "demo.back": "← العودة للبورتفوليو",
    "brand.name": "معمل النخبة",
    "brand.sub": "للتحاليل الطبية الدقيقة",
    "nav.results": "نتائج التحاليل",
    "nav.tests": "دليل التحاليل",
    "nav.packages": "الباقات",
    "nav.booking": "حجز زيارة منزلية",
    "nav.branches": "الفروع",
    "nav.cta": "استعلام النتيجة",
    "hero.pill": "معتمد دولياً ISO 15189 • سحب منزلي مجاني",
    "hero.title": "دقة طبية تثق بها، ونتائج إلكترونية معتمدة في أسرع وقت",
    "hero.desc": "نقدم أحدث تقنيات التحاليل الطبية والفحوصات الوقائية بأعلى معايير الجودة العالمية، مع خدمة السحب المنزلي الفوري واستلام النتائج بالباركود عبر الموبايل.",
    "hero.ctaResult": "استعلم عن نتيجتك الآن",
    "hero.ctaHome": "احجز سحب عينة منزلي",
    "hero.s1": "تحليل طبي دقيق",
    "hero.s2": "دقة المراجعة الآلية",
    "hero.s3": "متوسط تسليم النتائج",
    "hero.s4": "خدمة سحب الطوارئ",
    "slide1.badge": "تقنية ألمانية معتمدة",
    "slide1.title": "أحدث أجهزة الفحص والتحليل الآلي",
    "slide1.desc": "مراجعة مزدوجة للعينات لضمان دقة النتائج بنسبة 99.9% خلال ساعات",
    "slide2.badge": "خدمة منزلية سريعة",
    "slide2.title": "فريق طبي متخصص لباب منزلك",
    "slide2.desc": "سحب عينات بأدوات معقمة تُستخدم لمرة واحدة مع متابعة فورية",
    "slide3.badge": "جودة عالمية ISO",
    "slide3.title": "مختبرات مجهزة وفق أعلى المعايير",
    "slide3.desc": "أكثر من 450 تحليل طبي وباقات فحص شاملة بأفضل الأسعار",
    "res.tag": "النتائج الإلكترونية",
    "res.title": "استعلام فوري عن نتائج التحاليل",
    "res.codeLabel": "كود التحليل (اختياري للتجربة)",
    "res.nidLabel": "رقم البطاقة القومية (اختياري للتجربة)",
    "res.btn": "عرض النتيجة",
    "res.demoHint": "💡 يمكنك ترك الخانات فارغة والضغط على \"عرض النتيجة\" مباشرة لعرض تقرير طبي تجريبي عشوائي.",
    "tests.tag": "دليل الفحوصات والأسعار",
    "tests.title": "ابحث عن التحليل واحسب التكلفة والشروط",
    "tests.sub": "تصفح التحاليل المتاحة، اعرف شروط الصيام ووقت النتيجة، وأضفها مباشرة لطلب الحجز",
    "cat.all": "الكل",
    "cat.hem": "أمراض الدم",
    "cat.bio": "الكيمياء والوظائف",
    "cat.hor": "الهرمونات والغدة",
    "cat.vit": "الفيتامينات",
    "pkg.tag": "باقات مخفضة",
    "pkg.title": "باقات الفحص الشامل والاطمئنان",
    "pkg.sub": "وفّر حتى 35% مع باقاتنا المصممة طبياً للاطمئنان الدوري على صحتك وصحة أسرتك",
    "book.tag": "حجز سريع",
    "book.title": "احجز زيارة منزلية أو موعد في الفرع",
    "book.desc": "فريق طبي متخصص يصلك لباب منزلك في الموعد المحدد بأدوات معقمة تُستخدم لمرة واحدة، مع إمكانية الدفع عند سحب العينة أو أونلاين.",
    "book.selectedTitle": "التحاليل المحددة في طلبك",
    "book.f1t": "سحب منزلي مجاني للباقات",
    "book.f1d": "تغطية شاملة لجميع المناطق خلال 60 دقيقة",
    "book.f2t": "النتيجة على واتساب والموقع",
    "book.f2d": "إشعار فوري بمجرد اعتماد التقرير",
    "book.formTitle": "بيانات الحجز والموعد",
    "book.name": "اسم المريض بالكامل",
    "book.phone": "رقم الهاتف / واتساب",
    "book.type": "نوع الزيارة",
    "book.homeOpt": "سحب عينة منزلي (Home Visit)",
    "book.branchOpt": "زيارة أقرب فرع",
    "book.date": "التاريخ المفضل",
    "book.slot": "الفترة الزمنية",
    "book.branch": "الفرع / المنطقة",
    "book.address": "العنوان التفصيلي (للسحب المنزلي)",
    "book.submit": "تأكيد الحجز وإصدار رقم الطلب",
    "br.tag": "شبكة فروعنا",
    "br.title": "فروع معمل النخبة في خدمتك",
    "br.main": "الفرع الرئيسي",
    "br.b1": "فرع مدينة نصر",
    "br.b1a": "45 شارع عباس العقاد — بجوار المركز الطبي التخصصي",
    "br.b2": "فرع المهندسين",
    "br.b2a": "112 شارع جامعة الدول العربية — الدور الأول",
    "br.b3": "فرع المعادي",
    "br.b3a": "82 شارع 9 — أمام محطة مترو المعادي",
    "br.b4": "فرع التجمع الخامس",
    "br.b4a": "ميديكال بارك بريميير — شارع التسعين الشمالي",
    "br.hours": "يومياً: 7:30 صباحاً – 11:30 مساءً",
    "br.hours24": "خدمة طوارئ وسحب على مدار 24 ساعة",
    "br.express": "نتائج فورية",
    "br.vip": "سحب VIP",
    "cart.title": "قائمة التحاليل المختارة",
    "cart.total": "الإجمالي التقديري",
    "cart.proceed": "المتابعة لتأكيد الحجز",
    "footer.sub": "نموذج واجهة وتجربة مستخدم متكاملة صُمم ونُفذ بواسطة المهندس محمد إمام السمان",
    "footer.portfolio": "البورتفوليو الرئيسي"
  },
  en: {
    "demo.badge": "Interactive Project Demo",
    "demo.desc": "Medical Analysis Laboratory Portal UI/UX — Designed & Built by Eng. Mohamed Emam Elsamman",
    "demo.back": "← Back to Portfolio",
    "brand.name": "EliteCare Lab",
    "brand.sub": "Precision Medical Diagnostics",
    "nav.results": "Lab Results",
    "nav.tests": "Test Directory",
    "nav.packages": "Packages",
    "nav.booking": "Home Visit",
    "nav.branches": "Branches",
    "nav.cta": "Check Result",
    "hero.pill": "ISO 15189 Certified • Free Home Sample Collection",
    "hero.title": "Clinical Accuracy You Trust, Certified Digital Reports Faster",
    "hero.desc": "Delivering advanced diagnostic laboratory testing with international quality standards, instant home sample collection, and verified QR-coded online reports.",
    "hero.ctaResult": "Check Your Result Now",
    "hero.ctaHome": "Book a Home Visit",
    "hero.s1": "Diagnostic Tests",
    "hero.s2": "Automated QC Accuracy",
    "hero.s3": "Avg. Turnaround Time",
    "hero.s4": "Emergency Collection",
    "slide1.badge": "Certified German Tech",
    "slide1.title": "State-of-the-Art Automated Analyzers",
    "slide1.desc": "Double-checked sample verification ensuring 99.9% clinical accuracy within hours",
    "slide2.badge": "Fast Home Service",
    "slide2.title": "Certified Specialists at Your Doorstep",
    "slide2.desc": "Sterile single-use collection kits with instant digital follow-up",
    "slide3.badge": "ISO Global Quality",
    "slide3.title": "Modern Accredited Diagnostics Labs",
    "slide3.desc": "450+ diagnostic lab tests and comprehensive wellness packages",
    "res.tag": "Digital Reports",
    "res.title": "Instant Lab Result Lookup",
    "res.codeLabel": "Sample ID (Optional for Demo)",
    "res.nidLabel": "National ID Number (Optional for Demo)",
    "res.btn": "Show Lab Result",
    "res.demoHint": "💡 You can leave the fields blank and click \"Show Lab Result\" directly to generate a random sample report.",
    "tests.tag": "Test Directory & Pricing",
    "tests.title": "Search Tests, Pricing & Fasting Guidelines",
    "tests.sub": "Browse available lab tests, inspect preparation rules, and add them directly to your booking",
    "cat.all": "All Tests",
    "cat.hem": "Hematology",
    "cat.bio": "Biochemistry",
    "cat.hor": "Hormones",
    "cat.vit": "Vitamins",
    "pkg.tag": "Discounted Panels",
    "pkg.title": "Comprehensive Health Checkup Packages",
    "pkg.sub": "Save up to 35% with medically curated wellness panels for you and your family",
    "book.tag": "Fast Booking",
    "book.title": "Schedule a Home Visit or Branch Appointment",
    "book.desc": "A certified phlebotomy specialist arrives at your doorstep on time with single-use sterile equipment and flexible payment options.",
    "book.selectedTitle": "Selected Tests in Your Order",
    "book.f1t": "Free Home Collection on Packages",
    "book.f1d": "Full coverage across the city within 60 minutes",
    "book.f2t": "Instant WhatsApp & Web Delivery",
    "book.f2d": "Get notified the moment your report is signed",
    "book.formTitle": "Appointment & Patient Details",
    "book.name": "Patient Full Name",
    "book.phone": "Phone / WhatsApp",
    "book.type": "Visit Type",
    "book.homeOpt": "Home Sample Collection",
    "book.branchOpt": "Visit Nearest Branch",
    "book.date": "Preferred Date",
    "book.slot": "Time Slot",
    "book.branch": "Branch / Area",
    "book.address": "Detailed Address (for Home Visit)",
    "book.submit": "Confirm Booking & Get Request ID",
    "br.tag": "Branch Network",
    "br.title": "Our Laboratory Locations",
    "br.main": "Main Hub",
    "br.b1": "Nasr City Branch",
    "br.b1a": "45 Abbas El-Akkad St — Next to Medical Center",
    "br.b2": "Mohandessin Branch",
    "br.b2a": "112 Gameat El-Dowal St — 1st Floor",
    "br.b3": "Maadi Branch",
    "br.b3a": "82 Street 9 — In front of Maadi Metro",
    "br.b4": "New Cairo (5th Settlement)",
    "br.b4a": "Medical Park Premier — North 90th St",
    "br.hours": "Daily: 7:30 AM – 11:30 PM",
    "br.hours24": "24/7 Emergency Collection Service",
    "br.express": "Express Results",
    "br.vip": "VIP Lounge",
    "cart.title": "Selected Lab Tests",
    "cart.total": "Estimated Total",
    "cart.proceed": "Proceed to Confirm Booking",
    "footer.sub": "Full interactive frontend project designed & developed by Eng. Mohamed Emam Elsamman",
    "footer.portfolio": "Main Portfolio"
  }
};

let lang = "ar";
let activeCategory = "all";
let searchQuery = "";
let cart = [LAB_TESTS[0], LAB_TESTS[6]]; // Pre-populate 2 sample items so booking summary looks rich immediately
let lastGeneratedReport = null;

function currency() {
  return lang === "ar" ? "ج.م" : "EGP";
}

function applyLang(nextLang) {
  lang = nextLang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langText").textContent = lang === "ar" ? "EN" : "عربي";

  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  });

  const searchInput = document.getElementById("testSearchInput");
  if (searchInput) {
    searchInput.placeholder =
      lang === "ar"
        ? "ابحث باسم التحليل (مثل: صورة دم، سكر تراكمي، فيتامين د، CBC)..."
        : "Search tests (e.g., CBC, HbA1c, Vitamin D, Thyroid)...";
  }

  renderTests();
  renderPackages();
  renderCart();
  if (lastGeneratedReport) {
    renderReportObject(lastGeneratedReport);
  }
}

function renderTests() {
  const grid = document.getElementById("testsGrid");
  const filtered = LAB_TESTS.filter((t) => {
    const matchCat = activeCategory === "all" || t.cat === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchText =
      !q ||
      t.name.ar.toLowerCase().includes(q) ||
      t.name.en.toLowerCase().includes(q) ||
      t.catLabel.ar.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted); font-weight:700;">${
      lang === "ar" ? "لا توجد تحاليل مطابقة لبحثك." : "No tests match your search."
    }</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((t) => {
      const inCart = cart.some((item) => item.id === t.id);
      return `
      <article class="test-card">
        <div>
          <span class="test-cat">${t.catLabel[lang]}</span>
          <h3 class="test-title">${t.name[lang]}</h3>
          <p class="test-en">${lang === "ar" ? t.name.en : t.name.ar}</p>
          <div class="test-meta">
            <span>⏱️ ${t.time[lang]}</span>
            <span>${t.fasting ? "🍽️ " : "✅ "}${t.fastingText[lang]}</span>
          </div>
        </div>
        <div class="test-bottom">
          <span class="test-price">${t.price} ${currency()}</span>
          <button type="button" class="btn btn-sm ${inCart ? "btn-secondary" : "btn-primary"}" onclick="toggleTestInCart('${t.id}')">
            ${inCart ? (lang === "ar" ? "✓ مضاف للطلب" : "✓ Added") : (lang === "ar" ? "+ أضف للطلب" : "+ Add Test")}
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderPackages() {
  const grid = document.getElementById("packagesGrid");
  grid.innerHTML = LAB_PACKAGES.map((p) => {
    const inCart = cart.some((item) => item.id === p.id);
    const ribbonHtml = p.ribbon ? `<span class="pkg-ribbon">${p.ribbon[lang]}</span>` : "";
    return `
      <article class="pkg-card ${p.featured ? "featured" : ""}">
        ${ribbonHtml}
        <h3 class="pkg-title">${p.title[lang]}</h3>
        <p class="pkg-desc">${p.desc[lang]}</p>
        <div class="pkg-pricing">
          <strong>${p.price} ${currency()}</strong>
          <del>${p.oldPrice} ${currency()}</del>
        </div>
        <ul class="pkg-list">
          ${p.items.map((it) => `<li>${it[lang]}</li>`).join("")}
        </ul>
        <button type="button" class="btn ${p.featured ? "btn-primary" : "btn-secondary"} btn-full" onclick="addPackageToCart('${p.id}')">
          ${inCart ? (lang === "ar" ? "✓ الباقة مضافة للحجز" : "✓ Package Added") : (lang === "ar" ? "احجز هذه الباقة الآن" : "Select This Package")}
        </button>
      </article>
    `;
  }).join("");
}

window.toggleTestInCart = function (testId) {
  const idx = cart.findIndex((i) => i.id === testId);
  if (idx >= 0) {
    cart.splice(idx, 1);
  } else {
    const found = LAB_TESTS.find((t) => t.id === testId);
    if (found) cart.push(found);
  }
  renderTests();
  renderCart();
};

window.addPackageToCart = function (pkgId) {
  const pkg = LAB_PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;
  if (!cart.some((i) => i.id === pkg.id)) {
    cart.push({
      id: pkg.id,
      name: pkg.title,
      price: pkg.price,
      fasting: true
    });
  }
  renderPackages();
  renderCart();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
};

window.removeFromCart = function (id) {
  cart = cart.filter((i) => i.id !== id);
  renderTests();
  renderPackages();
  renderCart();
};

function renderCart() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const needsFasting = cart.some((i) => i.fasting);
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("drawerTotalPrice").textContent = `${total} ${currency()}`;
  document.getElementById("bookingTotalPrice").textContent = `${total} ${currency()}`;

  const fastingNote = document.getElementById("drawerFastingNote");
  fastingNote.textContent = needsFasting
    ? lang === "ar"
      ? "⚠️ ملاحظة: طلبك يشمل تحاليل تتطلب صيام 8–12 ساعة (مسموح شرب الماء فقط)."
      : "⚠️ Note: Selected tests require 8–12 hrs fasting (water allowed)."
    : "";

  const drawerList = document.getElementById("drawerCartItems");
  const summaryList = document.getElementById("bookingSelectedList");

  if (cart.length === 0) {
    const emptyMsg = lang === "ar" ? "لم يتم اختيار تحاليل بعد — اختر من الدليل أو الباقات." : "No tests selected yet.";
    drawerList.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:24px 0;">${emptyMsg}</p>`;
    summaryList.innerHTML = `<li style="color:var(--text-muted);">${emptyMsg}</li>`;
    return;
  }

  drawerList.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-row">
      <div>
        <strong style="display:block; font-size:0.9rem;">${item.name[lang]}</strong>
        <small style="color:var(--primary); font-weight:800;">${item.price} ${currency()}</small>
      </div>
      <button type="button" class="cart-remove-btn" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `
    )
    .join("");

  summaryList.innerHTML = cart
    .map(
      (item) => `
    <li>
      <span>${item.name[lang]}</span>
      <strong style="color:var(--primary);">${item.price} ${currency()}</strong>
    </li>
  `
    )
    .join("");
}

const RANDOM_PATIENTS = [
  { ar: "كريم طارق المنصوري", en: "Karim Tarek El-Mansoury", agAr: "34 سنة / ذكر", agEn: "34 Yrs / Male" },
  { ar: "سارة محمود حسنين", en: "Sara Mahmoud Hassanein", agAr: "29 سنة / أنثى", agEn: "29 Yrs / Female" },
  { ar: "أحمد مصطفى الشريف", en: "Ahmed Mostafa El-Sherif", agAr: "41 سنة / ذكر", agEn: "41 Yrs / Male" },
  { ar: "نورهان خالد عبد الله", en: "Nourhan Khaled Abdallah", agAr: "26 سنة / أنثى", agEn: "26 Yrs / Female" },
  { ar: "محمود عادل سليمان", en: "Mahmoud Adel Soliman", agAr: "47 سنة / ذكر", agEn: "47 Yrs / Male" }
];

const RANDOM_DOCTORS = [
  { ar: "د. شريف عبد الرحمن (باطنة)", en: "Dr. Sherif Abdelrahman (Internal Med)" },
  { ar: "د. هبة مصطفى (غدد صماء)", en: "Dr. Heba Mostafa (Endocrinology)" },
  { ar: "د. طارق نبيل (أمراض دم)", en: "Dr. Tarek Nabil (Hematology)" }
];

function randFloat(min, max, decimals = 1) {
  return Number((Math.random() * (max - min) + min).toFixed(decimals));
}

function generateRandomReport(enteredCode, enteredNid) {
  const p = RANDOM_PATIENTS[Math.floor(Math.random() * RANDOM_PATIENTS.length)];
  const doc = RANDOM_DOCTORS[Math.floor(Math.random() * RANDOM_DOCTORS.length)];
  const sampleCode = enteredCode || `LAB-2026-${Math.floor(100 + Math.random() * 899)}`;
  const nidDisplay = enteredNid || `29503${Math.floor(100000000 + Math.random() * 899999999)}`;

  const hb = randFloat(11.6, 16.4, 1);
  const wbc = randFloat(4.3, 10.4, 1);
  const fbs = Math.round(randFloat(76, 118, 0));
  const hba1c = randFloat(4.7, 6.2, 1);
  const chol = Math.round(randFloat(145, 218, 0));
  const vitD = randFloat(16.0, 52.0, 1);
  const tsh = randFloat(0.7, 4.1, 2);

  const results = [
    {
      name: "Hemoglobin (Hb)",
      value: hb,
      unit: "g/dL",
      range: "12.0 – 16.5",
      status: hb < 12.0 ? "low" : hb > 16.5 ? "high" : "normal",
      pct: Math.min(95, Math.max(15, Math.round(((hb - 10) / 8) * 100)))
    },
    {
      name: "White Blood Cells (WBC)",
      value: wbc,
      unit: "10^3/uL",
      range: "4.0 – 11.0",
      status: wbc < 4.0 ? "low" : wbc > 11.0 ? "high" : "normal",
      pct: Math.min(95, Math.max(15, Math.round(((wbc - 2) / 11) * 100)))
    },
    {
      name: "Fasting Blood Glucose",
      value: fbs,
      unit: "mg/dL",
      range: "70 – 100",
      status: fbs > 100 ? "high" : fbs < 70 ? "low" : "normal",
      pct: Math.min(95, Math.max(18, Math.round(((fbs - 50) / 90) * 100)))
    },
    {
      name: "HbA1c (Glycated)",
      value: hba1c,
      unit: "%",
      range: "4.0 – 5.6",
      status: hba1c > 5.6 ? "high" : "normal",
      pct: Math.min(95, Math.max(18, Math.round(((hba1c - 3.5) / 4.0) * 100)))
    },
    {
      name: "Total Cholesterol",
      value: chol,
      unit: "mg/dL",
      range: "< 200",
      status: chol >= 200 ? "high" : "normal",
      pct: Math.min(95, Math.max(20, Math.round(((chol - 100) / 140) * 100)))
    },
    {
      name: "Vitamin D (25-OH)",
      value: vitD,
      unit: "ng/mL",
      range: "30.0 – 100.0",
      status: vitD < 30.0 ? "low" : "normal",
      pct: Math.min(95, Math.max(15, Math.round((vitD / 80) * 100)))
    },
    {
      name: "TSH (Thyroid)",
      value: tsh,
      unit: "mIU/L",
      range: "0.4 – 4.2",
      status: tsh > 4.2 ? "high" : tsh < 0.4 ? "low" : "normal",
      pct: Math.min(95, Math.max(18, Math.round((tsh / 5) * 100)))
    }
  ];

  const hasAbnormal = results.some((r) => r.status !== "normal");
  const nowStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return {
    code: sampleCode,
    nid: nidDisplay,
    patientName: { ar: p.ar, en: p.en },
    ageGender: { ar: p.agAr, en: p.agEn },
    doctor: doc,
    date: `${new Date().toISOString().split("T")[0]} • ${nowStr}`,
    results,
    comment: hasAbnormal
      ? {
          ar: "توجد بعض المؤشرات خارج المعدل الطبيعي (ملونة باللون الأحمر أو البرتقالي). يُرجى عرض التقرير على الطبيب المعالج للمتابعة.",
          en: "Some biomarkers fall slightly outside standard reference ranges (highlighted). Please consult your physician for clinical follow-up."
        }
      : {
          ar: "جميع المؤشرات الحيوية ضمن المعدل الطبيعي الآمن. يُنصح بالاستمرار على المتابعة الدورية كل 6 أشهر.",
          en: "All biomarkers fall safely within normal clinical reference ranges. Routine 6-month follow-up recommended."
        }
  };
}

function renderReportObject(report) {
  const sheet = document.getElementById("reportSheet");
  if (!sheet || !report) return;
  sheet.hidden = false;

  const statusLabels = {
    normal: { ar: "طبيعي", en: "Normal", cls: "flag-normal", color: "#059669" },
    high: { ar: "مرتفع", en: "High", cls: "flag-high", color: "#dc2626" },
    low: { ar: "منخفض", en: "Low", cls: "flag-low", color: "#d97706" }
  };

  sheet.innerHTML = `
    <div class="report-top">
      <div>
        <h3 style="font-size:1.2rem; font-weight:900; color:var(--primary-dark);">
          ${lang === "ar" ? "تقرير نتائج التحاليل الطبية المعتمد" : "Verified Clinical Laboratory Report"}
        </h3>
        <span style="font-size:0.82rem; color:var(--text-muted); font-weight:700;">
          ${lang === "ar" ? "معمل النخبة للتحاليل الطبية • ISO 15189" : "EliteCare Medical Laboratories • ISO 15189"}
        </span>
      </div>
      <div style="text-align:end;">
        <span class="flag-badge flag-normal">✓ ${lang === "ar" ? "معتمد إلكترونياً" : "Digitally Signed"}</span>
        <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px; font-weight:700;" dir="ltr">
          ${report.code} • ID: ${report.nid}
        </div>
      </div>
    </div>

    <div class="report-meta-grid">
      <div class="report-meta-item">
        <small>${lang === "ar" ? "اسم المريض" : "Patient Name"}</small>
        <strong>${report.patientName[lang]}</strong>
      </div>
      <div class="report-meta-item">
        <small>${lang === "ar" ? "السن / النوع" : "Age / Gender"}</small>
        <strong>${report.ageGender[lang]}</strong>
      </div>
      <div class="report-meta-item">
        <small>${lang === "ar" ? "الطبيب المعالج" : "Referring Physician"}</small>
        <strong>${report.doctor[lang]}</strong>
      </div>
      <div class="report-meta-item">
        <small>${lang === "ar" ? "تاريخ الاعتماد" : "Verification Date"}</small>
        <strong dir="ltr">${report.date}</strong>
      </div>
    </div>

    <div style="overflow-x:auto;">
      <table class="report-table">
        <thead>
          <tr>
            <th>${lang === "ar" ? "اسم التحليل" : "Test Name"}</th>
            <th>${lang === "ar" ? "النتيجة" : "Result"}</th>
            <th>${lang === "ar" ? "الوحدة" : "Unit"}</th>
            <th>${lang === "ar" ? "المعدل الطبيعي" : "Reference Range"}</th>
            <th>${lang === "ar" ? "المؤشر البصري" : "Range Bar"}</th>
            <th>${lang === "ar" ? "الحالة" : "Status"}</th>
          </tr>
        </thead>
        <tbody>
          ${report.results
            .map((r) => {
              const st = statusLabels[r.status] || statusLabels.normal;
              return `
              <tr>
                <td><strong>${r.name}</strong></td>
                <td dir="ltr"><strong style="font-size:1rem; color:${st.color};">${r.value}</strong></td>
                <td dir="ltr">${r.unit}</td>
                <td dir="ltr">${r.range}</td>
                <td>
                  <div class="range-bar-wrap" dir="ltr">
                    <div class="range-bar-fill" style="width:${r.pct}%; background:${st.color};"></div>
                  </div>
                </td>
                <td><span class="flag-badge ${st.cls}">${st[lang]}</span></td>
              </tr>
            `;
            })
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="report-footer-bar">
      <p style="font-size:0.86rem; color:var(--text-muted); max-width:600px;">
        <strong>${lang === "ar" ? "ملاحظات الاستشاري:" : "Pathologist Note:"}</strong> ${report.comment[lang]}
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;" class="no-print">
        <button type="button" class="btn btn-secondary btn-sm" id="regenerateReportBtn">
          🔄 ${lang === "ar" ? "نتيجة عشوائية أخرى" : "Another Random Result"}
        </button>
        <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">
          🖨️ ${lang === "ar" ? "طباعة / حفظ PDF" : "Print / Save PDF"}
        </button>
      </div>
    </div>
  `;

  const regenBtn = document.getElementById("regenerateReportBtn");
  if (regenBtn) {
    regenBtn.addEventListener("click", () => {
      const code = document.getElementById("patientCodeInput").value.trim().toUpperCase();
      const nid = document.getElementById("patientNidInput").value.trim();
      lastGeneratedReport = generateRandomReport(code, nid);
      renderReportObject(lastGeneratedReport);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Set default booking date to tomorrow
  const dateInput = document.getElementById("bookDate");
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split("T")[0];
  }

  // Language switcher
  document.getElementById("langBtn").addEventListener("click", () => {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  // Mobile Menu
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Search & Category filter
  document.getElementById("testSearchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderTests();
  });

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-cat");
      renderTests();
    });
  });

  // Results Lookup Popup Modal & Random Result Generator
  const resultsModal = document.getElementById("resultsModal");
  const closeResultsModalBtn = document.getElementById("closeResultsModalBtn");

  function openResultsModal() {
    if (!resultsModal) return;
    resultsModal.classList.add("open");
    resultsModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("navLinks").classList.remove("open");
  }

  function closeResultsModal() {
    if (!resultsModal) return;
    resultsModal.classList.remove("open");
    resultsModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-results-trigger").forEach((btn) => {
    btn.addEventListener("click", openResultsModal);
  });

  if (closeResultsModalBtn) {
    closeResultsModalBtn.addEventListener("click", closeResultsModal);
  }

  if (resultsModal) {
    resultsModal.addEventListener("click", (e) => {
      if (e.target === resultsModal) closeResultsModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resultsModal && resultsModal.classList.contains("open")) {
      closeResultsModal();
    }
  });

  document.getElementById("resultLookupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("patientCodeInput").value.trim().toUpperCase();
    const nid = document.getElementById("patientNidInput").value.trim();
    lastGeneratedReport = generateRandomReport(code, nid);
    renderReportObject(lastGeneratedReport);
  });

  // Cart Drawer
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("cartBackdrop");
  const openDrawer = () => {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  };
  const closeDrawer = () => {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  };

  document.getElementById("openCartBtn").addEventListener("click", openDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.getElementById("proceedToBookBtn").addEventListener("click", closeDrawer);

  // Visit Type toggles address field visibility
  document.getElementById("bookType").addEventListener("change", (e) => {
    document.getElementById("addressGroup").style.display = e.target.value === "home" ? "flex" : "none";
  });

  // Booking Form Submission
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bookName").value.trim();
    const date = document.getElementById("bookDate").value;
    const slot = document.getElementById("bookSlot").value;
    const reqNum = "ELITE-" + Math.floor(10000 + Math.random() * 90000);
    const total = cart.reduce((s, i) => s + i.price, 0);

    const conf = document.getElementById("bookingConfirmation");
    conf.hidden = false;
    conf.innerHTML =
      lang === "ar"
        ? `✅ تم تأكيد حجزك بنجاح يا <strong>${name}</strong>!<br>رقم الطلب: <strong dir="ltr">${reqNum}</strong> • الموعد: <strong>${date} (${slot})</strong> • الإجمالي التقديري: <strong>${total} ج.م</strong>`
        : `✅ Booking confirmed for <strong>${name}</strong>!<br>Request ID: <strong dir="ltr">${reqNum}</strong> • Slot: <strong>${date} (${slot})</strong> • Total: <strong>${total} EGP</strong>`;
  });

  // Initial Render
  applyLang("ar");

  // Hero Image Slider Controller
  const slides = document.querySelectorAll("#sliderTrack .slide");
  const dots = document.querySelectorAll("#sliderDots .slider-dot");
  const prevBtn = document.getElementById("sliderPrev");
  const nextBtn = document.getElementById("sliderNext");
  const heroSlider = document.getElementById("heroSlider");
  let currentSlide = 0;
  let sliderTimer = null;

  function goToSlide(idx) {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  function startAutoplay() {
    stopAutoplay();
    sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  function stopAutoplay() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoplay();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-index"), 10);
      goToSlide(idx);
      startAutoplay();
    });
  });

  if (heroSlider) {
    heroSlider.addEventListener("mouseenter", stopAutoplay);
    heroSlider.addEventListener("mouseleave", startAutoplay);
  }

  startAutoplay();
});
