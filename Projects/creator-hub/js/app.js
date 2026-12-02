/**
 * Creator Hub — Social Media Influencer Portfolio & All Platforms Hub Script
 */

const SOCIAL_PLATFORMS = [
  {
    id: "youtube",
    name: "YouTube",
    color: "#ef4444",
    handle: "@TarekCreates",
    followers: "420K",
    url: "https://youtube.com/@TarekCreates",
    desc: { ar: "شروحات تقنية ومراجعات أجهزة بجودة 4K أسبوعياً", en: "Weekly 4K tech reviews & creator tutorials" },
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`
  },
  {
    id: "tiktok",
    name: "TikTok",
    color: "#ec4899",
    handle: "@tarek.creates",
    followers: "510K",
    url: "https://tiktok.com/@tarek.creates",
    desc: { ar: "فيديوهات سريعة وأسرار التطبيقات والذكاء الاصطناعي", en: "Quick tech hacks, AI tools & viral reels" },
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.28 8.28 0 0 0 4.76 1.5V6.92a4.84 4.84 0 0 1-1-.23z"/></svg>`
  },
  {
    id: "instagram",
    name: "Instagram",
    color: "#e1306c",
    handle: "@tarek.elmansour",
    followers: "245K",
    url: "https://instagram.com/tarek.elmansour",
    desc: { ar: "يوميات الاستوديو، ريلز التصوير، وتجارب المنتجات", en: "Studio behind-the-scenes, reels & product stories" },
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "#3b82f6",
    handle: "Tarek El-Mansour",
    followers: "190K",
    url: "https://facebook.com/TarekElMansourOfficial",
    desc: { ar: "البث المباشر والمقالات التقنية والتفاعل اليومي", en: "Live streams, tech discussions & community posts" },
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
  },
  {
    id: "x",
    name: "X (Twitter)",
    color: "#94a3b8",
    handle: "@TarekCreates",
    followers: "95K",
    url: "https://x.com/TarekCreates",
    desc: { ar: "ثريدات يومية عن التقنية والعمل الحر والتسويق", en: "Daily threads on tech, creator economy & freelancing" },
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    color: "#0ea5e9",
    handle: "in/tarek-elmansour",
    followers: "64K",
    url: "https://linkedin.com/in/tarek-elmansour",
    desc: { ar: "استراتيجيات المحتوى للبراندات والشركات", en: "B2B creator strategies & brand partnerships" },
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`
  },
  {
    id: "snapchat",
    name: "Snapchat",
    color: "#eab308",
    handle: "tarek.snaps",
    followers: "110K",
    url: "https://snapchat.com/add/tarek.snaps",
    desc: { ar: "تغطية حصرية للمؤتمرات واليوميات السريعة", en: "Exclusive event coverage & daily snaps" },
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c-3 0-5 2.2-5 5.2v2c0 .6-.8 1-1.4 1.1-.4.1-.6.5-.4.9.3.5.9.8 1.5 1-.3 1.4-1.5 2.5-3 3-.5.2-.7.7-.4 1.1.7.8 2 1.2 3.3 1.3.4.9 1.2 1.4 2.4 1.4h6c1.2 0 2-.5 2.4-1.4 1.3-.1 2.6-.5 3.3-1.3.3-.4.1-.9-.4-1.1-1.5-.5-2.7-1.6-3-3 .6-.2 1.2-.5 1.5-1 .2-.4 0-.8-.4-.9-.6-.1-1.4-.5-1.4-1.1v-2C17 5.2 15 3 12 3z"/></svg>`
  },
  {
    id: "telegram",
    name: "Telegram",
    color: "#06b6d4",
    handle: "t.me/TarekHub",
    followers: "78K",
    url: "https://t.me/TarekHub",
    desc: { ar: "قناة مجانية لأهم الأدوات والملفات والروابط", en: "Free resources, creator tools & direct updates" },
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`
  }
];

const FEATURED_VIDEOS = [
  {
    id: "v1",
    platform: "youtube",
    platLabel: "YouTube • 14:20",
    views: "840K Views",
    image: "assets/images/creator-studio.jpg",
    title: { ar: "كيف تبني استوديو تصوير احترافي بأقل ميزانية؟", en: "Build a Pro YouTube Studio on a Budget" },
    desc: { ar: "دليل عملي لاختيار الكاميرا، الإضاءة، والمايكروفون لصناع المحتوى.", en: "Practical guide to cameras, lighting & audio gear." },
    url: "https://youtube.com/@TarekCreates"
  },
  {
    id: "v2",
    platform: "reels",
    platLabel: "TikTok & Reels • 0:58",
    views: "2.3M Views",
    image: "assets/images/content-shoot.jpg",
    title: { ar: "أهم 5 أدوات ذكاء اصطناعي للمونتاج السريع", en: "Top 5 AI Tools for Viral Video Editing" },
    desc: { ar: "اختصر وقت المونتاج للنصف مع أفضل الأدوات الذكية المجانية.", en: "Cut editing time in half with free AI workflows." },
    url: "https://tiktok.com/@tarek.creates"
  },
  {
    id: "v3",
    platform: "podcast",
    platLabel: "Podcast • 42:15",
    views: "390K Views",
    image: "assets/images/brand-collab.jpg",
    title: { ar: "أسرار التفاوض مع البراندات وحملات التسويق", en: "How to Price Brand Deals & Sponsorships" },
    desc: { ar: "حوار مفتوح حول تحويل صناعة المحتوى إلى بيزنس مستدام.", en: "Turning content creation into a sustainable media business." },
    url: "https://youtube.com/@TarekCreates"
  }
];

const SPONSOR_PACKAGES = [
  {
    id: "sp1",
    featured: false,
    ribbon: null,
    title: { ar: "باقة الانطلاقة (ستوري + ريلز)", en: "Starter Reel + Story Bundle" },
    desc: { ar: "مناسبة لإطلاق منتج سريع أو كود خصم", en: "Ideal for quick product drops & promo codes" },
    price: "$450",
    items: [
      { ar: "1 فيديو ريلز / تيك توك احترافي (60 ثانية)", en: "1 Dedicated TikTok / IG Reel (60s)" },
      { ar: "3 ستوري إنستجرام وسناب شات برابط مباشر", en: "3 Stories on Instagram & Snapchat with CTA link" },
      { ar: "تقرير وصول وتفاعل بعد 7 أيام", en: "7-Day Reach & Engagement Analytics Report" }
    ]
  },
  {
    id: "sp2",
    featured: true,
    ribbon: { ar: "الأكثر طلباً", en: "Best Value" },
    title: { ar: "حملة الفيديو الكامل (يوتيوب + تيك توك)", en: "Full Integration (YouTube + TikTok)" },
    desc: { ar: "مراجعة متعمقة لمنتجك أو موقعك لجمهور عالي الاهتمام", en: "In-depth review reaching high-intent tech & lifestyle audience" },
    price: "$1,150",
    items: [
      { ar: "فقرة مخصصة أو مراجعة كاملة على YouTube", en: "Dedicated YouTube Review / Integration" },
      { ar: "فيديو قصير متزامن على TikTok و Reels", en: "Cross-posted Short on TikTok & IG Reels" },
      { ar: "تثبيت الرابط في أول تعليق والوصف لمدة 30 يوم", en: "Pinned Link in Bio & Description for 30 Days" }
    ]
  },
  {
    id: "sp3",
    featured: false,
    ribbon: { ar: "VIP", en: "Full Campaign" },
    title: { ar: "حملة شاملة متعددة المنصات (VIP)", en: "Multi-Platform Brand Takeover" },
    desc: { ar: "تغطية متكاملة عبر جميع المنصات الثمانية لمدة شهر", en: "30-day integrated campaign across all 8 social channels" },
    price: "$2,400",
    items: [
      { ar: "نشر الحملة عبر جميع المنصات الثمانية", en: "Distribution across all 8 Official Platforms" },
      { ar: "إنتاج فيديو إعلاني خام للاستخدام في إعلاناتك", en: "Raw Ad-Usage Rights for Your Paid Media" },
      { ar: "أولوية في الجدولة واستشارة محتوى مجانية", en: "Priority Scheduling & Content Strategy Call" }
    ]
  }
];

const i18n = {
  ar: {
    "demo.badge": "نموذج بورتفوليو سوشيال ميديا",
    "demo.desc": "موقع صانع محتوى وربط جميع المنصات الاجتماعية وباقات الإعلانات — بواسطة م. محمد إمام السمان",
    "demo.back": "← العودة للبورتفوليو",
    "brand.name": "طارق المنصور",
    "brand.sub": "صانع محتوى رقمي • Media Kit",
    "nav.platforms": "منصاتي الاجتماعية",
    "nav.content": "أبرز الأعمال",
    "nav.mediakit": "الجمهور والباقات",
    "nav.collab": "تواصل للإعلانات",
    "nav.cta": "تعاون إعلاني",
    "hero.pill": "حساب موثق • صانع محتوى تقني وريادة أعمال",
    "hero.title1": "مرحباً، أنا",
    "hero.name": "طارق المنصور",
    "hero.desc": "أساعد أكثر من 1.6 مليون متابع على فهم التكنولوجيا وصناعة المحتوى والتسويق الرقمي بأسلوب ممتع وبسيط — هنا تجد جميع منصاتي الرسمية وأبرز أعمالي وطرق التعاون الإعلاني.",
    "hero.ctaPlatforms": "تصفح جميع حساباتي",
    "hero.ctaMedia": "باقات الإعلانات (Media Kit)",
    "hero.s1": "إجمالي المتابعين",
    "hero.s2": "مشاهدة إجمالية",
    "hero.s3": "متوسط التفاعل",
    "hero.s4": "براند وشريك نجاح",
    "sl1.chip": "يوتيوب وبودكاست",
    "sl1.title": "حلقات أسبوعية ومراجعات تقنية",
    "sl1.desc": "إنتاج احترافي بجودة 4K يصل لمئات الآلاف في العالم العربي",
    "sl2.chip": "ريلز وتيك توك",
    "sl2.title": "محتوى قصير سريع الانتشار (Viral)",
    "sl2.desc": "فيديوهات قصيرة مبتكرة تحقق أعلى معدلات وصول ومشاركة",
    "sl3.chip": "حملات البراندات",
    "sl3.title": "شراكات إعلانية بنتائج ملموسة",
    "sl3.desc": "تقارير أداء شفافة وروابط تتبع خاصة لكل حملة",
    "plat.tag": "روابطي الرسمية",
    "plat.title": "تابعني على جميع منصات السوشيال ميديا",
    "plat.sub": "بوابة واحدة تجمع كل حساباتي الموثقة — افتح الحساب مباشرة أو انسخ الرابط بضغطة زر",
    "cnt.tag": "أعمال مختارة",
    "cnt.title": "أشهر الفيديوهات والحلقات",
    "cnt.sub": "نماذج من المحتوى الأكثر مشاهدة وتفاعلاً عبر يوتيوب وتيك توك وإنستجرام",
    "flt.all": "الكل",
    "mk.tag": "للعلامات التجارية والشركات",
    "mk.title": "إحصائيات الجمهور وباقات الإعلانات (Media Kit)",
    "mk.sub": "نظرة سريعة على توزيع المتابعين وباقات التعاون الإعلاني المتاحة",
    "mk.d1t": "الفئة العمرية الأكثر تفاعلاً",
    "mk.d1s": "شباب مهتم بالتقنية والتسوق",
    "mk.d2t": "أعلى الدول متابعة",
    "mk.d2v": "مصر • السعودية • الإمارات",
    "mk.d2s": "توزيع جغرافي مثالي للخليج ومصر",
    "mk.d3t": "توزيع الجمهور",
    "mk.d3v": "62% رجال • 38% سيدات",
    "mk.d3s": "جمهور حقيقي وتفاعل عضوي",
    "col.tag": "تعاون معنا",
    "col.title": "هل لديك حملة إعلانية أو إطلاق منتج جديد؟",
    "col.desc": "سواء كنت شركة تقنية، متجر إلكتروني، أو وكالة تسويق — تواصل معنا لحجز مساحة إعلانية أو إنتاج فيديو إبداعي مخصص لبراندك.",
    "col.formTitle": "📩 طلب تعاون أو رعاية إعلانية",
    "col.brand": "اسم الشركة / البراند",
    "col.email": "البريد الإلكتروني الرسمي",
    "col.pkg": "نوع الباقة / المنصة",
    "col.budget": "الميزانية التقديرية (اختياري)",
    "col.brief": "تفاصيل الحملة أو المنتج",
    "col.submit": "إرسال طلب التعاون",
    "footer.sub": "بورتفوليو لرواد السوشيال ميديا صُمم ونُفذ بواسطة المهندس محمد إمام السمان",
    "footer.portfolio": "البورتفوليو الرئيسي"
  },
  en: {
    "demo.badge": "Social Creator Portfolio",
    "demo.desc": "Influencer Hub & All Social Media Links + Media Kit — Built by Eng. Mohamed Emam Elsamman",
    "demo.back": "← Back to Portfolio",
    "brand.name": "Tarek El-Mansour",
    "brand.sub": "Digital Content Creator • Media Kit",
    "nav.platforms": "Social Platforms",
    "nav.content": "Featured Content",
    "nav.mediakit": "Media Kit",
    "nav.collab": "Collaborate",
    "nav.cta": "Brand Inquiry",
    "hero.pill": "Verified Creator • Tech, Entrepreneurship & Digital Media",
    "hero.title1": "Hi, I'm",
    "hero.name": "Tarek El-Mansour",
    "hero.desc": "Empowering 1.6M+ followers across MENA with engaging tech reviews, AI workflows, and digital business insights — explore all my official social links and brand collaboration packages.",
    "hero.ctaPlatforms": "All Social Channels",
    "hero.ctaMedia": "Sponsorship Media Kit",
    "hero.s1": "Total Followers",
    "hero.s2": "Total Video Views",
    "hero.s3": "Avg. Engagement",
    "hero.s4": "Brand Partners",
    "sl1.chip": "YouTube & Podcast",
    "sl1.title": "Weekly Deep-Dive Tech Reviews",
    "sl1.desc": "4K studio production reaching hundreds of thousands across MENA",
    "sl2.chip": "Reels & TikTok",
    "sl2.title": "High-Retention Short-Form Content",
    "sl2.desc": "Creative viral hooks delivering top organic reach & shares",
    "sl3.chip": "Brand Campaigns",
    "sl3.title": "Performance-Driven Sponsorships",
    "sl3.desc": "Transparent campaign reporting with dedicated UTM tracking",
    "plat.tag": "Official Channels",
    "plat.title": "Connect With Me Across Every Platform",
    "plat.sub": "One unified hub linking all 8 verified social profiles — visit directly or copy handle in one click",
    "cnt.tag": "Top Episodes",
    "cnt.title": "Featured Videos & Viral Reels",
    "cnt.sub": "Most-watched tutorials, short-form hits, and podcast episodes",
    "flt.all": "All",
    "mk.tag": "For Brands & Agencies",
    "mk.title": "Audience Insights & Sponsorship Packages",
    "mk.sub": "Verified audience demographics and ready-to-book campaign tiers",
    "mk.d1t": "Core Age Demographic",
    "mk.d1s": "Tech-savvy & active online buyers",
    "mk.d2t": "Top Geographies",
    "mk.d2v": "Egypt • Saudi Arabia • UAE",
    "mk.d2s": "Prime regional reach",
    "mk.d3t": "Gender Split",
    "mk.d3v": "62% Male • 38% Female",
    "mk.d3s": "100% organic audience",
    "col.tag": "Work Together",
    "col.title": "Planning a Product Launch or Ad Campaign?",
    "col.desc": "Whether you're a tech brand, e-commerce store, or marketing agency — book a sponsored integration tailored to your target audience.",
    "col.formTitle": "📩 Brand & Sponsorship Inquiry",
    "col.brand": "Company / Brand Name",
    "col.email": "Official Email",
    "col.pkg": "Package / Platform",
    "col.budget": "Estimated Budget (Optional)",
    "col.brief": "Campaign Brief & Timeline",
    "col.submit": "Send Collaboration Request",
    "footer.sub": "Social Media Creator Portfolio designed & developed by Eng. Mohamed Emam Elsamman",
    "footer.portfolio": "Main Portfolio"
  }
};

let lang = "ar";
let activePlatformFilter = "all";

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

  renderPlatforms();
  renderVideos();
  renderSponsorships();
}

function renderPlatforms() {
  const grid = document.getElementById("platformsGrid");
  grid.innerHTML = SOCIAL_PLATFORMS.map(
    (p) => `
    <article class="platform-card" style="--plat-color: ${p.color};">
      <div class="plat-top">
        <div class="plat-icon">${p.icon}</div>
        <span class="plat-followers" dir="ltr">${p.followers}</span>
      </div>
      <h3 class="plat-name">${p.name}</h3>
      <span class="plat-handle" dir="ltr">${p.handle}</span>
      <p class="plat-desc">${p.desc[lang]}</p>
      <div class="plat-actions">
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-visit">
          <span>${lang === "ar" ? "زيارة الحساب" : "Visit Profile"}</span>
          <span>↗</span>
        </a>
        <button type="button" class="btn-copy" onclick="copyPlatformLink('${p.url}', '${p.name}')" title="Copy Link">
          📋
        </button>
      </div>
    </article>
  `
  ).join("");
}

window.copyPlatformLink = function (url, name) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).catch(() => {});
  }
  const toast = document.getElementById("copyToast");
  toast.textContent = lang === "ar" ? `✅ تم نسخ رابط ${name}!` : `✅ Copied ${name} link!`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
};

function renderVideos() {
  const grid = document.getElementById("videosGrid");
  const filtered = FEATURED_VIDEOS.filter(
    (v) => activePlatformFilter === "all" || v.platform === activePlatformFilter
  );

  grid.innerHTML = filtered
    .map(
      (v) => `
    <article class="video-card">
      <div class="video-thumb">
        <img src="${v.image}" alt="${v.title[lang]}" loading="lazy" />
        <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="play-circle" aria-label="Watch">▶</a>
        <span class="video-views" dir="ltr">👁️ ${v.views}</span>
      </div>
      <div class="video-body">
        <span class="video-plat" dir="ltr">${v.platLabel}</span>
        <h3 class="video-title">${v.title[lang]}</h3>
        <p class="video-desc">${v.desc[lang]}</p>
        <a href="${v.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm btn-full">
          ${lang === "ar" ? "مشاهدة العمل ↗" : "Watch Episode ↗"}
        </a>
      </div>
    </article>
  `
    )
    .join("");
}

function renderSponsorships() {
  const grid = document.getElementById("sponsorshipGrid");
  grid.innerHTML = SPONSOR_PACKAGES.map((pkg) => {
    const ribbonHtml = pkg.ribbon ? `<span class="pkg-ribbon">${pkg.ribbon[lang]}</span>` : "";
    return `
      <article class="pkg-card ${pkg.featured ? "featured" : ""}">
        ${ribbonHtml}
        <h3>${pkg.title[lang]}</h3>
        <p>${pkg.desc[lang]}</p>
        <div class="pkg-price" dir="ltr">${pkg.price}</div>
        <ul class="pkg-list">
          ${pkg.items.map((it) => `<li>${it[lang]}</li>`).join("")}
        </ul>
        <button type="button" class="btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-full" onclick="selectSponsorPackage('${pkg.title.ar}')">
          ${lang === "ar" ? "اطلب هذه الباقة الآن" : "Book This Package"}
        </button>
      </article>
    `;
  }).join("");
}

window.selectSponsorPackage = function (pkgTitle) {
  const selectEl = document.getElementById("collabPackage");
  if (selectEl) {
    Array.from(selectEl.options).forEach((opt) => {
      if (opt.value === pkgTitle) selectEl.value = pkgTitle;
    });
  }
  document.getElementById("collab").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("brandName").focus(), 550);
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("langBtn").addEventListener("click", () => {
    applyLang(lang === "ar" ? "en" : "ar");
  });

  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  document.querySelectorAll("#contentFilters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#contentFilters .filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePlatformFilter = btn.getAttribute("data-platform");
      renderVideos();
    });
  });

  document.getElementById("collabForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const brand = document.getElementById("brandName").value.trim();
    const pkg = document.getElementById("collabPackage").value;
    const reqNum = "COL-" + Math.floor(1000 + Math.random() * 9000);
    const conf = document.getElementById("collabConfirm");
    conf.hidden = false;
    conf.innerHTML =
      lang === "ar"
        ? `✅ تم استلام طلب التعاون من <strong>${brand}</strong>!<br>رقم الطلب: <strong dir="ltr">${reqNum}</strong> • الباقة: <strong>${pkg}</strong>`
        : `✅ Collaboration request received from <strong>${brand}</strong>!<br>Ref: <strong dir="ltr">${reqNum}</strong> • Tier: <strong>${pkg}</strong>`;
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
