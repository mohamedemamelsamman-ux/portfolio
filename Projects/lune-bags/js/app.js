/* ============================================================
   LUNÉ ATELIER — Editorial Handbags Boutique JS
   Dynamic Color Swatches, Lookbook Quick-View, Bag Drawer & WA/FB
   ============================================================ */

(function () {
  "use strict";

  const WA_DEMO_NUMBER = "201000008899"; // Placeholder demo number
  const FB_MESSENGER_URL = "https://m.me/lunebags.demo";

  let currentLang = "ar";
  let currentStyleFilter = "all";
  let spotlightColorIdx = 0;
  const cardSelectedColor = {}; // bagId -> colorIndex
  const orderBag = []; // [{ id, colorIdx, qty }]

  const SPOTLIGHT_COLORS = [
    { name: { ar: "كونياك كلاسيك", en: "Classic Cognac" }, main: "#9c4a31", flap: "#b35c40", dark: "#6b2b18" },
    { name: { ar: "أسود إسبريسو", en: "Espresso Noir" }, main: "#262220", flap: "#36302d", dark: "#120f0d" },
    { name: { ar: "روز بودر ناعم", en: "Muted Rose Taupe" }, main: "#b88a82", flap: "#ca9c94", dark: "#865d56" },
    { name: { ar: "زيتوني مودرن", en: "Olive Suede" }, main: "#5e684e", flap: "#707b5e", dark: "#3e4633" }
  ];

  const BAGS = [
    {
      id: "bag-1",
      style: "crossbody",
      shape: "tophandle",
      tag: { ar: "الأكثر مبيعاً", en: "Bestseller" },
      cat: { ar: "كروس بودي & توب هاندل", en: "Crossbody & Top Handle" },
      name: { ar: "شنطة «نُور» تـوب هاندل", en: "Nour Top-Handle Crossbody" },
      brief: {
        ar: "تصميم أيقوني بقفل معدني ذهبي وحزام كتف قابل للإزالة، مثالية للشغل والمشاوير اليومية.",
        en: "Iconic structured silhouette with brushed gold turnlock and detachable crossbody strap."
      },
      specs: {
        ar: ["الأبعاد: 24 × 18 × 9 سم", "الخامة: جلد ناعم مقاوم للخدش", "الإغلاق: قفل معدني + سوستة", "المرفقات: كيس قماش + حزام طويل"],
        en: ["Size: 24 × 18 × 9 cm", "Material: Scratch-resistant Vegan Leather", "Closure: Turnlock + Inner Zip", "Includes: Dust bag + Strap"]
      },
      price: 890,
      oldPrice: 1120,
      colors: SPOTLIGHT_COLORS
    },
    {
      id: "bag-2",
      style: "tote",
      shape: "tote",
      tag: { ar: "للجامعة والشغل", en: "Work & Study" },
      cat: { ar: "توت باج كبيرة", en: "Structured Tote" },
      name: { ar: "شنطة «ليان» ورك توت", en: "Layan Work & Laptop Tote" },
      brief: {
        ar: "تتسع للابتوب 14 بوصة والملفات مع جيب داخلي منظم للموبايل والمفاتيح وخياطة يدوية أنيقة.",
        en: "Spacious structured tote fitting a 14\" laptop with organized zipped pocket and reinforced shoulder handles."
      },
      specs: {
        ar: ["الأبعاد: 38 × 28 × 13 سم", "السعة: لابتوب 14 بوصة", "البطانة: كتان طبيعي مبطن", "الوزن: خفيف للاستخدام اليومي"],
        en: ["Size: 38 × 28 × 13 cm", "Fits: 14-inch Laptop", "Lining: Padded Linen Canvas", "Weight: Featherlight everyday carry"]
      },
      price: 1050,
      oldPrice: 1280,
      colors: [
        { name: { ar: "كراميل دافئ", en: "Warm Caramel" }, main: "#a9653c", flap: "#be774b", dark: "#754122" },
        { name: { ar: "أسود مطفي", en: "Matte Black" }, main: "#23201e", flap: "#332f2c", dark: "#0f0e0d" },
        { name: { ar: "بيج رملي", en: "Sandstone" }, main: "#c5ae97", flap: "#d6c0ab", dark: "#917c67" }
      ]
    },
    {
      id: "bag-3",
      style: "evening",
      shape: "clutch",
      tag: { ar: "سهرة ومناسبات", en: "Evening Edit" },
      cat: { ar: "كلاتش وباجيت", en: "Evening & Baguette" },
      name: { ar: "كلاتش «ميرا» بسلسلة ذهبية", en: "Mira Gold-Chain Clutch" },
      brief: {
        ar: "شنطة كتف باجيت رقيقة بسلسلة معدنية لا تصدأ تتحول لكلاتش يدوي لأمسيات السواريه والخطوبة.",
        en: "Sleek baguette shoulder bag with tarnish-free brass chain that converts effortlessly into a hand clutch."
      },
      specs: {
        ar: ["الأبعاد: 25 × 13 × 6 سم", "السلسلة: معدن مطلي غير قابل للصدأ", "الإغلاق: مغناطيس مزدوج خفي", "الاستخدام: سواريه وخروجات مسائية"],
        en: ["Size: 25 × 13 × 6 cm", "Chain: Tarnish-free Brushed Brass", "Closure: Concealed Double Magnet", "Occasion: Evenings & Soirées"]
      },
      price: 740,
      oldPrice: 890,
      colors: [
        { name: { ar: "عود عنابي", en: "Deep Burgundy" }, main: "#6f252c", flap: "#853139", dark: "#491419" },
        { name: { ar: "لؤلؤي كريمي", en: "Pearl Ivory" }, main: "#d9ccb9", flap: "#e8dccb", dark: "#a89b89" },
        { name: { ar: "أسود لامع", en: "Obsidian" }, main: "#1f1c1c", flap: "#302b2b", dark: "#0b0909" }
      ]
    },
    {
      id: "bag-4",
      style: "crossbody",
      shape: "saddle",
      tag: { ar: "وصل حديثاً", en: "New Arrival" },
      cat: { ar: "سادل باج", en: "Curved Saddle" },
      name: { ar: "شنطة «سيلين» سادل كيرف", en: "Celine Curved Saddle Bag" },
      brief: {
        ar: "انحناءة عصرية ناعمة مع حزام عريض مريح على الكتف وتفاصيل خياطة بارزة تمنحك ستايل فرنسي بسيط.",
        en: "Soft crescent saddle silhouette with wide cushioned shoulder strap and tonal contrast topstitching."
      },
      specs: {
        ar: ["الأبعاد: 23 × 17 × 7.5 سم", "الحزام: عريض مريح للكتف", "الجيوب: جيب خلفي سريع", "الخامة: جلد ملمس طبيعي"],
        en: ["Size: 23 × 17 × 7.5 cm", "Strap: Comfort Wide Shoulder", "Pockets: Quick-Access Back Slip", "Texture: Pebbled Leather Feel"]
      },
      price: 820,
      oldPrice: null,
      colors: [
        { name: { ar: "توفـي ناعم", en: "Soft Toffee" }, main: "#8e5237", flap: "#a36346", dark: "#613420" },
        { name: { ar: "أوف وايت", en: "Chalk Off-White" }, main: "#dfd6ca", flap: "#ece5dc", dark: "#b5aa9d" },
        { name: { ar: "كحلي داكن", en: "Midnight Navy" }, main: "#253142", flap: "#334257", dark: "#161e29" }
      ]
    },
    {
      id: "bag-5",
      style: "tote",
      shape: "bucket",
      tag: { ar: "ستايل كاجوال", en: "Casual Chic" },
      cat: { ar: "باكيت باج", en: "Bucket Bag" },
      name: { ar: "باكيت «ياسمين» برباط جلد", en: "Yasmine Drawstring Bucket" },
      brief: {
        ar: "شنطة عملية بشكل أسطواني عصري، سهلة الفتح والغلق برباط جلدي أنيق وتتحمل حركة اليوم الكامل.",
        en: "Relaxed yet structured drawstring bucket bag built for effortless all-day movement and generous capacity."
      },
      specs: {
        ar: ["الأبعاد: 26 × 24 × 15 سم", "الإغلاق: رباط جلد + كبسولة", "القاعدة: مزودة بأرجل معدنية حماية", "البطانة: بواتش داخلي منفصل"],
        en: ["Size: 26 × 24 × 15 cm", "Closure: Leather Drawstring + Snap", "Base: Protective Brass Studs", "Bonus: Detachable Inner Pouch"]
      },
      price: 930,
      oldPrice: 1100,
      colors: [
        { name: { ar: "زيتوني هادئ", en: "Sage Olive" }, main: "#5c664c", flap: "#6e7a5c", dark: "#3c4331" },
        { name: { ar: "جملي فاتح", en: "Warm Tan" }, main: "#b2744a", flap: "#c5865b", dark: "#7d4d2c" },
        { name: { ar: "شوكولا غامق", en: "Dark Chocolate" }, main: "#422b23", flap: "#573a30", dark: "#271712" }
      ]
    },
    {
      id: "bag-6",
      style: "evening",
      shape: "tophandle",
      tag: { ar: "ميني إيديشن", en: "Mini Edition" },
      cat: { ar: "ميني باج", en: "Micro Mini Bag" },
      name: { ar: "ميني «تالا» كلاسيك هاندل", en: "Tala Micro Classic Handle" },
      brief: {
        ar: "حجم ميني جذاب يناسب الخروجات السريعة والهدايا الأنيقة مع تغليف هدايا مجاني عند الطلب.",
        en: "Chic micro silhouette tailored for brunches, quick outings, and curated gift boxing on request."
      },
      specs: {
        ar: ["الأبعاد: 19 × 14 × 7 سم", "المحتوى: يتسع لأكبر موبايل + محفظة", "التغليف: بوكس هدايا فاخر", "الضمان: استبدال خلال 14 يوم"],
        en: ["Size: 19 × 14 × 7 cm", "Fits: Pro Max Phone + Essentials", "Packaging: Complimentary Gift Box", "Policy: 14-Day Easy Exchange"]
      },
      price: 660,
      oldPrice: 790,
      colors: [
        { name: { ar: "أحمر قرميدي", en: "Terracotta Red" }, main: "#9e4331", flap: "#b5523e", dark: "#6c291c" },
        { name: { ar: "لافندر دافئ", en: "Dusty Plum" }, main: "#785866", flap: "#8d6a79", dark: "#513943" },
        { name: { ar: "أسود سادة", en: "Pure Noir" }, main: "#1f1d1d", flap: "#2f2c2c", dark: "#0c0b0b" }
      ]
    }
  ];

  const I18N = {
    ar: {
      "top.back": "العودة لمعرض المشاريع",
      "top.ticker": "✨ شحن سريع لكل المحافظات • المعاينة عند الاستلام • اطلبي بضغطة على فيسبوك أو واتساب ✨",
      "nav.spotlight": "قطعة الموسم",
      "nav.collection": "التشكيلة",
      "brand.sub": "أتيليه الشنط النسائية",
      "nav.facebook": "آراء العميلات",
      "nav.bagBtn": "حقيبة الطلب",
      "hero.dropTitle": "كوليكشن الربيع والصيف",
      "hero.kicker": "من صفحتنا على فيسبوك إلى إطلالتك اليومية",
      "hero.title": "شنطة تكمّل حضورك.. ببساطة وفخامة تدوم.",
      "hero.desc": "تصميمات مختارة بعناية من خامات جلدية ناعمة وإكسسوارات نحاسية لا يتغير لونها — اختاري اللون والموديل وتواصلي معنا مباشرة على واتساب أو ماسنجر فيسبوك.",
      "hero.ctaExplore": "تصفحي التشكيلة بالأسعار",
      "hero.ctaSpotlight": "جرّبي ألوان قطعة الموسم",
      "hero.fbFollowers": "+45 ألف متابعة على صفحتنا في فيسبوك",
      "spot.title": "شنطة «نُور» تـوب هاندل كروس بودي",
      "spot.saveBadge": "وفّري 230 ج.م",
      "spot.desc": "أكثر موديل مبيعاً على صفحتنا! تأتي بحزام كروس قابل للتعديل والإزالة، بطانة شمواه ناعمة من الداخل، وقفل معدني ذهبي مطفي يضفي لمسة رقي في الشغل والخروجات.",
      "spot.chooseColor": "جرّبي اللون قبل الطلب:",
      "order.viaWa": "اطلبيها على واتساب",
      "order.viaFb": "اطلبيها على فيسبوك ماسنجر",
      "col.title": "تشكيلة الشنط الجديدة بالصور والأسعار",
      "rev.fbTitle": "تابعينا وتواصلي معنا على فيسبوك",
      "rev.fbDesc": "بننزل لايفات أسبوعية لعرض الشنط على الطبيعة، وصور آراء عميلاتنا الحقيقية. ابعتيلنا سكرين شوت الموديل اللي عجبك على ماسنجر وهنرد فوراً!",
      "rev.visitFb": "زيارة صفحة فيسبوك ↗",
      "rev.msgFb": "مراسلة ماسنجر مباشرة",
      "footer.tag": "أناقة يومية في كل تفصيلة — تصميم وتجهيز طلبات فيسبوك وواتساب.",
      "footer.note": "ملاحظة للعرض: أرقام الواتساب وروابط الفيسبوك نماذج تجريبية جاهزة للربط بحساب البراند الحقيقي.",
      "drawer.title": "حقيبة اختياراتك",
      "drawer.total": "الإجمالي قبل الشحن"
    },
    en: {
      "top.back": "Back to Portfolio",
      "top.ticker": "✨ Fast Nationwide Shipping • Pay on Delivery • Order via Facebook Messenger or WhatsApp ✨",
      "nav.spotlight": "Signature Bag",
      "nav.collection": "Collection",
      "brand.sub": "WOMEN HANDBAG ATELIER",
      "nav.facebook": "Reviews",
      "nav.bagBtn": "Order Bag",
      "hero.dropTitle": "Spring / Summer Capsule",
      "hero.kicker": "From Our Facebook Shop Straight to Your Wardrobe",
      "hero.title": "The finishing touch of effortless luxury — built to stay.",
      "hero.desc": "Thoughtfully crafted leather-feel handbags with tarnish-free brass hardware. Pick your favorite shade and order effortlessly on WhatsApp or Facebook Messenger.",
      "hero.ctaExplore": "Shop the Collection",
      "hero.ctaSpotlight": "Try Signature Colors",
      "hero.fbFollowers": "45k+ Followers on Our Facebook Page",
      "spot.title": "Nour Top-Handle Crossbody Bag",
      "spot.saveBadge": "Save 230 EGP",
      "spot.desc": "Our #1 Facebook Page bestseller — featuring a detachable crossbody strap, soft suede-lined interior, and matte brushed gold clasp for effortless work-to-evening transitions.",
      "spot.chooseColor": "Preview Shade Before Ordering:",
      "order.viaWa": "Order via WhatsApp",
      "order.viaFb": "Order on Facebook Messenger",
      "col.title": "New Season Bags & Transparent Pricing",
      "rev.fbTitle": "Follow & Message Us on Facebook",
      "rev.fbDesc": "Catch our weekly live unboxings, real daylight color videos, and verified customer photos. Drop us a screenshot anytime on Messenger!",
      "rev.visitFb": "Visit Facebook Page ↗",
      "rev.msgFb": "Message Us on Messenger",
      "footer.tag": "Everyday elegance in every stitch — crafted for seamless WhatsApp & Facebook orders.",
      "footer.note": "Demo note: WhatsApp & Facebook Messenger links use safe demo endpoints ready to swap with the live store.",
      "drawer.title": "Your Selected Bags",
      "drawer.total": "Subtotal (before shipping)"
    }
  };

  const STYLE_TABS = [
    { key: "all", ar: "كل الموديلات", en: "All Styles" },
    { key: "crossbody", ar: "كروس & سادل", en: "Crossbody & Saddle" },
    { key: "tote", ar: "توت & باكيت", en: "Totes & Buckets" },
    { key: "evening", ar: "سهرة & ميني", en: "Evening & Mini" }
  ];

  const REVIEWS = [
    {
      name: { ar: "سارة محمود — القاهرة", en: "Sara Mahmoud — Cairo" },
      bag: { ar: "طلبت شنطة «نُور» لون كونياك", en: "Ordered Nour Bag in Cognac" },
      text: {
        ar: "وصلتني تاني يوم بنفس الصورة والتغليف شيك جداً، الخياطة والقفل خامته تحفة وسعرها ممتاز بالنسبة للجودة.",
        en: "Arrived next day looking just like the video! Gorgeous dust bag packaging and sturdy gold clasp."
      }
    },
    {
      name: { ar: "ندى طارق — الإسكندرية", en: "Nada Tarek — Alexandria" },
      bag: { ar: "طلبت توت باج «ليان» كراميل", en: "Ordered Layan Work Tote" },
      text: {
        ar: "أخيراً شنطة تشيل اللاب توب بتاعي ويكون شكلها أنيق في الشغل مش ضخمة. الرد على ماسنجر كان سريع جداً.",
        en: "Finally a structured laptop tote that still feels refined for office meetings. Super quick Messenger reply!"
      }
    },
    {
      name: { ar: "مريم أشرف — المنصورة", en: "Mariam Ashraf — Mansoura" },
      bag: { ar: "طلبت كلاتش «ميرا» عنابي", en: "Ordered Mira Evening Clutch" },
      text: {
        ar: "لونها على الطبيعة فخم أوي والسلسلة بتلمع وشيك. أكيد هطلب موديل الكاجوال قريب.",
        en: "The deep burgundy shade looks effortlessly expensive in person. Will definitely order a casual bag next."
      }
    }
  ];

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("boutiqueToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._tm);
    el._tm = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function renderBagSvg(shape, palette) {
    const { main, flap, dark } = palette;
    if (shape === "tote") {
      return `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
        <path d="M88 74 C88 26, 172 26, 172 74" fill="none" stroke="${dark}" stroke-width="9" stroke-linecap="round"/>
        <path d="M44 74 H216 L202 194 C201 200, 195 204, 188 204 H72 C65 204, 59 200, 58 194 Z" fill="${main}" stroke="${dark}" stroke-width="2"/>
        <path d="M85 74 L92 198 M175 74 L168 198" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <rect x="114" y="96" width="32" height="10" rx="3" fill="#e5c176"/>
      </svg>`;
    }
    if (shape === "clutch") {
      return `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
        <path d="M55 96 C68 42, 192 42, 205 96" fill="none" stroke="#d4af64" stroke-width="4" stroke-dasharray="5 3"/>
        <rect x="38" y="96" width="184" height="84" rx="18" fill="${main}" stroke="${dark}" stroke-width="2"/>
        <path d="M38 112 L130 148 L222 112" fill="${flap}" stroke="${dark}" stroke-width="1.5"/>
        <circle cx="130" cy="148" r="8" fill="#ebd08b" stroke="#856322" stroke-width="1.5"/>
      </svg>`;
    }
    if (shape === "saddle") {
      return `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
        <path d="M70 86 C70 30, 190 30, 190 86" fill="none" stroke="${dark}" stroke-width="10" stroke-linecap="round"/>
        <path d="M50 86 H210 V142 C210 185, 174 202, 130 202 C86 202, 50 185, 50 142 Z" fill="${main}" stroke="${dark}" stroke-width="2"/>
        <path d="M50 86 H210 V128 C210 156, 174 166, 130 166 C86 166, 50 156, 50 128 Z" fill="${flap}"/>
        <circle cx="130" cy="152" r="9" fill="#e8c77b"/>
      </svg>`;
    }
    if (shape === "bucket") {
      return `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
        <path d="M74 68 C74 24, 186 24, 186 68" fill="none" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>
        <path d="M62 70 L76 62 H184 L198 70 L206 186 C206 196, 196 202, 184 202 H76 C64 202, 54 196, 54 186 Z" fill="${main}" stroke="${dark}" stroke-width="2"/>
        <path d="M58 102 Q130 116 202 102" fill="none" stroke="${dark}" stroke-width="5"/>
        <circle cx="130" cy="108" r="7" fill="#e8c77b"/>
      </svg>`;
    }
    // tophandle default
    return `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
      <path d="M88 76 C88 30, 172 30, 172 76" fill="none" stroke="${dark}" stroke-width="10" stroke-linecap="round"/>
      <path d="M54 76 H206 L218 190 C219 198, 212 204, 202 204 H58 C48 204, 41 198, 42 190 Z" fill="${main}" stroke="${dark}" stroke-width="2"/>
      <path d="M54 76 H206 L209 124 C209 138, 51 138, 51 124 Z" fill="${flap}" stroke="${dark}" stroke-width="1.5"/>
      <rect x="117" y="114" width="26" height="18" rx="4" fill="#e8c77b" stroke="#856322" stroke-width="1.2"/>
      <circle cx="130" cy="123" r="3.5" fill="${dark}"/>
    </svg>`;
  }

  function renderRibbon() {
    const items =
      currentLang === "ar"
        ? ["✦ جلد ناعم مستورد", "✦ تغليف هدايا فاخر مجاناً", "✦ شحن لكل المحافظات", "✦ المعاينة قبل الدفع", "✦ طلب مباشر واتساب & فيسبوك"]
        : ["✦ Cruelty-Free Luxury Leather", "✦ Complimentary Gift Boxing", "✦ Nationwide Express Delivery", "✦ Pay Upon Inspection", "✦ Order via WhatsApp & Messenger"];
    const track = document.getElementById("ribbonTrack");
    if (track) {
      const doubled = [...items, ...items, ...items];
      track.innerHTML = doubled.map((t) => `<span>${t}</span>`).join("");
    }
  }

  function renderSpotlight() {
    const bag = BAGS[0];
    const palette = SPOTLIGHT_COLORS[spotlightColorIdx] || SPOTLIGHT_COLORS[0];
    const canvas = document.getElementById("spotlightCanvas");
    const colorName = document.getElementById("spotlightColorName");
    const swatchWrap = document.getElementById("spotlightSwatches");
    const specsWrap = document.getElementById("spotSpecs");

    if (canvas) canvas.innerHTML = renderBagSvg("tophandle", palette);
    if (colorName) colorName.textContent = palette.name[currentLang];

    if (swatchWrap) {
      swatchWrap.innerHTML = SPOTLIGHT_COLORS.map(
        (c, idx) =>
          `<button type="button" class="swatch-circle ${idx === spotlightColorIdx ? "active" : ""}" style="background:${c.main};" title="${escapeHtml(
            c.name[currentLang]
          )}" aria-label="${escapeHtml(c.name[currentLang])}" data-spot-idx="${idx}"></button>`
      ).join("");

      swatchWrap.querySelectorAll(".swatch-circle").forEach((btn) => {
        btn.addEventListener("click", () => {
          spotlightColorIdx = Number(btn.getAttribute("data-spot-idx")) || 0;
          renderSpotlight();
        });
      });
    }

    if (specsWrap) {
      specsWrap.innerHTML = bag.specs[currentLang].map((s) => `<li>• ${escapeHtml(s)}</li>`).join("");
    }

    const currEl = document.getElementById("spotCurrentPrice");
    if (currEl) currEl.textContent = `${bag.price} ${currentLang === "ar" ? "ج.م" : "EGP"}`;
  }

  function renderStyleFilters() {
    const el = document.getElementById("styleFilters");
    if (!el) return;
    el.innerHTML = STYLE_TABS.map(
      (t) =>
        `<button type="button" class="style-pill-btn ${currentStyleFilter === t.key ? "active" : ""}" data-style="${t.key}">${escapeHtml(
          t[currentLang]
        )}</button>`
    ).join("");

    el.querySelectorAll(".style-pill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentStyleFilter = btn.getAttribute("data-style") || "all";
        renderStyleFilters();
        renderCollection();
      });
    });
  }

  function renderCollection() {
    const grid = document.getElementById("lookbookGrid");
    if (!grid) return;

    const currency = currentLang === "ar" ? "ج.م" : "EGP";
    const quickText = currentLang === "ar" ? "تفاصيل الشنطة والطلب" : "Quick View & Order";
    const filtered = currentStyleFilter === "all" ? BAGS : BAGS.filter((b) => b.style === currentStyleFilter);

    grid.innerHTML = filtered
      .map((bag) => {
        const cIdx = cardSelectedColor[bag.id] || 0;
        const palette = bag.colors[cIdx] || bag.colors[0];

        return `
        <article class="bag-card">
          <div class="bag-stage">
            <span class="bag-tag-pill">${escapeHtml(bag.tag[currentLang])}</span>
            ${renderBagSvg(bag.shape, palette)}
          </div>
          <div class="bag-card-body">
            <div class="bag-cat-row">
              <span class="bag-cat-label">${escapeHtml(bag.cat[currentLang])}</span>
              <div class="mini-dots">
                ${bag.colors
                  .map(
                    (c, i) =>
                      `<button type="button" class="mini-dot" style="background:${c.main};" title="${escapeHtml(
                        c.name[currentLang]
                      )}" onclick="setCardBagColor('${bag.id}', ${i})"></button>`
                  )
                  .join("")}
              </div>
            </div>
            <h3 class="bag-name">${escapeHtml(bag.name[currentLang])}</h3>
            <p class="bag-brief">${escapeHtml(bag.brief[currentLang])}</p>
            <div class="bag-price-bar">
              <strong>${bag.price} ${currency}</strong>
              ${bag.oldPrice ? `<span>${bag.oldPrice} ${currency}</span>` : ""}
            </div>
            <div class="bag-card-actions">
              <button type="button" class="quick-view-btn" onclick="openBagModal('${bag.id}')">${escapeHtml(quickText)}</button>
              <button type="button" class="add-bag-mini" title="${
                currentLang === "ar" ? "إضافة لحقيبة الطلب" : "Add to Bag"
              }" onclick="addToOrderBag('${bag.id}', ${cIdx})">+</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  window.setCardBagColor = function (bagId, colorIdx) {
    cardSelectedColor[bagId] = colorIdx;
    renderCollection();
  };

  function sendDirectSingleOrder(channel, bagId, colorIdx) {
    const bag = BAGS.find((b) => b.id === bagId) || BAGS[0];
    const col = bag.colors[colorIdx] || bag.colors[0];
    const currency = currentLang === "ar" ? "ج.م" : "EGP";

    const msg =
      currentLang === "ar"
        ? `مرحباً براند LUNÉ، حابة أطلب موديل:\n👜 ${bag.name.ar}\n🎨 اللون المختار: ${col.name.ar}\n💰 السعر: ${bag.price} ${currency}\nممكن تفاصيل الشحن والتأكيد؟`
        : `Hi LUNÉ Atelier, I would like to order:\n👜 ${bag.name.en}\n🎨 Color: ${col.name.en}\n💰 Price: ${bag.price} ${currency}\nCould you confirm shipping availability?`;

    if (channel === "wa") {
      window.open(`https://wa.me/${WA_DEMO_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    } else {
      navigator.clipboard?.writeText(msg).catch(() => {});
      showToast(
        currentLang === "ar"
          ? "تم نسخ تفاصيل الشنطة — ابعتيها في ماسنجر فيسبوك!"
          : "Order details copied — paste directly in Messenger!"
      );
      window.open(FB_MESSENGER_URL, "_blank", "noopener,noreferrer");
    }
  }

  window.openBagModal = function (bagId) {
    const bag = BAGS.find((b) => b.id === bagId);
    const backdrop = document.getElementById("bagModalBackdrop");
    const body = document.getElementById("bagModalBody");
    if (!bag || !backdrop || !body) return;

    let modalColorIdx = cardSelectedColor[bag.id] || 0;
    const currency = currentLang === "ar" ? "ج.م" : "EGP";

    function paintModal() {
      const col = bag.colors[modalColorIdx] || bag.colors[0];
      body.innerHTML = `
        <div class="modal-bag-grid">
          <div class="modal-bag-preview">
            ${renderBagSvg(bag.shape, col)}
            <small style="margin-top:8px; font-weight:700; color:var(--mocha);">${escapeHtml(col.name[currentLang])}</small>
          </div>
          <div>
            <span class="chapter-num">${escapeHtml(bag.cat[currentLang])}</span>
            <h2 class="serif-title" id="modalBagTitle" style="font-size:1.7rem;">${escapeHtml(bag.name[currentLang])}</h2>
            <p class="spot-price-line">
              <strong>${bag.price} ${currency}</strong>
              ${bag.oldPrice ? `<span class="old-p">${bag.oldPrice} ${currency}</span>` : ""}
            </p>
            <p style="font-size:0.9rem; color:var(--mocha); margin-bottom:14px;">${escapeHtml(bag.brief[currentLang])}</p>

            <div class="swatch-selector-block">
              <label>${currentLang === "ar" ? "اختاري اللون:" : "Choose Color:"} <strong>${escapeHtml(col.name[currentLang])}</strong></label>
              <div class="swatch-row">
                ${bag.colors
                  .map(
                    (c, i) =>
                      `<button type="button" class="swatch-circle ${i === modalColorIdx ? "active" : ""}" style="background:${c.main};" data-mcol="${i}"></button>`
                  )
                  .join("")}
              </div>
            </div>

            <ul class="spot-specs" style="grid-template-columns:1fr;">
              ${bag.specs[currentLang].map((s) => `<li>• ${escapeHtml(s)}</li>`).join("")}
            </ul>

            <div class="dual-order-row">
              <button type="button" class="pill-btn pill-wa" id="mWaBtn">${escapeHtml(I18N[currentLang]["order.viaWa"])}</button>
              <button type="button" class="pill-btn pill-fb" id="mFbBtn">${escapeHtml(I18N[currentLang]["order.viaFb"])}</button>
            </div>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-mcol]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modalColorIdx = Number(btn.getAttribute("data-mcol")) || 0;
          cardSelectedColor[bag.id] = modalColorIdx;
          renderCollection();
          paintModal();
        });
      });

      document.getElementById("mWaBtn")?.addEventListener("click", () => sendDirectSingleOrder("wa", bag.id, modalColorIdx));
      document.getElementById("mFbBtn")?.addEventListener("click", () => sendDirectSingleOrder("fb", bag.id, modalColorIdx));
    }

    paintModal();
    backdrop.hidden = false;
  };

  window.addToOrderBag = function (bagId, colorIdx) {
    const existing = orderBag.find((item) => item.id === bagId && item.colorIdx === colorIdx);
    if (existing) {
      existing.qty += 1;
    } else {
      orderBag.push({ id: bagId, colorIdx, qty: 1 });
    }
    updateDrawer();
    showToast(currentLang === "ar" ? "👜 تمت إضافة الشنطة لحقيبة الطلب" : "👜 Added bag to order list");
  };

  window.removeFromOrderBag = function (index) {
    orderBag.splice(index, 1);
    updateDrawer();
  };

  function updateDrawer() {
    const countEl = document.getElementById("bagCountBadge");
    const listEl = document.getElementById("drawerItemsList");
    const totalEl = document.getElementById("drawerTotalAmount");
    const currency = currentLang === "ar" ? "ج.م" : "EGP";

    let qtySum = 0;
    let priceSum = 0;

    orderBag.forEach((entry) => {
      const bag = BAGS.find((b) => b.id === entry.id);
      if (!bag) return;
      qtySum += entry.qty;
      priceSum += bag.price * entry.qty;
    });

    if (countEl) countEl.textContent = String(qtySum);
    if (totalEl) totalEl.textContent = `${priceSum} ${currency}`;

    if (listEl) {
      if (!orderBag.length) {
        listEl.innerHTML = `<p style="text-align:center; color:var(--muted); padding:28px 0;">${
          currentLang === "ar" ? "حقيبة الاختيارات فارغة حالياً" : "Your order bag is empty right now"
        }</p>`;
      } else {
        listEl.innerHTML = orderBag
          .map((entry, idx) => {
            const bag = BAGS.find((b) => b.id === entry.id);
            const col = (bag && bag.colors[entry.colorIdx]) || bag.colors[0];
            return `
            <div class="drawer-line">
              <div>
                <strong>${escapeHtml(bag.name[currentLang])}</strong>
                <small style="display:block; color:var(--mocha);">${escapeHtml(col.name[currentLang])} × ${entry.qty} — ${bag.price * entry.qty} ${currency}</small>
              </div>
              <button type="button" class="modal-x-btn" onclick="removeFromOrderBag(${idx})" aria-label="Remove">✕</button>
            </div>`;
          })
          .join("");
      }
    }
  }

  function renderReviews() {
    const el = document.getElementById("reviewsStack");
    if (!el) return;
    el.innerHTML = REVIEWS.map(
      (r) => `
      <article class="review-card">
        <div class="review-top">
          <strong>${escapeHtml(r.name[currentLang])}</strong>
          <span class="review-stars">★★★★★</span>
        </div>
        <small style="color:var(--terracotta); font-weight:700; display:block; margin-bottom:4px;">${escapeHtml(r.bag[currentLang])}</small>
        <p>${escapeHtml(r.text[currentLang])}</p>
      </article>`
    ).join("");
  }

  function buildMultiBagMessage() {
    const currency = currentLang === "ar" ? "ج.م" : "EGP";
    const name = document.getElementById("buyerName").value.trim();
    const city = document.getElementById("buyerCity").value.trim();
    const phone = document.getElementById("buyerPhone").value.trim();
    let total = 0;

    const lines = orderBag.map((entry) => {
      const bag = BAGS.find((b) => b.id === entry.id);
      const col = bag.colors[entry.colorIdx] || bag.colors[0];
      total += bag.price * entry.qty;
      return `• ${bag.name[currentLang]} (${col.name[currentLang]}) × ${entry.qty} = ${bag.price * entry.qty} ${currency}`;
    });

    return currentLang === "ar"
      ? `طلب جديد لبراند LUNÉ:\nالاسم: ${name}\nالعنوان: ${city}\nالموبايل: ${phone}\n\nالشنط المختارة:\n${lines.join("\n")}\n\nالإجمالي: ${total} ${currency}`
      : `New LUNÉ Bag Order:\nName: ${name}\nAddress: ${city}\nPhone: ${phone}\n\nSelected Bags:\n${lines.join("\n")}\n\nSubtotal: ${total} ${currency}`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });

    const langBtn = document.getElementById("langSwitchBtn");
    if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "عربي";

    const bName = document.getElementById("buyerName");
    const bCity = document.getElementById("buyerCity");
    if (bName) bName.placeholder = lang === "ar" ? "الاسم الكريم" : "Full Name";
    if (bCity) bCity.placeholder = lang === "ar" ? "المحافظة والعنوان (مثال: مدينة نصر، القاهرة)" : "City & Delivery Address";

    renderRibbon();
    renderSpotlight();
    renderStyleFilters();
    renderCollection();
    renderReviews();
    updateDrawer();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage("ar");

    document.getElementById("langSwitchBtn")?.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });

    document.getElementById("spotWaBtn")?.addEventListener("click", () => {
      sendDirectSingleOrder("wa", "bag-1", spotlightColorIdx);
    });
    document.getElementById("spotFbBtn")?.addEventListener("click", () => {
      sendDirectSingleOrder("fb", "bag-1", spotlightColorIdx);
    });

    document.getElementById("closeBagModalBtn")?.addEventListener("click", () => {
      document.getElementById("bagModalBackdrop").hidden = true;
    });
    document.getElementById("bagModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "bagModalBackdrop") e.target.hidden = true;
    });

    document.getElementById("openWishlistBtn")?.addEventListener("click", () => {
      document.getElementById("drawerBackdrop").hidden = false;
    });
    document.getElementById("closeDrawerBtn")?.addEventListener("click", () => {
      document.getElementById("drawerBackdrop").hidden = true;
    });
    document.getElementById("drawerBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "drawerBackdrop") e.target.hidden = true;
    });

    document.getElementById("boutiqueCheckoutForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!orderBag.length) {
        showToast(currentLang === "ar" ? "اختاري شنطة واحدة على الأقل أولاً" : "Select at least 1 bag first");
        return;
      }
      const msg = buildMultiBagMessage();
      window.open(`https://wa.me/${WA_DEMO_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("drawerFbCheckoutBtn")?.addEventListener("click", () => {
      const form = document.getElementById("boutiqueCheckoutForm");
      if (!form.reportValidity()) return;
      if (!orderBag.length) {
        showToast(currentLang === "ar" ? "اختاري شنطة واحدة على الأقل أولاً" : "Select at least 1 bag first");
        return;
      }
      const msg = buildMultiBagMessage();
      navigator.clipboard?.writeText(msg).catch(() => {});
      showToast(
        currentLang === "ar"
          ? "تم نسخ الطلب — ارسليه الآن على فيسبوك ماسنجر!"
          : "Order copied — paste it inside Messenger!"
      );
      window.open(FB_MESSENGER_URL, "_blank", "noopener,noreferrer");
    });
  });
})();
