/**
 * SUFRA Grillhouse — Interactive Menu, Cart & Table Reservation Script
 */

const MENU_ITEMS = [
  {
    id: "steak-platter",
    cat: "grill",
    catLabel: { ar: "المشويات", en: "Charcoal Grill" },
    badge: { ar: "توصية الشيف", en: "Chef's Choice" },
    image: "assets/images/hero-grill.jpg",
    title: { ar: "ميداليون ريب آي مشوي على الفحم", en: "Charcoal Ribeye Medallions" },
    desc: {
      ar: "300 جم لحم ريب آي بلدي مشوي على الحطب مع زبدة الأعشاب وبطاطس ويدجز.",
      en: "300g wood-fired prime ribeye with herb butter and crispy potato wedges."
    },
    price: 540
  },
  {
    id: "mixed-kebab",
    cat: "grill",
    catLabel: { ar: "المشويات", en: "Charcoal Grill" },
    badge: { ar: "الأكثر طلباً", en: "Most Ordered" },
    image: "assets/images/hero-grill.jpg",
    title: { ar: "مشكل مشويات سُفرة (كباب وكفتة وشيش)", en: "Sufra Signature Mixed Grill" },
    desc: {
      ar: "أسياخ كباب بتلو وكفتة حاتي وشيش طاووق مع خبز التوابل والطحينة.",
      en: "Veal kebab, kofta, and shish tawook skewers served with warm flatbread & tahini."
    },
    price: 420
  },
  {
    id: "smash-burger",
    cat: "burgers",
    catLabel: { ar: "البرجر", en: "Artisan Burgers" },
    badge: { ar: "توب سيلر", en: "Best Seller" },
    image: "assets/images/signature-burger.jpg",
    title: { ar: "دبل سماش برجر بالبصل المكرمل", en: "Double Smash Brioche Burger" },
    desc: {
      ar: "قطعتا لحم بقري طازج مع شيدر معتق وبصل مكرمل وبطاطس مقرمشة.",
      en: "Double seared beef patties, aged cheddar, caramelized onions & copper-basket fries."
    },
    price: 265
  },
  {
    id: "truffle-burger",
    cat: "burgers",
    catLabel: { ar: "البرجر", en: "Artisan Burgers" },
    badge: { ar: "جديد", en: "New" },
    image: "assets/images/signature-burger.jpg",
    title: { ar: "ترافل مشروم سويس برجر", en: "Truffle Mushroom Swiss Burger" },
    desc: {
      ar: "صوص الترافل الكريمي مع مشروم طازج مشوي وجبن سويسري ذائب.",
      en: "Creamy black truffle sauce, sautéed mushrooms & melted Swiss cheese."
    },
    price: 295
  },
  {
    id: "mezze-trio",
    cat: "starters",
    catLabel: { ar: "مقبلات وسلطات", en: "Starters & Salads" },
    badge: { ar: "طازج يومياً", en: "Fresh Daily" },
    image: "assets/images/hero-grill.jpg",
    title: { ar: "طبق مقبلات سُفرة الشرقي (حمص، بابا غنوج، متبل)", en: "Eastern Mezze Trio Platter" },
    desc: {
      ar: "تشكيلة مقبلات تقليدية بزيت الزيتون البكر والرمان والخبز المحمص.",
      en: "Classic hummus, smoked baba ghanoush & moutabal drizzled with olive oil."
    },
    price: 155
  },
  {
    id: "kunafa-mint",
    cat: "desserts",
    catLabel: { ar: "مشروبات وحلويات", en: "Drinks & Desserts" },
    badge: { ar: "تحلية فاخرة", en: "Sweet Finale" },
    image: "assets/images/cozy-dining.jpg",
    title: { ar: "كنافة بالنوتيلا والفستق + موهيتو رمان", en: "Pistachio Kunafa + Pomegranate Mojito" },
    desc: {
      ar: "كنافة ساخنة مقرمشة مع صوص الفستق الفاخر ومشروب منعش.",
      en: "Warm crispy kunafa topped with roasted pistachio cream and sparkling mojito."
    },
    price: 185
  }
];

const PLATTERS = [
  {
    id: "plt-royal",
    featured: true,
    ribbon: { ar: "تكفي 4–5 أفراد", en: "Serves 4–5" },
    title: { ar: "صينية سُفرة الملكية", en: "The Royal Sufra Platter" },
    desc: { ar: "وليمة متكاملة للعائلة من أفخر المشويات على الفحم", en: "Complete family feast of premium charcoal-grilled cuts" },
    price: 1390,
    oldPrice: 1750,
    items: [
      { ar: "كيلو مشويات مشكل (كباب، كفتة، ريش، شيش)", en: "1 KG Mixed Grill (Kebab, Kofta, Chops, Shish)" },
      { ar: "4 طواجن أرز بسمتي بالخلطة والمكسرات", en: "4 Spiced Basmati Rice Pots with Nuts" },
      { ar: "4 سلطات ومقبلات + 4 مشروبات غازية", en: "4 Salads & Mezze + 4 Soft Drinks" }
    ]
  },
  {
    id: "plt-burger",
    featured: false,
    ribbon: { ar: "بوكس الصحاب", en: "Friends Box" },
    title: { ar: "بوكس السماش برجر الرباعي", en: "Quad Smash Burger Box" },
    desc: { ar: "مثالي لتجمعات الأصدقاء ومباريات كرة القدم", en: "Perfect for game nights and friendly hangouts" },
    price: 890,
    oldPrice: 1080,
    items: [
      { ar: "4 دبل سماش برجر بالجبن الشيدر", en: "4 Double Smash Cheeseburgers" },
      { ar: "4 عبوات بطاطس مقرمشة بالتوابل", en: "4 Seasoned Crispy Fries Boxes" },
      { ar: "4 صوصات سُفرة الخاصة + لتر كولا", en: "4 Signature Dips + 1L Cola" }
    ]
  },
  {
    id: "plt-couple",
    featured: false,
    ribbon: { ar: "لشخصين", en: "For Two" },
    title: { ar: "عشاء الفحم لشخصين", en: "Charcoal Dinner for Two" },
    desc: { ar: "وجبة متوازنة لشخصين مع المقبلات والمشروبات", en: "Balanced grill dinner for two with starters & drinks" },
    price: 760,
    oldPrice: 920,
    items: [
      { ar: "نصف كيلو مشويات مشكلة أو ستيك", en: "500g Mixed Grill or Ribeye" },
      { ar: "أرز بالخلطة + طبق مقبلات ثلاثي", en: "Spiced Rice + Mezze Trio" },
      { ar: "2 موهيتو رمان ونعناع طازج", en: "2 Fresh Pomegranate Mint Mojitos" }
    ]
  }
];

const i18n = {
  ar: {
    "demo.badge": "نموذج لاندنج بيدج مطعم",
    "demo.desc": "تصميم وتطوير واجهة مطعم ومنيو تفاعلي وحجز طاولات — بواسطة م. محمد إمام السمان",
    "demo.back": "← العودة للبورتفوليو",
    "brand.name": "سُفرة جريل",
    "nav.menu": "قائمة الطعام",
    "nav.platters": "صواني وعروض",
    "nav.reserve": "حجز طاولة",
    "nav.branches": "الفروع والأجواء",
    "nav.cta": "احجز طاولتك",
    "hero.pill": "مشويات على الفحم والحطب • أجواء عائلية فاخرة",
    "hero.title": "مذاق المشويات الأصيل على نار الحطب",
    "hero.desc": "نختار أجود قطعيات اللحوم الطازجة يومياً لنقدم لك تجربة طعام استثنائية بين المشويات الفاخرة، البرجر الحرفي، والمقبلات الشرقية — اطلب أونلاين أو احجز طاولتك الآن.",
    "hero.ctaMenu": "استكشف المنيو",
    "hero.ctaReserve": "احجز طاولتك مسبقاً",
    "hero.s1": "طبق ومشروب طازج",
    "hero.s2": "لحوم بلدية طازجة",
    "hero.s3": "متوسط توصيل الطلبات",
    "sl1.chip": "توصية الشيف",
    "sl1.title": "صينية سُفرة الملكية على الفحم",
    "sl1.desc": "ميداليون ستيك، كباب مشوي، وطماطم مشوية مع خبز التوابل الساخن",
    "sl2.chip": "الأكثر طلباً",
    "sl2.title": "دبل سماش برجر بالبصل المكرمل",
    "sl2.desc": "خبز بريوش محمص مع شيدر ذائب وبطاطس مقرمشة",
    "sl3.chip": "أجواء راقية",
    "sl3.title": "جلسات عائلية ومناسبات خاصة",
    "sl3.desc": "إضاءة دافئة ومطبخ مفتوح بتجربة ضيافة لا تُنسى",
    "menu.tag": "منيو سُفرة",
    "menu.title": "قائمة الطعام والمشويات",
    "menu.sub": "اختر أطباقك المفضلة وأضفها للسلة لطلب الدليفري أو الاستلام من الفرع",
    "cat.all": "الكل",
    "cat.grill": "المشويات",
    "cat.burgers": "البرجر",
    "cat.starters": "مقبلات وسلطات",
    "cat.desserts": "مشروبات وحلويات",
    "plt.tag": "صواني العيلة",
    "plt.title": "عروض الولائم والصواني المشتركة",
    "plt.sub": "صواني جاهزة للعائلات والتجمعات تشمل الأرز، السلطات، والخبز الساخن",
    "resv.badge": "ضيافة مميزة",
    "resv.sideTitle": "احجز طاولتك بدون انتظار",
    "resv.sideDesc": "سواء لعشاء عائلي دافئ، احتفال عيد ميلاد، أو غداء عمل — جهزنا لك أفضل الجلسات الداخلية والتراس.",
    "resv.hours": "🕒 يومياً من 12:00 ظهراً حتى 2:00 بعد منتصف الليل",
    "resv.formTitle": "🍽️ حجز طاولة أونلاين",
    "resv.name": "الاسم",
    "resv.phone": "رقم الهاتف",
    "resv.date": "تاريخ الحجز",
    "resv.time": "الموعد",
    "resv.guests": "عدد الأفراد",
    "resv.seating": "مكان الجلوس",
    "resv.notes": "ملاحظات خاصة (اختياري)",
    "resv.submit": "تأكيد حجز الطاولة الآن",
    "br.tag": "موقعنا وضيوفنا",
    "br.title": "فروع سُفرة جريل وتقييمات الزوار",
    "br.b1tag": "الفرع الرئيسي",
    "br.b1": "فرع الزمالك — إطلالة النيل",
    "br.b1a": "18 شارع البرازيل — الزمالك، القاهرة",
    "br.b2tag": "جديد",
    "br.b2": "فرع الشيخ زايد — أركان بلازا",
    "br.b2a": "مدخل 2 الشيخ زايد — الجيزة",
    "br.hours": "يومياً 12:00 ظ – 2:00 ص",
    "br.rev1": "\"أفضل تجربة ستيك ومشويات جربتها، اللحمة دايبة والخدمة سريعة جداً والمكان شيك للغاية.\"",
    "br.rev1n": "— م. كريم حسن",
    "br.rev2": "\"السماش برجر وصواني العيلة طعمهم خرافي والطلب وصل سخن في أقل من نصف ساعة.\"",
    "br.rev2n": "— أ. سلمى طارق",
    "cart.title": "سلة طلباتك",
    "cart.delivery": "توصيل للمنزل",
    "cart.pickup": "استلام من الفرع",
    "cart.total": "الإجمالي",
    "cart.confirm": "تأكيد الطلب الآن",
    "footer.sub": "لاندنج بيدج مطعم متكاملة صُممت ونُفذت بواسطة المهندس محمد إمام السمان",
    "footer.portfolio": "البورتفوليو الرئيسي"
  },
  en: {
    "demo.badge": "Restaurant Landing Page",
    "demo.desc": "Restaurant UI with Interactive Menu, Cart & Table Reservations — Built by Eng. Mohamed Emam Elsamman",
    "demo.back": "← Back to Portfolio",
    "brand.name": "SUFRA Grill",
    "nav.menu": "Menu",
    "nav.platters": "Family Platters",
    "nav.reserve": "Book a Table",
    "nav.branches": "Branches & Reviews",
    "nav.cta": "Reserve Table",
    "hero.pill": "Wood-Fired Charcoal Grill • Upscale Family Dining",
    "hero.title": "Authentic Wood-Fired Grill & Bistro Craft",
    "hero.desc": "Hand-selected fresh cuts grilled over natural oak charcoal, paired with gourmet smash burgers and Eastern mezze — order online or book your table ahead.",
    "hero.ctaMenu": "Explore Menu",
    "hero.ctaReserve": "Reserve a Table",
    "hero.s1": "Fresh Dishes & Drinks",
    "hero.s2": "100% Fresh Prime Cuts",
    "hero.s3": "Avg. Delivery Time",
    "sl1.chip": "Chef's Signature",
    "sl1.title": "The Royal Charcoal Grill Platter",
    "sl1.desc": "Ribeye medallions, kebabs, vine tomatoes & warm herb flatbread",
    "sl2.chip": "Best Seller",
    "sl2.title": "Double Smash Brioche Burger",
    "sl2.desc": "Toasted brioche, aged cheddar, caramelized onions & crispy fries",
    "sl3.chip": "Warm Hospitality",
    "sl3.title": "Cozy Dining & Private Occasions",
    "sl3.desc": "Warm amber lighting and open wood-fired kitchen ambiance",
    "menu.tag": "Digital Menu",
    "menu.title": "Our Grill & Kitchen Menu",
    "menu.sub": "Browse signature dishes and add them to your order for delivery or pickup",
    "cat.all": "All Dishes",
    "cat.grill": "Charcoal Grill",
    "cat.burgers": "Burgers",
    "cat.starters": "Starters",
    "cat.desserts": "Drinks & Desserts",
    "plt.tag": "Sharing Feasts",
    "plt.title": "Family Platters & Combo Deals",
    "plt.sub": "Ready-to-serve platters complete with spiced rice, salads & fresh bread",
    "resv.badge": "VIP Hospitality",
    "resv.sideTitle": "Book Your Table Without Waiting",
    "resv.sideDesc": "Whether for family dinner, a birthday celebration, or a business lunch — reserve indoor or open terrace seating.",
    "resv.hours": "🕒 Daily from 12:00 PM until 2:00 AM",
    "resv.formTitle": "🍽️ Online Table Reservation",
    "resv.name": "Your Name",
    "resv.phone": "Phone Number",
    "resv.date": "Reservation Date",
    "resv.time": "Time Slot",
    "resv.guests": "Party Size",
    "resv.seating": "Seating Preference",
    "resv.notes": "Special Requests (Optional)",
    "resv.submit": "Confirm Table Reservation",
    "br.tag": "Locations & Guests",
    "br.title": "Our Branches & Guest Reviews",
    "br.b1tag": "Main Branch",
    "br.b1": "Zamalek — Nile View",
    "br.b1a": "18 Brazil St — Zamalek, Cairo",
    "br.b2tag": "New",
    "br.b2": "Sheikh Zayed — Arkan Plaza",
    "br.b2a": "Gate 2 Sheikh Zayed — Giza",
    "br.hours": "Daily 12:00 PM – 2:00 AM",
    "br.rev1": "\"Best steak and charcoal grill experience in town, super tender meat and classy service.\"",
    "br.rev1n": "— Eng. Karim Hassan",
    "br.rev2": "\"The smash burger and family platters are incredible, arrived piping hot under 30 mins.\"",
    "br.rev2n": "— Salma Tarek",
    "cart.title": "Your Order Cart",
    "cart.delivery": "Home Delivery",
    "cart.pickup": "Branch Pickup",
    "cart.total": "Total",
    "cart.confirm": "Place Order Now",
    "footer.sub": "Full restaurant landing page designed & developed by Eng. Mohamed Emam Elsamman",
    "footer.portfolio": "Main Portfolio"
  }
};

let lang = "ar";
let activeCat = "all";
let searchQuery = "";
let cart = [{ item: MENU_ITEMS[0], qty: 1 }];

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

  const searchEl = document.getElementById("menuSearch");
  if (searchEl) {
    searchEl.placeholder =
      lang === "ar"
        ? "ابحث عن طبق (ستيك، كباب، برجر، كنافة...)..."
        : "Search dishes (Ribeye, Kebab, Burger, Kunafa...)...";
  }

  renderMenu();
  renderPlatters();
  renderCart();
}

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const q = searchQuery.toLowerCase();
  const filtered = MENU_ITEMS.filter((m) => {
    const matchCat = activeCat === "all" || m.cat === activeCat;
    const matchText =
      !q || m.title.ar.toLowerCase().includes(q) || m.title.en.toLowerCase().includes(q) || m.desc.ar.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:32px; color:var(--text-muted);">${
      lang === "ar" ? "لا توجد أطباق مطابقة لبحثك." : "No dishes match your search."
    }</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (m) => `
    <article class="dish-card">
      <div class="dish-thumb">
        <img src="${m.image}" alt="${m.title[lang]}" loading="lazy" />
        <span class="dish-badge">${m.badge[lang]}</span>
      </div>
      <div class="dish-body">
        <span class="dish-cat">${m.catLabel[lang]}</span>
        <h3 class="dish-title">${m.title[lang]}</h3>
        <p class="dish-desc">${m.desc[lang]}</p>
        <div class="dish-foot">
          <strong class="dish-price">${m.price} ${cur()}</strong>
          <button type="button" class="btn btn-primary btn-sm" onclick="addDish('${m.id}')">
            ${lang === "ar" ? "+ أضف للطلب" : "+ Add Dish"}
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function renderPlatters() {
  const grid = document.getElementById("plattersGrid");
  grid.innerHTML = PLATTERS.map(
    (p) => `
    <article class="platter-card ${p.featured ? "featured" : ""}">
      <span class="platter-ribbon">${p.ribbon[lang]}</span>
      <h3>${p.title[lang]}</h3>
      <p>${p.desc[lang]}</p>
      <div class="platter-price">
        <strong>${p.price} ${cur()}</strong>
        <del>${p.oldPrice} ${cur()}</del>
      </div>
      <ul class="platter-list">
        ${p.items.map((it) => `<li>${it[lang]}</li>`).join("")}
      </ul>
      <button type="button" class="btn ${p.featured ? "btn-primary" : "btn-outline"} btn-full" onclick="addPlatter('${p.id}')">
        ${lang === "ar" ? "🔥 اطلب الصينية الآن" : "🔥 Order Platter Now"}
      </button>
    </article>
  `
  ).join("");
}

window.addDish = function (id) {
  const found = MENU_ITEMS.find((m) => m.id === id);
  if (!found) return;
  const ex = cart.find((c) => c.item.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ item: found, qty: 1 });
  renderCart();
  openDrawer();
};

window.addPlatter = function (id) {
  const found = PLATTERS.find((p) => p.id === id);
  if (!found) return;
  const ex = cart.find((c) => c.item.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ item: found, qty: 1 });
  renderCart();
  openDrawer();
};

window.changeQty = function (id, delta) {
  const ex = cart.find((c) => c.item.id === id);
  if (!ex) return;
  ex.qty += delta;
  if (ex.qty <= 0) cart = cart.filter((c) => c.item.id !== id);
  renderCart();
};

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
  document.getElementById("cartBadge").textContent = count;
  document.getElementById("drawerTotal").textContent = `${total.toLocaleString()} ${cur()}`;

  const body = document.getElementById("drawerItems");
  if (!cart.length) {
    body.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding:26px 0;">${
      lang === "ar" ? "سلة الطلبات فارغة — اختر أطباقك من المنيو." : "Your order cart is empty."
    }</p>`;
    return;
  }

  body.innerHTML = cart
    .map(
      (c) => `
    <div class="drawer-item">
      <div>
        <strong style="display:block; font-size:0.9rem;">${c.item.title[lang]}</strong>
        <small style="color:var(--gold); font-weight:800;">${c.item.price} ${cur()}</small>
      </div>
      <div class="qty-box">
        <button type="button" class="qty-btn" onclick="changeQty('${c.item.id}', -1)">-</button>
        <strong>${c.qty}</strong>
        <button type="button" class="qty-btn" onclick="changeQty('${c.item.id}', 1)">+</button>
      </div>
    </div>
  `
    )
    .join("");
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
  const dateEl = document.getElementById("resDate");
  if (dateEl) {
    dateEl.value = new Date().toISOString().split("T")[0];
  }

  document.getElementById("langBtn").addEventListener("click", () => {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.getElementById("menuSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  document.querySelectorAll("#catFilters .cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#catFilters .cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.getAttribute("data-cat");
      renderMenu();
    });
  });

  document.getElementById("openCartBtn").addEventListener("click", openDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  document.getElementById("confirmOrderBtn").addEventListener("click", () => {
    if (!cart.length) return;
    const toast = document.getElementById("orderToast");
    const orderNum = "SUF-" + Math.floor(1000 + Math.random() * 9000);
    const total = cart.reduce((s, c) => s + c.item.price * c.qty, 0);
    toast.hidden = false;
    toast.innerHTML =
      lang === "ar"
        ? `✅ تم استلام طلبك بنجاح! رقم الطلب: <strong dir="ltr">${orderNum}</strong> • الإجمالي: <strong>${total} ج.م</strong>`
        : `✅ Order placed! Order ID: <strong dir="ltr">${orderNum}</strong> • Total: <strong>${total} EGP</strong>`;
  });

  document.getElementById("reserveForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName").value.trim();
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    const guests = document.getElementById("resGuests").value;
    const conf = document.getElementById("reserveConfirm");
    const resNum = "TBL-" + Math.floor(1000 + Math.random() * 9000);
    conf.hidden = false;
    conf.innerHTML =
      lang === "ar"
        ? `✅ تم تأكيد حجز طاولتك يا <strong>${name}</strong>!<br>رقم الحجز: <strong dir="ltr">${resNum}</strong> • الموعد: <strong>${date} (${time})</strong> • الأفراد: <strong>${guests}</strong>`
        : `✅ Table reserved for <strong>${name}</strong>!<br>Ref: <strong dir="ltr">${resNum}</strong> • Date: <strong>${date} (${time})</strong> • Party: <strong>${guests}</strong>`;
  });

  // Slider
  const slides = document.querySelectorAll("#sliderTrack .slide");
  const dots = document.querySelectorAll("#sliderDots .dot");
  let current = 0;
  let timer = null;

  function go(idx) {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  }
  function start() {
    clearInterval(timer);
    timer = setInterval(() => go(current + 1), 4500);
  }
  document.getElementById("sliderPrev").addEventListener("click", () => {
    go(current - 1);
    start();
  });
  document.getElementById("sliderNext").addEventListener("click", () => {
    go(current + 1);
    start();
  });
  dots.forEach((d) =>
    d.addEventListener("click", () => {
      go(parseInt(d.getAttribute("data-idx"), 10));
      start();
    })
  );
  const sliderEl = document.getElementById("heroSlider");
  sliderEl.addEventListener("mouseenter", () => clearInterval(timer));
  sliderEl.addEventListener("mouseleave", start);

  applyLang("ar");
  start();
});
