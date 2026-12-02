/**
 * REDTRIX Sports Nutrition — Interactive Store & WhatsApp Checkout
 * Note: Uses a random dummy demo WhatsApp number (201000001234) as requested.
 */

const DEMO_WHATSAPP_NUMBER = "201000001234";

const PRODUCTS = [
  {
    id: "iso-whey",
    cat: "protein",
    catLabel: { ar: "بروتين", en: "Protein" },
    badge: { ar: "الأكثر مبيعاً", en: "Best Seller" },
    weight: "2.27 KG • 75 Servings",
    image: "assets/images/whey-protein.jpg",
    title: { ar: "Redtrix ISO-PRO Whey Isolate", en: "Redtrix ISO-PRO Whey Isolate" },
    desc: {
      ar: "27 جم بروتين صافي في السكوب، خالي من السكر المضاف وسريع الامتصاص للاستشفاء العضلي.",
      en: "27g pure whey isolate per scoop, zero added sugar, ultra-fast muscle recovery."
    },
    flavors: [
      { ar: "شوكولاتة بلجيكية", en: "Belgian Chocolate" },
      { ar: "فانيليا كريمي", en: "Creamy Vanilla" },
      { ar: "فراولة وميلك شيك", en: "Strawberry Shake" }
    ],
    price: 3150,
    oldPrice: 3600
  },
  {
    id: "creatine-mono",
    cat: "creatine",
    catLabel: { ar: "كرياتين", en: "Creatine" },
    badge: { ar: "نقاء 100%", en: "100% Pure" },
    weight: "300g • 60 Servings",
    image: "assets/images/creatine-preworkout.jpg",
    title: { ar: "Redtrix Micronized Creatine", en: "Redtrix Micronized Creatine" },
    desc: {
      ar: "كرياتين مونوهيدرات ميكرونايزد لزيادة القوة الانفجارية وحجم العضلة وتأخير الإجهاد.",
      en: "Pure micronized creatine monohydrate for explosive strength, power, and fuller muscles."
    },
    flavors: [
      { ar: "بدون نكهة (Unflavored)", en: "Unflavored" },
      { ar: "تفاح أخضر", en: "Green Apple" }
    ],
    price: 980,
    oldPrice: 1200
  },
  {
    id: "nitro-pre",
    cat: "preworkout",
    catLabel: { ar: "طاقة Pre-Workout", en: "Pre-Workout" },
    badge: { ar: "طاقة قصوى", en: "Max Energy" },
    weight: "360g • 30 Servings",
    image: "assets/images/creatine-preworkout.jpg",
    title: { ar: "Redtrix NITRO-X Pre-Workout", en: "Redtrix NITRO-X Pre-Workout" },
    desc: {
      ar: "تركيبة سيترولين وبيتا ألانين وكافيين نقي لبامب دموي قوي وتركيز ذهني حاد في التمرين.",
      en: "L-Citrulline, Beta-Alanine & clean caffeine matrix for intense pumps and laser focus."
    },
    flavors: [
      { ar: "توت أحمر (Crimson Berry)", en: "Crimson Berry" },
      { ar: "توت أزرق (Blue Razz)", en: "Blue Razz" },
      { ar: "بطيخ منعش", en: "Watermelon" }
    ],
    price: 1250,
    oldPrice: 1490
  },
  {
    id: "mass-gainer",
    cat: "protein",
    catLabel: { ar: "بروتين", en: "Protein" },
    badge: { ar: "للتضخيم", en: "Mass Gain" },
    weight: "3 KG • High Calorie",
    image: "assets/images/hero-banner.jpg",
    title: { ar: "Redtrix Titan Mass Gainer", en: "Redtrix Titan Mass Gainer" },
    desc: {
      ar: "1250 سعرة حرارية و50 جم بروتين مع كاربوهيدرات معقدة لزيادة الوزن والكتلة العضلية.",
      en: "1250 kcal & 50g protein with clean complex carbs for serious size and weight gain."
    },
    flavors: [
      { ar: "دبل شوكولاتة", en: "Double Chocolate" },
      { ar: "كوكيز أند كريم", en: "Cookies & Cream" }
    ],
    price: 2650,
    oldPrice: 3100
  },
  {
    id: "bcaa-eaa",
    cat: "recovery",
    catLabel: { ar: "أحماض وفيتامينات", en: "Recovery" },
    badge: { ar: "استشفاء عضلي", en: "Recovery" },
    weight: "420g • 30 Servings",
    image: "assets/images/whey-protein.jpg",
    title: { ar: "Redtrix EAA + BCAA Recovery", en: "Redtrix EAA + BCAA Recovery" },
    desc: {
      ar: "9 أحماض أمينية أساسية مع أملاح الترطيب لمنع الهدم العضلي أثناء التمرين الشاق.",
      en: "All 9 essential amino acids plus electrolytes to prevent muscle breakdown intra-workout."
    },
    flavors: [
      { ar: "مانجو باشن", en: "Mango Passion" },
      { ar: "توت أحمر", en: "Red Berry" }
    ],
    price: 1120,
    oldPrice: 1350
  },
  {
    id: "multivitamin-omega",
    cat: "recovery",
    catLabel: { ar: "أحماض وفيتامينات", en: "Vitamins" },
    badge: { ar: "مفاصل ومناعة", en: "Daily Health" },
    weight: "90 Caps • 45 Days",
    image: "assets/images/hero-banner.jpg",
    title: { ar: "Redtrix Athlete Multi + Omega 3", en: "Redtrix Athlete Multi + Omega 3" },
    desc: {
      ar: "مجموعة فيتامينات شاملة وأوميجا 3 بتركيز عالٍ لدعم المفاصل والقلب والأداء اليومي.",
      en: "High-potency athlete multivitamin + Omega-3 stack for joints, heart, and immunity."
    },
    flavors: [
      { ar: "كبسولات سوفت جيل", en: "Softgel Capsules" }
    ],
    price: 750,
    oldPrice: 920
  }
];

const STACKS = [
  {
    id: "stack-bulk",
    featured: true,
    ribbon: { ar: "وفر 750 ج.م", en: "Save 750 EGP" },
    title: { ar: "باقة التضخيم الصافي (Pro Bulk)", en: "Pro Lean Bulk Stack" },
    desc: { ar: "أقوى توليفة لزيادة الكتلة العضلية والقوة في الجيم", en: "Ultimate combination for lean muscle mass & strength" },
    price: 4650,
    oldPrice: 5400,
    items: [
      { ar: "واي بروتين أيزوليت 2.27 كجم", en: "ISO-PRO Whey Isolate 2.27 kg" },
      { ar: "كرياتين مونوهيدرات 300 جم", en: "Micronized Creatine 300g" },
      { ar: "NITRO-X طاقة قبل التمرين", en: "NITRO-X Pre-Workout 30 Servings" },
      { ar: "شيكر Redtrix الأسود هدية مجاناً", en: "FREE Redtrix Matte Black Shaker" }
    ]
  },
  {
    id: "stack-cut",
    featured: false,
    ribbon: { ar: "للتنشيف", en: "Shred Stack" },
    title: { ar: "باقة التنشيف وحرق الدهون", en: "Shred & Definition Stack" },
    desc: { ar: "حافظ على عضلاتك صافية أثناء فترة الدايت والتنشيف", en: "Preserve lean muscle during calorie deficit" },
    price: 3890,
    oldPrice: 4450,
    items: [
      { ar: "واي بروتين أيزوليت زيرو سكر", en: "Zero-Sugar Whey Isolate" },
      { ar: "أحماض أمينية EAA + BCAA", en: "EAA + BCAA Intra-Recovery" },
      { ar: "مالتي فيتامين وأوميجا 3", en: "Athlete Multi + Omega 3" }
    ]
  },
  {
    id: "stack-starter",
    featured: false,
    ribbon: { ar: "للمبتدئين", en: "Starter" },
    title: { ar: "باقة البداية والأداء اليومي", en: "Gym Starter Performance Stack" },
    desc: { ar: "البداية المثالية لزيادة الأوزان والتركيز في التمرين", en: "Ideal starter kit for strength and workout focus" },
    price: 1990,
    oldPrice: 2350,
    items: [
      { ar: "كرياتين مونوهيدرات 60 سكوب", en: "Micronized Creatine (60 Servings)" },
      { ar: "NITRO-X طاقة قبل التمرين", en: "NITRO-X Pre-Workout" },
      { ar: "دليل جرعات مجاني مع الطلب", en: "Free Dosing Guide Included" }
    ]
  }
];

const i18n = {
  ar: {
    "demo.badge": "نموذج متجر إلكتروني",
    "demo.desc": "تصميم متجر مكملات رياضية بالطلب المباشر عبر الواتساب — بواسطة م. محمد إمام السمان",
    "demo.back": "← العودة للبورتفوليو",
    "brand.sub": "PRO SPORTS NUTRITION",
    "nav.products": "المكملات",
    "nav.stacks": "باقات التضخيم والتنشيف",
    "nav.why": "لماذا Redtrix؟",
    "nav.checkout": "إتمام الطلب",
    "nav.cta": "تسوق الآن",
    "hero.tag": "مكملات أصلية 100% • الدفع عند الاستلام • طلب فوري واتساب",
    "hero.title1": "فجّر طاقتك في التمرين مع",
    "hero.desc": "أقوى المكملات الرياضية المستوردة والأصلية للتضخيم العضلي، القوة، والاستشفاء السريع — اختر منتجاتك وأرسل طلبك مباشرة عبر الواتساب في ثوانٍ بدون تسجيل حساب.",
    "hero.ctaShop": "تصفح المكملات",
    "hero.ctaStacks": "عروض الباقات (-25%)",
    "hero.m1": "منتجات أصلية مضمونة",
    "hero.m2": "شحن سريع للمحافظات",
    "hero.m3": "كود خصم 10% للتجربة",
    "sl1.chip": "الباقة الاحترافية",
    "sl1.title": "تشكيلة Redtrix المتكاملة للأبطال",
    "sl1.desc": "واي بروتين + كرياتين + بري ورك أوت لأقصى أداء في الجيم",
    "sl2.chip": "الأكثر مبيعاً",
    "sl2.title": "ISO-PRO WHEY ISOLATE",
    "sl2.desc": "27 جم بروتين صافي في السكوب • زيرو سكر • سريع الامتصاص",
    "sl3.chip": "طاقة وانفجار عضلي",
    "sl3.title": "NITRO-X PRE + CREATINE",
    "sl3.desc": "تركيز عالٍ وبامب قوي بدون هبوط بعد التمرين",
    "prod.tag": "تشكيلة المكملات",
    "prod.title": "اختر مكملاتك واطلبها مباشرة على واتساب",
    "prod.sub": "ابحث عن المنتج، حدد النكهة المفضلة، وأضفه لسلة الطلبات في ضغطة واحدة",
    "cat.all": "الكل",
    "cat.protein": "بروتين",
    "cat.creatine": "كرياتين",
    "cat.pre": "طاقة Pre-Workout",
    "cat.rec": "أحماض وفيتامينات",
    "stk.tag": "عروض الأبطال",
    "stk.title": "باقات التضخيم والتنشيف الجاهزة",
    "stk.sub": "وفر حتى 25% عند طلب الباقة كاملة، مع شيكر Redtrix هدية مجاناً",
    "ben.b1t": "ضمان الأصالة 100%",
    "ben.b1d": "جميع المكملات أصلية ومغلقة بباركود التحقق من الشركة المصنعة.",
    "ben.b2t": "طلب سريع عبر الواتساب",
    "ben.b2d": "بدون خطوات تسجيل معقدة — فاتورتك بتتبعت جاهزة للواتساب بضغطة زر.",
    "ben.b3t": "شحن سريع ودفع عند الاستلام",
    "ben.b3d": "توصيل خلال 24 ساعة داخل القاهرة والجيزة و48 ساعة لجميع المحافظات.",
    "ben.b4t": "استشارة مجانية للجرعات",
    "ben.b4d": "بنساعدك تختار المكمل والجرعة المناسبة لهدفك (تضخيم أو تنشيف).",
    "chk.cartTitle": "🛒 ملخص سلة المشتريات",
    "chk.clear": "إفراغ السلة",
    "chk.applyPromo": "تطبيق",
    "chk.subtotal": "المجموع الفرعي",
    "chk.discount": "الخصم",
    "chk.shipping": "الشحن",
    "chk.grand": "الإجمالي النهائي",
    "chk.demoNotice": "⚠️ ملاحظة: رقم الواتساب المستخدم بالنظام عشوائي تجريبي (+201000001234) للعرض فقط.",
    "chk.formTitle": "📲 إتمام الطلب وإرساله للواتساب",
    "chk.name": "الاسم بالكامل",
    "chk.phone": "رقم موبايلك للتواصل",
    "chk.city": "المحافظة / المنطقة",
    "chk.address": "العنوان بالتفصيل",
    "chk.notes": "ملاحظات إضافية (اختياري)",
    "chk.submit": "إرسال الطلب الآن عبر واتساب",
    "chk.previewHead": "✅ تم تجهيز رسالة طلبك للواتساب:",
    "chk.openWa": "فتح في واتساب",
    "drawer.title": "سلة Redtrix",
    "drawer.checkout": "المتابعة للطلب عبر واتساب",
    "footer.sub": "تصميم متجر مكملات رياضية كامل — نموذج عمل تفاعلي بواسطة م. محمد إمام السمان",
    "footer.portfolio": "البورتفوليو الرئيسي"
  },
  en: {
    "demo.badge": "E-Commerce Demo",
    "demo.desc": "Gym Supplements Storefront with Direct WhatsApp Ordering — Built by Eng. Mohamed Emam Elsamman",
    "demo.back": "← Back to Portfolio",
    "brand.sub": "PRO SPORTS NUTRITION",
    "nav.products": "Supplements",
    "nav.stacks": "Goal Stacks",
    "nav.why": "Why Redtrix?",
    "nav.checkout": "Checkout",
    "nav.cta": "Shop Now",
    "hero.tag": "100% Authentic Supplements • Cash on Delivery • Instant WhatsApp Order",
    "hero.title1": "Unleash Your Workout Power With",
    "hero.desc": "Premium imported sports nutrition for lean muscle, explosive strength, and rapid recovery — pick your stack and order directly via WhatsApp in seconds.",
    "hero.ctaShop": "Browse Supplements",
    "hero.ctaStacks": "Bundle Stacks (-25%)",
    "hero.m1": "100% Authentic Lab-Tested",
    "hero.m2": "24H Fast Delivery",
    "hero.m3": "10% Demo Promo Code",
    "sl1.chip": "Pro Athlete Stack",
    "sl1.title": "Complete Redtrix Champion Arsenal",
    "sl1.desc": "Whey Isolate + Creatine + Pre-Workout for peak gym performance",
    "sl2.chip": "Best Seller",
    "sl2.title": "ISO-PRO WHEY ISOLATE",
    "sl2.desc": "27g Pure Protein per Scoop • Zero Sugar • Fast Absorption",
    "sl3.chip": "Explosive Energy",
    "sl3.title": "NITRO-X PRE + CREATINE",
    "sl3.desc": "Massive pumps and clean focus without post-workout crash",
    "prod.tag": "Supplement Lineup",
    "prod.title": "Pick Your Fuel & Order Directly on WhatsApp",
    "prod.sub": "Search supplements, select your favorite flavor, and add to your order in one click",
    "cat.all": "All",
    "cat.protein": "Protein",
    "cat.creatine": "Creatine",
    "cat.pre": "Pre-Workout",
    "cat.rec": "Recovery & Vitamins",
    "stk.tag": "Value Bundles",
    "stk.title": "Ready-Made Bulking & Cutting Stacks",
    "stk.sub": "Save up to 25% on full stacks plus a FREE Redtrix shaker",
    "ben.b1t": "100% Authenticity Guarantee",
    "ben.b1d": "Every tub comes sealed with manufacturer verification QR codes.",
    "ben.b2t": "Instant WhatsApp Ordering",
    "ben.b2d": "No account signup friction — itemized invoice opens straight in WhatsApp.",
    "ben.b3t": "Fast Delivery & Cash on Delivery",
    "ben.b3d": "24-hour delivery across Cairo & Giza and 48h nationwide.",
    "ben.b4t": "Free Dosing Guidance",
    "ben.b4d": "Personalized intake timing matched to your bulking or cutting goal.",
    "chk.cartTitle": "🛒 Order Cart Summary",
    "chk.clear": "Clear Cart",
    "chk.applyPromo": "Apply",
    "chk.subtotal": "Subtotal",
    "chk.discount": "Discount",
    "chk.shipping": "Shipping",
    "chk.grand": "Grand Total",
    "chk.demoNotice": "⚠️ Demo Notice: Uses a random dummy WhatsApp number (+201000001234) for preview only.",
    "chk.formTitle": "📲 Complete Order & Send via WhatsApp",
    "chk.name": "Full Name",
    "chk.phone": "Your Mobile Number",
    "chk.city": "City / Governorate",
    "chk.address": "Detailed Delivery Address",
    "chk.notes": "Order Notes (Optional)",
    "chk.submit": "Send Order via WhatsApp",
    "chk.previewHead": "✅ Your WhatsApp Order Message is Ready:",
    "chk.openWa": "Open in WhatsApp",
    "drawer.title": "Redtrix Cart",
    "drawer.checkout": "Proceed to WhatsApp Checkout",
    "footer.sub": "Interactive gym supplements e-commerce storefront — built by Eng. Mohamed Emam Elsamman",
    "footer.portfolio": "Main Portfolio"
  }
};

let lang = "ar";
let activeCat = "all";
let searchQuery = "";
let discountRate = 0;
let cart = [
  {
    key: "iso-whey__0",
    id: "iso-whey",
    title: PRODUCTS[0].title,
    flavor: PRODUCTS[0].flavors[0],
    price: PRODUCTS[0].price,
    qty: 1
  }
];

function cur() {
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

  const searchEl = document.getElementById("productSearch");
  if (searchEl) {
    searchEl.placeholder =
      lang === "ar"
        ? "ابحث عن مكمل (واي بروتين، كرياتين، طاقة، أوميجا...)..."
        : "Search supplements (Whey, Creatine, Pre-Workout, Omega...)...";
  }

  renderProducts();
  renderStacks();
  renderCart();
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const q = searchQuery.toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCat === "all" || p.cat === activeCat;
    const matchText =
      !q ||
      p.title.ar.toLowerCase().includes(q) ||
      p.title.en.toLowerCase().includes(q) ||
      p.desc.ar.toLowerCase().includes(q) ||
      p.catLabel.ar.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted);">${
      lang === "ar" ? "لا توجد منتجات مطابقة لبحثك." : "No supplements match your search."
    }</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card">
      <div class="product-thumb">
        <img src="${p.image}" alt="${p.title[lang]}" loading="lazy" />
        <span class="product-badge">${p.badge[lang]}</span>
        <span class="product-weight" dir="ltr">${p.weight}</span>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.catLabel[lang]}</span>
        <h3 class="product-title">${p.title[lang]}</h3>
        <p class="product-desc">${p.desc[lang]}</p>
        <select class="flavor-select" id="flavor-${p.id}">
          ${p.flavors.map((f, fIdx) => `<option value="${fIdx}">${f[lang]}</option>`).join("")}
        </select>
        <div class="product-foot">
          <div class="price-box">
            <strong>${p.price.toLocaleString()} ${cur()}</strong>
            <del>${p.oldPrice.toLocaleString()} ${cur()}</del>
          </div>
          <button type="button" class="btn btn-primary btn-sm" onclick="addProductToCart('${p.id}')">
            ${lang === "ar" ? "+ أضف للسلة" : "+ Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function renderStacks() {
  const grid = document.getElementById("stacksGrid");
  grid.innerHTML = STACKS.map(
    (s) => `
    <article class="stack-card ${s.featured ? "featured" : ""}">
      <span class="stack-ribbon">${s.ribbon[lang]}</span>
      <h3>${s.title[lang]}</h3>
      <p>${s.desc[lang]}</p>
      <div class="stack-price">
        <strong>${s.price.toLocaleString()} ${cur()}</strong>
        <del>${s.oldPrice.toLocaleString()} ${cur()}</del>
      </div>
      <ul class="stack-list">
        ${s.items.map((it) => `<li>${it[lang]}</li>`).join("")}
      </ul>
      <button type="button" class="btn ${s.featured ? "btn-primary" : "btn-outline"} btn-full" onclick="addStackToCart('${s.id}')">
        ${lang === "ar" ? "⚡ اطلب الباقة على واتساب" : "⚡ Order Stack on WhatsApp"}
      </button>
    </article>
  `
  ).join("");
}

window.addProductToCart = function (prodId) {
  const prod = PRODUCTS.find((p) => p.id === prodId);
  if (!prod) return;
  const selectEl = document.getElementById(`flavor-${prodId}`);
  const fIdx = selectEl ? parseInt(selectEl.value, 10) || 0 : 0;
  const flavorObj = prod.flavors[fIdx] || prod.flavors[0];
  const key = `${prodId}__${fIdx}`;

  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: prod.id,
      title: prod.title,
      flavor: flavorObj,
      price: prod.price,
      qty: 1
    });
  }
  renderCart();
  openDrawer();
};

window.addStackToCart = function (stackId) {
  const stack = STACKS.find((s) => s.id === stackId);
  if (!stack) return;
  const key = `${stackId}__bundle`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: stack.id,
      title: stack.title,
      flavor: { ar: "باقة متكاملة", en: "Complete Bundle" },
      price: stack.price,
      qty: 1
    });
  }
  renderCart();
  document.getElementById("whatsapp-checkout").scrollIntoView({ behavior: "smooth" });
};

window.changeQty = function (key, delta) {
  const item = cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.key !== key);
  }
  renderCart();
};

function renderCart() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const subTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = Math.round(subTotal * discountRate);
  const shipping = subTotal === 0 ? 0 : subTotal >= 2500 ? 0 : 60;
  const grandTotal = Math.max(0, subTotal - discount + shipping);

  document.getElementById("cartBadge").textContent = totalItems;
  document.getElementById("drawerSubtotal").textContent = `${subTotal.toLocaleString()} ${cur()}`;
  document.getElementById("subTotalVal").textContent = `${subTotal.toLocaleString()} ${cur()}`;
  document.getElementById("discountVal").textContent = `-${discount.toLocaleString()} ${cur()}`;
  document.getElementById("shippingVal").textContent =
    shipping === 0 && subTotal > 0 ? (lang === "ar" ? "مجاني 🔥" : "FREE 🔥") : `${shipping} ${cur()}`;
  document.getElementById("grandTotalVal").textContent = `${grandTotal.toLocaleString()} ${cur()}`;

  const emptyMsg =
    lang === "ar"
      ? "السلة فارغة — أضف مكملاتك أولاً للطلب عبر واتساب."
      : "Your cart is empty — add supplements to order via WhatsApp.";

  const rowsHtml = cart.length
    ? cart
        .map(
          (i) => `
      <div class="cs-item-row">
        <div>
          <strong style="display:block; font-size:0.88rem;">${i.title[lang]}</strong>
          <small style="color:var(--text-muted);">${i.flavor[lang]} • ${i.price.toLocaleString()} ${cur()}</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQty('${i.key}', -1)">-</button>
          <strong style="min-width:18px; text-align:center;">${i.qty}</strong>
          <button type="button" class="qty-btn" onclick="changeQty('${i.key}', 1)">+</button>
        </div>
      </div>
    `
        )
        .join("")
    : `<p style="color:var(--text-muted); text-align:center; padding:18px 0;">${emptyMsg}</p>`;

  document.getElementById("drawerCartItems").innerHTML = rowsHtml;
  document.getElementById("checkoutItemsList").innerHTML = rowsHtml;
}

const drawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("cartBackdrop");
function openDrawer() {
  drawer.classList.add("open");
  backdrop.classList.add("open");
}
function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  // Language switcher
  document.getElementById("langBtn").addEventListener("click", () => {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  // Mobile Menu
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Search & Filter
  document.getElementById("productSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.querySelectorAll("#catFilters .cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catFilters .cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.getAttribute("data-cat");
      renderProducts();
    });
  });

  // Cart Drawer
  document.getElementById("openCartBtn").addEventListener("click", openDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.getElementById("goToCheckoutBtn").addEventListener("click", closeDrawer);

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    cart = [];
    renderCart();
  });

  // Promo Code
  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msgEl = document.getElementById("promoMsg");
    if (code === "RED10") {
      discountRate = 0.1;
      msgEl.style.color = "var(--success)";
      msgEl.textContent = lang === "ar" ? "✅ تم تطبيق خصم 10% بنجاح!" : "✅ 10% discount applied!";
    } else {
      discountRate = 0;
      msgEl.style.color = "var(--red-bright)";
      msgEl.textContent = lang === "ar" ? "❌ كود غير صحيح — جرب كود: RED10" : "❌ Invalid code — try: RED10";
    }
    renderCart();
  });

  // WhatsApp Order Form Submission
  document.getElementById("whatsappOrderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!cart.length) {
      alert(lang === "ar" ? "أضف منتجاً واحداً على الأقل للسلة أولاً!" : "Please add at least one item to your cart first!");
      return;
    }

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const city = document.getElementById("custCity").value;
    const address = document.getElementById("custAddress").value.trim();
    const notes = document.getElementById("custNotes").value.trim();

    const subTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = Math.round(subTotal * discountRate);
    const shipping = subTotal >= 2500 ? 0 : 60;
    const grandTotal = Math.max(0, subTotal - discount + shipping);

    const itemsLines = cart
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title[lang]} (${i.flavor[lang]}) × ${i.qty} = ${(i.price * i.qty).toLocaleString()} ${cur()}`
      )
      .join("\n");

    const orderText =
      lang === "ar"
        ? `🔥 *طلب جديد من متجر REDTRIX*\n` +
          `━━━━━━━━━━━━━━━\n` +
          `👤 *الاسم:* ${name}\n` +
          `📱 *الموبايل:* ${phone}\n` +
          `📍 *العنوان:* ${city} - ${address}\n` +
          (notes ? `📝 *ملاحظات:* ${notes}\n` : "") +
          `━━━━━━━━━━━━━━━\n` +
          `🛒 *المنتجات المطلوبة:*\n${itemsLines}\n` +
          `━━━━━━━━━━━━━━━\n` +
          `💵 المجموع: ${subTotal.toLocaleString()} ${cur()}\n` +
          (discount > 0 ? `🏷️ الخصم (RED10): -${discount.toLocaleString()} ${cur()}\n` : "") +
          `🚚 الشحن: ${shipping === 0 ? "مجاني" : shipping + " " + cur()}\n` +
          `✅ *الإجمالي النهائي:* ${grandTotal.toLocaleString()} ${cur()}`
        : `🔥 *New Order from REDTRIX Store*\n` +
          `━━━━━━━━━━━━━━━\n` +
          `👤 *Name:* ${name}\n` +
          `📱 *Phone:* ${phone}\n` +
          `📍 *Address:* ${city} - ${address}\n` +
          (notes ? `📝 *Notes:* ${notes}\n` : "") +
          `━━━━━━━━━━━━━━━\n` +
          `🛒 *Items:*\n${itemsLines}\n` +
          `━━━━━━━━━━━━━━━\n` +
          `💵 Subtotal: ${subTotal.toLocaleString()} ${cur()}\n` +
          (discount > 0 ? `🏷️ Discount (RED10): -${discount.toLocaleString()} ${cur()}\n` : "") +
          `🚚 Shipping: ${shipping === 0 ? "FREE" : shipping + " " + cur()}\n` +
          `✅ *Grand Total:* ${grandTotal.toLocaleString()} ${cur()}`;

    const waUrl = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;

    // Show interactive invoice preview AND launch WhatsApp
    const previewBox = document.getElementById("waPreviewBox");
    document.getElementById("waMessagePreview").textContent = orderText;
    document.getElementById("waDirectLink").href = waUrl;
    previewBox.hidden = false;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  // Hero Slider Controller
  const slides = document.querySelectorAll("#sliderTrack .slide");
  const dots = document.querySelectorAll("#sliderDots .dot");
  let currentSlide = 0;
  let timer = null;

  function goToSlide(idx) {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  }

  document.getElementById("sliderPrev").addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    startAuto();
  });
  document.getElementById("sliderNext").addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    startAuto();
  });
  dots.forEach((d) => {
    d.addEventListener("click", () => {
      goToSlide(parseInt(d.getAttribute("data-idx"), 10));
      startAuto();
    });
  });

  const sliderEl = document.getElementById("heroSlider");
  sliderEl.addEventListener("mouseenter", () => clearInterval(timer));
  sliderEl.addEventListener("mouseleave", startAuto);

  applyLang("ar");
  startAuto();
});
