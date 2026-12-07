/**
 * Mohamed Emam Elsamman — Dynamic Portfolio & Interactive CV Renderer
 * Reads all sections from window.getPortfolioData() (managed via admin.html)
 * and renders Arabic/English content dynamically without any backend server.
 */

const uiTranslations = {
  en: {
    "brand.name": "Mohamed Emam",
    "brand.role": "Software Developer Specialist",
    "nav.about": "What I Do",
    "nav.liveProjects": "Live Projects",
    "nav.skills": "Skills",
    "nav.experience": "Companies",
    "nav.projects": "Solutions",
    "nav.education": "Education",
    "nav.contact": "Contact",

    "hero.ctaPrimary": "Start a Conversation",
    "hero.ctaHelp": "How Can I Help You?",
    "hero.ctaAfterSales": "After-Sales Service",
    "hero.ctaSecondary": "View Companies & Experience",
    "hero.ctaDownload": "Download / Print CV",

    "about.tag": "What I Offer",
    "about.title": "How I Help Businesses & Clients Succeed",
    "about.subtitle": "Complete software solutions built for clarity, speed, and real business impact — with live testing on my private server, full hosting setup, and 2+ months of free post-launch maintenance.",

    "guarantee.tag": "VIP Client Peace-of-Mind Guarantee",
    "guarantee.title": "With You Every Step: From Live Testing on My Server to Long After Launch!",
    "guarantee.p1.title": "Free Live Testing on My Server",
    "guarantee.p1.desc": "I deploy your project on my private server first so you can test every feature live before going public.",
    "guarantee.p2.title": "Full Hosting & Domain Assistance",
    "guarantee.p2.desc": "Don't have hosting? I guide and handle your domain, server setup, and deployment from A to Z.",
    "guarantee.p3.title": "2+ Months Free Maintenance & Revisions",
    "guarantee.p3.desc": "Free revisions as agreed plus at least 2 full months of free technical maintenance during live operation.",

    "showcase.tag": "Live Demos & Interactive Designs",
    "showcase.title": "Featured Live Projects & Links",
    "showcase.subtitle": "Explore real, interactive web applications and UI systems — click any project to open and experience it live.",

    "skills.tag": "Technical Arsenal",
    "skills.title": "Technologies, Patterns & Tools",
    "skills.subtitle": "A comprehensive full-stack .NET and frontend toolkit refined over a decade of production delivery.",

    "comp.tag": "Work History & Partners",
    "comp.title": "Prominent Companies I've Worked With",
    "comp.subtitle": "Over 10 years of trusted collaboration with software houses, enterprise companies, and direct clients.",
    "comp.ctaCard.title": "Full Career Timeline",
    "comp.ctaCard.desc": "Explore detailed achievements & dates across all roles",
    "comp.ctaCard.btn": "Open Timeline Popup",
    "comp.openModalBtn": "View Detailed Career Timeline (2015 – Present)",

    "exp.tag": "Career Journey (2015 – Present)",
    "exp.title": "Full Chronological Work History",

    "projects.tag": "Highlighted Deliveries",
    "projects.title": "Enterprise Case Studies & Solutions",
    "projects.subtitle": "Representative real-world engineering challenges solved across ERP systems, architectural consulting, and full-stack platforms.",

    "edu.tag": "Academic & Credentials",
    "edu.title": "Education, Certifications & Training",

    "contact.tag": "Get In Touch",
    "contact.title": "Let's Build or Scale Your Next System",
    "contact.desc": "Whether you need a senior specialist for an enterprise ERP system, a technical consultant to upgrade an existing project, or a custom website — feel free to reach out directly.",
    "contact.emailLabel": "Email Address",
    "contact.phoneLabel": "Phone / WhatsApp",
    "contact.linkedinLabel": "LinkedIn Profile",
    "contact.formTitle": "Send a Direct Message",
    "contact.formName": "Your Name",
    "contact.formEmail": "Your Email",
    "contact.formSubject": "Subject / Project Type",
    "contact.formMessage": "Message Details",
    "contact.formSubmit": "Send via Email",
    "contact.formWhatsapp": "Send via WhatsApp",

    "footer.visitorsLabel": "Total Visitors:",
    "footer.copy": "© 2026 Mohamed Emam Elsamman. All rights reserved."
  },

  ar: {
    "brand.name": "محمد إمام السمان",
    "brand.role": "أخصائي تطوير برمجيات",
    "nav.about": "ماذا أقدم",
    "nav.liveProjects": "معرض المشاريع",
    "nav.skills": "المهارات",
    "nav.experience": "الشركات",
    "nav.projects": "الحلول البرمجية",
    "nav.education": "التعليم",
    "nav.contact": "تواصل معي",

    "hero.ctaPrimary": "تواصل معي الآن",
    "hero.ctaHelp": "كيف أساعدك؟",
    "hero.ctaAfterSales": "خدمة ما بعد البيع",
    "hero.ctaSecondary": "أبرز الشركات وسنوات الخبرة",
    "hero.ctaDownload": "تحميل / طباعة الـ CV",

    "about.tag": "الخبرات والخدمات",
    "about.title": "كيف أساعد الشركات والعملاء على النجاح؟",
    "about.subtitle": "حلول برمجية متكاملة تجمع بين قوة الأداء وسهولة الاستخدام — مع تجربة حية على سيرفري الخاص، ومساعدة كاملة في الاستضافة والدومين، وضمان صيانة وتعديلات مجانية لا تقل عن شهرين بعد التشغيل.",

    "guarantee.tag": "ضمان راحة البال للعميل (VIP Client Guarantee)",
    "guarantee.title": "معاك خطوة بخطوة: من التجربة على سيرفري الخاص وحتى ما بعد التشغيل!",
    "guarantee.p1.title": "سيرفر خاص للتجربة أولاً",
    "guarantee.p1.desc": "برفع مشروعك على سيرفري الخاص تجربه لايف وتتأكد من كل تفصيلة قبل الإطلاق.",
    "guarantee.p2.title": "مساعدة كاملة في الاستضافة والدومين",
    "guarantee.p2.desc": "لو معندكش استضافة، بساعدك في اختيار وحجز أفضل سيرفر ودومين وربطهم بالكامل.",
    "guarantee.p3.title": "+2 شهرين صيانة وتعديلات مجانية",
    "guarantee.p3.desc": "تعديلات مجانية حسب الاتفاق + صيانة فنية مجانية لا تقل عن شهرين طوال فترة التشغيل.",

    "showcase.tag": "نماذج حية وتصميمات تفاعلية",
    "showcase.title": "معرض المشاريع والروابط المباشرة",
    "showcase.subtitle": "تصفح مشاريع وتصميمات فعلية شغالة لايف — اضغط على أي مشروع لمعاينته وتجربته بنفسك.",

    "skills.tag": "الترسانة التقنية",
    "skills.title": "التقنيات والأنماط البرمجية والأدوات",
    "skills.subtitle": "منظومة متكاملة من أدوات تطوير الـ Full-Stack .NET وتصميم الواجهات صُقلت على مدار أكثر من عقد من العمل الفعلي.",

    "comp.tag": "سجل الخبرات والشركات",
    "comp.title": "أبرز الشركات التي عملت معها",
    "comp.subtitle": "أكثر من 10 سنوات من التعاون المثمر مع شركات البرمجيات والمؤسسات والعملاء المباشرين.",
    "comp.ctaCard.title": "المخطط الزمني الكامل",
    "comp.ctaCard.desc": "اضغط لاستعراض التفاصيل والتواريخ والمهام لكل شركة",
    "comp.ctaCard.btn": "عرض المخطط الزمني",
    "comp.openModalBtn": "عرض المخطط الزمني التفصيلي للخبرات (2015 – الآن)",

    "exp.tag": "المسيرة المهنية (2015 – الآن)",
    "exp.title": "المخطط الزمني الكامل للخبرات والشركات",

    "projects.tag": "نماذج من الإنجازات",
    "projects.title": "دراسات حالة وحلول برمجية (Case Studies)",
    "projects.subtitle": "نماذج حقيقية للتحديات الهندسية التي تم إنجازها في أنظمة الـ ERP، والاستشارات المعمارية، وتطوير الأنظمة المتكاملة.",

    "edu.tag": "المؤهلات العلمية والشهادات",
    "edu.title": "التعليم، الشهادات المعتمدة والتدريب",

    "contact.tag": "تواصل مباشر",
    "contact.title": "لنبدأ العمل على مشروعك أو نظامك القادم",
    "contact.desc": "سواء كنت تبحث عن أخصائي خبير لتطوير نظام ERP، أو استشاري تقني لتحديث مشروع قائم، أو بناء موقع وتطبيق ويب متكامل — يسعدني تواصلك المباشر.",
    "contact.emailLabel": "البريد الإلكتروني",
    "contact.phoneLabel": "الهاتف / واتساب",
    "contact.linkedinLabel": "حساب LinkedIn",
    "contact.formTitle": "أرسل رسالة مباشرة",
    "contact.formName": "الاسم بالكامل",
    "contact.formEmail": "البريد الإلكتروني",
    "contact.formSubject": "الموضوع / نوع المشروع",
    "contact.formMessage": "تفاصيل الرسالة",
    "contact.formSubmit": "إرسال عبر الإيميل",
    "contact.formWhatsapp": "إرسال عبر واتساب",

    "footer.visitorsLabel": "إجمالي الزوار:",
    "footer.copy": "© 2026 محمد إمام السمان. جميع الحقوق محفوظة."
  }
};

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function attachInteractiveDrag({ viewportEl, getTrackEl, isDisabled, getBasePct, onStep, onSnapBack, onDragStart, onDragEnd }) {
  if (!viewportEl) return;
  let activePointerId = null;
  let startX = 0;
  let startY = 0;
  let lastDx = 0;
  let axisLocked = null;
  let didDrag = false;

  function onPointerMove(ev) {
    if (activePointerId === null || ev.pointerId !== activePointerId) return;
    const dx = ev.clientX - startX;
    const dy = ev.clientY - startY;

    if (!axisLocked) {
      if (Math.hypot(dx, dy) < 6) return;
      axisLocked = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (axisLocked === "y") {
        finishDrag(ev);
        return;
      }
      viewportEl.classList.add("is-grabbing");
    }

    if (axisLocked === "x") {
      didDrag = true;
      lastDx = dx;
      const track = getTrackEl();
      if (!track) return;
      track.style.transition = "none";
      const dragPct = (dx / Math.max(1, viewportEl.clientWidth)) * 100;
      track.style.transform = `translateX(${getBasePct() + dragPct}%)`;
    }
  }

  function finishDrag(ev) {
    if (activePointerId === null || ev.pointerId !== activePointerId) return;
    activePointerId = null;
    viewportEl.classList.remove("is-grabbing");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", finishDrag);
    window.removeEventListener("pointercancel", finishDrag);

    const track = getTrackEl();
    if (track) track.style.transition = "";

    if (didDrag) {
      const suppressClick = (clickEv) => {
        clickEv.preventDefault();
        clickEv.stopPropagation();
      };
      viewportEl.addEventListener("click", suppressClick, { capture: true, once: true });
      setTimeout(() => viewportEl.removeEventListener("click", suppressClick, { capture: true }), 80);

      if (Math.abs(lastDx) > 45) {
        onStep(lastDx < 0 ? 1 : -1);
      } else if (onSnapBack) {
        onSnapBack();
      }
    }
    if (onDragEnd) onDragEnd();
  }

  viewportEl.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    if (isDisabled && isDisabled()) return;
    activePointerId = ev.pointerId;
    startX = ev.clientX;
    startY = ev.clientY;
    lastDx = 0;
    axisLocked = null;
    didDrag = false;
    if (onDragStart) onDragStart();
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", finishDrag);
    window.addEventListener("pointercancel", finishDrag);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const themeToggleBtn = document.getElementById("themeToggle");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const printCvBtn = document.getElementById("printCvBtn");
  const contactForm = document.getElementById("contactForm");
  const sendWhatsappBtn = document.getElementById("sendWhatsappBtn");

  // Modal Elements
  const timelineModal = document.getElementById("timelineModal");
  const openTimelineBtn = document.getElementById("openTimelineBtn");
  const closeTimelineBtn = document.getElementById("closeTimelineBtn");

  // 1. Theme Setup
  const savedTheme = localStorage.getItem("me_portfolio_theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("me_portfolio_theme", nextTheme);
  });

  // 2. Language & Dynamic Data Rendering
  let currentLang = localStorage.getItem("me_portfolio_lang") || "ar";

  function renderAll(lang) {
    const data = window.getPortfolioData();
    const dict = uiTranslations[lang] || uiTranslations.ar;

    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    langLabel.textContent = lang === "en" ? "العربية" : "English";

    // Dynamic SEO Document Title & Meta Description per language
    const pageTitle =
      lang === "ar"
        ? `${data.hero.name.ar} | ${data.hero.title.ar} (.NET) — ${data.hero.name.en}`
        : `${data.hero.name.en} | ${data.hero.title.en} (.NET) & Technical Consultant`;
    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.hero.description && data.hero.description[lang]) {
      metaDesc.setAttribute("content", data.hero.description[lang]);
    }

    // Static UI labels
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    // Hero Section
    document.getElementById("heroBadge").textContent = data.hero.badge[lang] || "";
    document.getElementById("heroGreeting").textContent = data.hero.greeting[lang] || "";
    document.getElementById("heroName").textContent = data.hero.name[lang] || "";
    document.getElementById("heroTitle").textContent = data.hero.title[lang] || "";
    document.getElementById("heroSubtitle2").textContent = data.hero.subtitle2[lang] || "";
    document.getElementById("heroDesc").textContent = data.hero.description[lang] || "";

    // Hero Quick Contact Links
    const c = data.contact;
    document.getElementById("heroQuickLinks").innerHTML = `
      <a href="mailto:${escapeHtml(c.email)}" class="quick-link">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
        <span>${escapeHtml(c.email)}</span>
      </a>
      <a href="tel:+${escapeHtml(c.whatsappNumber)}" class="quick-link">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
        <span dir="ltr">${escapeHtml(c.phoneDisplay)}</span>
      </a>
      <a href="${escapeHtml(c.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="quick-link">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
        <span>LinkedIn</span>
      </a>
    `;

    // Counters Grid
    const counterIcons = {
      blue: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
      indigo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"></path><path d="M5 21V7l8-4v18"></path><path d="M19 21V11l-6-4"></path></svg>`,
      emerald: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
      amber: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
    };

    document.getElementById("countersGrid").innerHTML = (data.counters || [])
      .map(
        (cnt) => `
      <div class="counter-card">
        <div class="counter-icon counter-icon-${escapeHtml(cnt.color || "blue")}">
          ${counterIcons[cnt.color] || counterIcons.blue}
        </div>
        <div class="counter-body">
          <span class="counter-number" data-count-target="${escapeHtml(cnt.number)}">${escapeHtml(cnt.number)}</span>
          <span class="counter-title">${escapeHtml(cnt.title[lang])}</span>
          <span class="counter-sub">${escapeHtml(cnt.sub[lang])}</span>
        </div>
      </div>
    `
      )
      .join("");

    // Count-Up Animation on initial render for numeric Hero Counters (+10, +7, etc.)
    if (!window.__countersAnimatedOnce) {
      window.__countersAnimatedOnce = true;
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReducedMotion) {
        document.querySelectorAll("#countersGrid .counter-number[data-count-target]").forEach((el) => {
          const raw = el.getAttribute("data-count-target") || "";
          const match = raw.match(/^([+\-]?)(\d+)(.*)$/);
          if (!match) return;
          const prefix = match[1];
          const targetNum = parseInt(match[2], 10);
          const suffix = match[3];
          const duration = 1100;
          const startTs = performance.now();

          function step(now) {
            const p = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(eased * targetNum);
            el.textContent = `${prefix}${val}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          }
          el.textContent = `${prefix}0${suffix}`;
          requestAnimationFrame(step);
        });
      }
    }

    // Services Interactive Showcase (Master Selector Rail + Live Detail Stage)
    const servicesList = data.services || [];
    if (window.__activeServiceIdx === undefined || window.__activeServiceIdx >= servicesList.length) {
      window.__activeServiceIdx = 0;
    }

    const serviceIcons = [
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path><path d="M6 8h4M6 12h8"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`,
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>`
    ];

    function buildServiceStageMarkup(srv, idx) {
      const impactText = srv.impact && srv.impact[lang] ? srv.impact[lang] : "";
      const impactHtml = impactText ? `<div class="service-impact-box">${escapeHtml(impactText)}</div>` : "";
      const techHtml =
        srv.tech && srv.tech.length
          ? `<div class="service-tech-row">${srv.tech
              .map((t) => `<span class="service-tech-pill" dir="ltr">${escapeHtml(t)}</span>`)
              .join("")}</div>`
          : "";
      const ctaText =
        srv.cta && srv.cta[lang]
          ? srv.cta[lang]
          : lang === "ar"
          ? "اطلب هذه الخدمة الآن"
          : "Request This Service";

      return `
      <article class="service-stage service-${escapeHtml(srv.color || "blue")}">
        <div class="service-top">
          <div style="display:flex; align-items:center; gap:14px;">
            <div class="service-icon-wrap">
              ${serviceIcons[idx % serviceIcons.length]}
            </div>
            <div>
              <span class="service-pill">${escapeHtml(srv.pill[lang])}</span>
              <h3 class="service-title">${escapeHtml(srv.title[lang])}</h3>
            </div>
          </div>
          <span class="service-num" dir="ltr">${escapeHtml(srv.num)}</span>
        </div>

        <p class="service-desc">${escapeHtml(srv.desc[lang])}</p>

        <ul class="service-highlights">
          ${(srv.highlights || []).map((h) => `<li>${escapeHtml(h[lang])}</li>`).join("")}
        </ul>

        ${impactHtml}
        ${techHtml}

        <div class="service-footer">
          <button type="button" class="service-cta-btn" data-service-subject="${escapeHtml(srv.title[lang])}">
            <span>${escapeHtml(ctaText)}</span>
            <svg class="icon icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </article>`;
    }

    function renderServicesInteractive() {
      const gridEl = document.getElementById("servicesGrid");
      if (!gridEl || !servicesList.length) return;

      const activeIdx = window.__activeServiceIdx || 0;
      const srv = servicesList[activeIdx] || servicesList[0];

      const railHtml = servicesList
        .map(
          (item, idx) => `
        <button type="button" class="service-rail-item service-${escapeHtml(item.color || "blue")} ${
            idx === activeIdx ? "active" : ""
          }" data-service-tab="${idx}">
          <span class="rail-num" dir="ltr">${escapeHtml(item.num || `0${idx + 1}`)}</span>
          <span class="rail-icon">${serviceIcons[idx % serviceIcons.length]}</span>
          <span class="rail-text">
            <strong>${escapeHtml(item.title[lang])}</strong>
            <small>${escapeHtml(item.pill[lang])}</small>
          </span>
          <svg class="icon icon-arrow rail-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>`
        )
        .join("");

      const desktopStageHtml = buildServiceStageMarkup(srv, activeIdx);

      const mobileSlidesHtml = servicesList
        .map(
          (item, idx) =>
            `<div class="services-mobile-slide">${buildServiceStageMarkup(item, idx)}</div>`
        )
        .join("");

      const mobileDotsHtml = servicesList
        .map(
          (item, idx) =>
            `<button type="button" class="srv-mob-dot ${idx === activeIdx ? "active" : ""}" data-srv-dot="${idx}" aria-label="Service ${
              idx + 1
            }">${escapeHtml(item.num || `0${idx + 1}`)}</button>`
        )
        .join("");

      gridEl.innerHTML = `
        <div class="services-rail">${railHtml}</div>
        <div class="services-stage-wrap">${desktopStageHtml}</div>
        <div class="services-mobile-carousel">
          <div class="srv-mob-controls">
            <div class="srv-mob-dots">${mobileDotsHtml}</div>
            <div class="srv-mob-arrows" dir="ltr">
              <button type="button" class="srv-mob-arrow" id="srvMobPrev" aria-label="Previous Service">‹</button>
              <button type="button" class="srv-mob-arrow" id="srvMobNext" aria-label="Next Service">›</button>
            </div>
          </div>
          <div class="services-mobile-viewport" id="srvMobileViewport" dir="ltr">
            <div class="services-mobile-track" id="srvMobileTrack" style="transform: translateX(-${activeIdx * 100}%);">
              ${mobileSlidesHtml}
            </div>
          </div>
        </div>
      `;

      function syncMobileCarousel(nextIdx) {
        const count = servicesList.length;
        const safeIdx = ((nextIdx % count) + count) % count;
        window.__activeServiceIdx = safeIdx;
        const track = document.getElementById("srvMobileTrack");
        if (track) track.style.transform = `translateX(-${safeIdx * 100}%)`;
        gridEl.querySelectorAll(".srv-mob-dot").forEach((d, i) => d.classList.toggle("active", i === safeIdx));
        gridEl.querySelectorAll(".service-rail-item").forEach((r, i) => r.classList.toggle("active", i === safeIdx));
      }

      gridEl.querySelectorAll(".service-rail-item").forEach((tab) => {
        tab.addEventListener("click", () => {
          window.__activeServiceIdx = parseInt(tab.getAttribute("data-service-tab"), 10) || 0;
          renderServicesInteractive();
        });
      });

      gridEl.querySelectorAll(".srv-mob-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          syncMobileCarousel(parseInt(dot.getAttribute("data-srv-dot"), 10) || 0);
        });
      });

      document.getElementById("srvMobPrev")?.addEventListener("click", () => {
        syncMobileCarousel((window.__activeServiceIdx || 0) - 1);
      });

      document.getElementById("srvMobNext")?.addEventListener("click", () => {
        syncMobileCarousel((window.__activeServiceIdx || 0) + 1);
      });

      // Live Mouse & Touch Drag Support on Mobile Services Carousel
      const mobVp = document.getElementById("srvMobileViewport");
      if (mobVp) {
        attachInteractiveDrag({
          viewportEl: mobVp,
          getTrackEl: () => document.getElementById("srvMobileTrack"),
          isDisabled: () => window.innerWidth > 960,
          getBasePct: () => -((window.__activeServiceIdx || 0) * 100),
          onStep: (delta) => syncMobileCarousel((window.__activeServiceIdx || 0) + delta),
          onSnapBack: () => syncMobileCarousel(window.__activeServiceIdx || 0)
        });
      }

      gridEl.querySelectorAll(".service-cta-btn").forEach((ctaBtn) => {
        ctaBtn.addEventListener("click", () => {
          const subjectTitle = ctaBtn.getAttribute("data-service-subject") || "";
          if (window.PortfolioAnalytics) {
            window.PortfolioAnalytics.recordEvent("service_click", { index: window.__activeServiceIdx || 0, title: subjectTitle });
          }
          const subjectInput = document.getElementById("senderSubject");
          const contactSection = document.getElementById("contact");
          if (subjectInput) subjectInput.value = subjectTitle;
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
            setTimeout(() => {
              const nameInput = document.getElementById("senderName");
              if (nameInput) nameInput.focus();
            }, 550);
          }
        });
      });
    }

    renderServicesInteractive();

    // Live Projects Carousel (above Skills)
    if (typeof window.renderProjectsCarousel === "function") {
      window.renderProjectsCarousel(data.showcaseProjects || [], lang);
    }

    // Skills Grid
    document.getElementById("skillsGrid").innerHTML = (data.skills || [])
      .map(
        (cat) => `
      <div class="card skill-category reveal visible">
        <div class="skill-cat-header">
          <span class="skill-dot dot-${escapeHtml(cat.color || "blue")}"></span>
          <h3>${escapeHtml(cat.title[lang])}</h3>
        </div>
        <div class="skill-tags">
          ${(cat.items || [])
            .map(
              (it) =>
                `<span class="skill-tag ${it.highlight ? "highlight" : ""}">${escapeHtml(it.name)}</span>`
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    // Companies 4-Column Grid + Timeline Action Card
    const badgeClasses = {
      active: "status-active",
      lead: "status-lead",
      multi: "status-multi"
    };

    const companyCardsHtml = (data.companies || [])
      .map((comp) => {
        const badgeHtml =
          comp.badgeType && comp.badgeType !== "none" && comp.badgeText && comp.badgeText[lang]
            ? `<span class="company-status ${badgeClasses[comp.badgeType] || "status-active"}">${escapeHtml(comp.badgeText[lang])}</span>`
            : "";

        return `
        <article class="card company-card reveal visible">
          ${badgeHtml}
          <div class="company-logo-box">
            <img src="${escapeHtml(comp.logo)}" alt="${escapeHtml(comp.name[lang])}" loading="lazy" />
          </div>
          <h3 class="company-name">${escapeHtml(comp.name[lang])}</h3>
          <p class="company-role">${escapeHtml(comp.role[lang])}</p>
          <div class="company-duration">
            <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>${escapeHtml(comp.years[lang])}</span>
          </div>
        </article>
      `;
      })
      .join("");

    const actionCardHtml = `
      <article class="card company-card company-cta-card reveal visible" id="openTimelineCard" role="button" tabindex="0">
        <div class="company-cta-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
        </div>
        <h3 class="company-name">${escapeHtml(dict["comp.ctaCard.title"])}</h3>
        <p class="company-role">${escapeHtml(dict["comp.ctaCard.desc"])}</p>
        <span class="company-cta-btn">
          <span>${escapeHtml(dict["comp.ctaCard.btn"])}</span>
          <svg class="icon icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </article>
    `;

    document.getElementById("companiesGrid").innerHTML = companyCardsHtml + actionCardHtml;

    // Bind click on dynamically rendered 8th card
    const openTimelineCard = document.getElementById("openTimelineCard");
    if (openTimelineCard) {
      openTimelineCard.addEventListener("click", openModal);
      openTimelineCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal();
        }
      });
    }

    // Timeline inside Popup Modal
    document.getElementById("timelineList").innerHTML = (data.timeline || [])
      .map((item) => {
        const badgeCls =
          item.badgeType === "current"
            ? "current-badge"
            : item.badgeType === "consultant"
            ? "consultant-badge"
            : "";
        const tagsHtml =
          item.tags && item.tags.length
            ? `<div class="timeline-tags">${item.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</div>`
            : "";

        return `
        <article class="timeline-item">
          <div class="timeline-marker ${item.isCurrent ? "active-marker" : ""}"></div>
          <div class="card timeline-card">
            <div class="timeline-header">
              <div>
                <span class="timeline-badge ${badgeCls}">${escapeHtml(item.badge[lang])}</span>
                <h3 class="timeline-role">${escapeHtml(item.role[lang])}</h3>
                <p class="timeline-company">${escapeHtml(item.company[lang])}</p>
              </div>
              <span class="timeline-date">${escapeHtml(item.date[lang])}</span>
            </div>
            <ul class="timeline-list">
              ${(item.bullets || []).map((b) => `<li>${escapeHtml(b[lang])}</li>`).join("")}
            </ul>
            ${tagsHtml}
          </div>
        </article>
      `;
      })
      .join("");

    // Projects / Case Studies Grid
    document.getElementById("projectsGrid").innerHTML = (data.projects || [])
      .map(
        (p) => `
      <article class="card project-card reveal visible">
        <div class="project-top">
          <span class="project-category">${escapeHtml(p.category[lang])}</span>
          <div class="project-icon">${escapeHtml(p.num)}</div>
        </div>
        <h3 class="project-title">${escapeHtml(p.title[lang])}</h3>
        <p class="project-desc">${escapeHtml(p.desc[lang])}</p>
        <div class="project-metrics">
          <div class="metric">
            <strong>${escapeHtml(p.m1Val[lang])}</strong>
            <span>${escapeHtml(p.m1Lbl[lang])}</span>
          </div>
          <div class="metric">
            <strong>${escapeHtml(p.m2Val[lang])}</strong>
            <span>${escapeHtml(p.m2Lbl[lang])}</span>
          </div>
        </div>
        <div class="project-stack">
          ${(p.stack || []).map((s) => `<span>${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");

    // Education Grid
    document.getElementById("educationGrid").innerHTML = (data.education || [])
      .map((ed) => {
        const gradeHtml =
          ed.grade && ed.grade[lang]
            ? `<div class="edu-highlight"><span class="grade-pill">${escapeHtml(ed.grade[lang])}</span></div>`
            : "";
        const descHtml =
          ed.desc && ed.desc[lang] ? `<p class="edu-desc">${escapeHtml(ed.desc[lang])}</p>` : "";
        const bulletsHtml =
          ed.bullets && ed.bullets.length
            ? `<ul class="edu-list">${ed.bullets.map((b) => `<li>${escapeHtml(b[lang])}</li>`).join("")}</ul>`
            : "";

        return `
        <article class="card edu-card reveal visible">
          <div class="edu-badge">${escapeHtml(ed.year[lang])}</div>
          <h3 class="edu-title">${escapeHtml(ed.title[lang])}</h3>
          <p class="edu-inst">${escapeHtml(ed.inst[lang])}</p>
          ${gradeHtml}
          ${descHtml}
          ${bulletsHtml}
        </article>
      `;
      })
      .join("");

    // Contact Cards & Footer Links
    document.getElementById("contactCards").innerHTML = `
      <a href="mailto:${escapeHtml(c.email)}" class="contact-item">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </div>
        <div>
          <span class="contact-label">${escapeHtml(dict["contact.emailLabel"])}</span>
          <strong class="contact-value">${escapeHtml(c.email)}</strong>
        </div>
      </a>

      <a href="https://wa.me/${escapeHtml(c.whatsappNumber)}" target="_blank" rel="noopener noreferrer" class="contact-item">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
        </div>
        <div>
          <span class="contact-label">${escapeHtml(dict["contact.phoneLabel"])}</span>
          <strong class="contact-value" dir="ltr">${escapeHtml(c.phoneDisplay)}</strong>
        </div>
      </a>

      <a href="${escapeHtml(c.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-item">
        <div class="contact-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </div>
        <div>
          <span class="contact-label">${escapeHtml(dict["contact.linkedinLabel"])}</span>
          <strong class="contact-value">${escapeHtml(c.linkedinDisplay)}</strong>
        </div>
      </a>
    `;

    const fEmail = document.getElementById("footerEmailLink");
    const fLi = document.getElementById("footerLinkedinLink");
    const fWa = document.getElementById("footerWhatsappLink");
    if (fEmail) fEmail.href = `mailto:${c.email}`;
    if (fLi) fLi.href = c.linkedinUrl;
    if (fWa) fWa.href = `https://wa.me/${c.whatsappNumber}`;

    // Update form placeholders
    const nameInput = document.getElementById("senderName");
    const subjectInput = document.getElementById("senderSubject");
    const messageInput = document.getElementById("senderMessage");

    if (lang === "ar") {
      if (nameInput) nameInput.placeholder = "أحمد محمد...";
      if (subjectInput) subjectInput.placeholder = "مشروع ERP / استشارة تقنية / تصميم موقع";
      if (messageInput) messageInput.placeholder = "اكتب نبذة مختصرة عن المشروع أو المطلوب...";
    } else {
      if (nameInput) nameInput.placeholder = "Ahmed / John...";
      if (subjectInput) subjectInput.placeholder = "ERP Project / Technical Consultation / Web Design";
      if (messageInput) messageInput.placeholder = "Tell me briefly about your project or role...";
    }
  }

  renderAll(currentLang);

  // Record Page Visit Synchronously (0ms delay) & Update Footer Visitor Counter
  function updateVisitorPillUI(count, showPublic) {
    const pill = document.getElementById("visitorCounterPill");
    const numEl = document.getElementById("visitorCountNumber");
    if (numEl) numEl.textContent = Number(count || 0).toLocaleString();
    if (pill) {
      pill.style.display = showPublic === false ? "none" : "inline-flex";
    }
  }

  if (window.PortfolioAnalytics) {
    const info = window.PortfolioAnalytics.recordPageVisit(currentLang, savedTheme, (cloudTotal) => {
      updateVisitorPillUI(cloudTotal, true);
    });
    updateVisitorPillUI(info.totalVisits, info.showPublicCounter);
  }

  // Global Click Delegation for All Contact Links & Hero Buttons
  document.addEventListener("click", (e) => {
    if (!window.PortfolioAnalytics) return;
    const link = e.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";

    if (href.startsWith("mailto:")) {
      window.PortfolioAnalytics.recordEvent("email_click");
    } else if (href.includes("wa.me")) {
      window.PortfolioAnalytics.recordEvent("whatsapp_click");
    } else if (href.includes("linkedin.com")) {
      window.PortfolioAnalytics.recordEvent("linkedin_click");
    } else if (href.startsWith("tel:")) {
      window.PortfolioAnalytics.recordEvent("phone_click");
    } else if (link.closest(".hero-cta")) {
      const label = link.textContent.trim();
      const sectionKey = href === "#afterSalesGuarantee" ? "warranty" : href === "#about" ? "erp" : null;
      window.PortfolioAnalytics.recordEvent("hero_cta", { label, sectionKey });
    }
  });

  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    renderAll(currentLang);
    localStorage.setItem("me_portfolio_lang", currentLang);
    if (window.PortfolioAnalytics) {
      window.PortfolioAnalytics.recordEvent("lang_switch", { lang: currentLang });
    }
  });

  // Live sync if edited or reset in Admin Dashboard in another tab
  window.addEventListener("storage", (e) => {
    if (e.key === "me_portfolio_cms_data") {
      renderAll(currentLang);
    } else if (e.key === "me_portfolio_analytics_real_v2" && window.PortfolioAnalytics) {
      const s = window.PortfolioAnalytics.getStore();
      updateVisitorPillUI(s.totalVisits, s.showPublicCounter);
    }
  });

  // 3. Timeline Popup Modal Logic
  function openModal() {
    if (!timelineModal) return;
    if (window.PortfolioAnalytics) {
      window.PortfolioAnalytics.recordEvent("timeline_open");
    }
    timelineModal.classList.add("open");
    timelineModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!timelineModal) return;
    timelineModal.classList.remove("open");
    timelineModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openTimelineBtn) openTimelineBtn.addEventListener("click", openModal);
  if (closeTimelineBtn) closeTimelineBtn.addEventListener("click", closeModal);

  if (timelineModal) {
    timelineModal.addEventListener("click", (e) => {
      if (e.target === timelineModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (timelineModal && timelineModal.classList.contains("open")) closeModal();
      const pv = document.getElementById("projectPreviewModal");
      if (pv && pv.classList.contains("open") && typeof closeProjectPreviewModal === "function") {
        closeProjectPreviewModal();
      }
    }
  });

  // 4. Mobile Navigation Drawer
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });

  // 5. Scroll Reveal Observer
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // 6. Active Navigation Link on Scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (navLink) {
        if (scrollY >= top && scrollY < top + height) {
          navLink.classList.add("active");
        } else {
          navLink.classList.remove("active");
        }
      }
    });
  });

  // 7. Print / Download CV Button
  if (printCvBtn) {
    printCvBtn.addEventListener("click", () => {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.recordEvent("cv_print");
      }
      window.print();
    });
  }

  // 8. Contact Form (Email & WhatsApp handlers)
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.recordEvent("email_click");
      }
      const c = window.getPortfolioData().contact;
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;
      window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener("click", () => {
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.recordEvent("whatsapp_click");
      }
      const c = window.getPortfolioData().contact;
      const name = document.getElementById("senderName").value.trim() || "Client";
      const subject = document.getElementById("senderSubject").value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("senderMessage").value.trim() || "";
      const text = `Hello Eng. Mohamed, I'm ${name} (${subject}). ${message}`;
      window.open(`https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    });
  }

  // 9. Live Projects Showcase (Filters + Grid/Carousel Toggle + Touch Swipe + Live Preview Modal)
  let carouselIndex = 0;
  let carouselTimer = null;
  let activeShowcaseFilter = "all";
  let showcaseGridMode = false;
  let currentPreviewProjectTitle = "";

  function getVisibleCarouselCount() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function classifyShowcaseProject(item) {
    const id = String(item.id || "").toLowerCase();
    const haystack = `${id} ${item.url || ""} ${(item.tech || []).join(" ")}`.toLowerCase();
    if (haystack.includes("redtrix") || haystack.includes("supermarket") || haystack.includes("lune") || haystack.includes("veloura") || haystack.includes("e-commerce")) {
      return "stores";
    }
    if (haystack.includes("creator") || haystack.includes("architect") || haystack.includes("coach")) {
      return "portfolios";
    }
    return "landing";
  }

  function renderShowcaseFilterBar(allItems, lang) {
    const row = document.getElementById("showcaseFilterRow");
    if (!row) return;
    const filters = [
      { key: "all", ar: `الكل (${allItems.length})`, en: `All (${allItems.length})` },
      { key: "stores", ar: "متاجر وطلب واتساب", en: "Stores & WhatsApp" },
      { key: "portfolios", ar: "بورتفوليو وحجوزات", en: "Portfolios & Booking" },
      { key: "landing", ar: "منصات ومطاعم وطب", en: "Platforms & Landing" }
    ];

    row.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="sc-filter-btn ${activeShowcaseFilter === f.key ? "active" : ""}" data-sc-filter="${f.key}">${escapeHtml(
            f[lang]
          )}</button>`
      )
      .join("");

    row.querySelectorAll(".sc-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeShowcaseFilter = btn.getAttribute("data-sc-filter") || "all";
        window.renderProjectsCarousel(window.getPortfolioData().showcaseProjects || [], currentLang);
      });
    });

    const modeBtn = document.getElementById("showcaseModeBtn");
    if (modeBtn) {
      modeBtn.classList.toggle("active", showcaseGridMode);
      modeBtn.textContent = showcaseGridMode
        ? lang === "ar"
          ? "عرض كسلايدر (كاروسيل)"
          : "Carousel View"
        : lang === "ar"
        ? `عرض الكل (${allItems.length}) كشبكة`
        : `View All (${allItems.length}) Grid`;
    }
  }

  function openProjectPreviewModal(url, titleText) {
    const modal = document.getElementById("projectPreviewModal");
    const iframe = document.getElementById("projectPreviewIframe");
    const titleEl = document.getElementById("previewModalTitle");
    const extLink = document.getElementById("previewExternalLink");
    const stage = document.getElementById("previewIframeStage");
    if (!modal || !iframe) return;

    currentPreviewProjectTitle = titleText;
    if (titleEl) titleEl.textContent = titleText;
    if (extLink) extLink.href = url;
    if (stage) stage.classList.remove("is-mobile");
    modal.querySelectorAll(".device-btn").forEach((b) => b.classList.toggle("active", b.getAttribute("data-device") === "desktop"));

    iframe.src = url;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    stopCarouselAutoplay();
  }

  function closeProjectPreviewModal() {
    const modal = document.getElementById("projectPreviewModal");
    const iframe = document.getElementById("projectPreviewIframe");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (iframe) iframe.src = "about:blank";
    document.body.style.overflow = "";
    if (!showcaseGridMode) startCarouselAutoplay();
  }

  function requestSimilarProject(titleText) {
    const subjectInput = document.getElementById("senderSubject");
    const msgInput = document.getElementById("senderMessage");
    const contactSec = document.getElementById("contact");
    if (subjectInput) {
      subjectInput.value = currentLang === "ar" ? `طلب مشروع مشابه لـ: ${titleText}` : `Similar Project Inquiry: ${titleText}`;
    }
    if (msgInput && !msgInput.value.trim()) {
      msgInput.value =
        currentLang === "ar"
          ? `أعجبني نموذج (${titleText}) وأرغب في تصميم وتنفيذ موقع مشابه لنشاطي.`
          : `I liked the (${titleText}) live demo and would like a tailored version for my business.`;
    }
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("senderName")?.focus(), 550);
    }
  }

  function updateCarouselTransform() {
    const track = document.getElementById("projectsCarouselTrack");
    const dotsWrap = document.getElementById("projectsCarouselDots");
    if (!track) return;

    if (showcaseGridMode) {
      track.style.transform = "none";
      return;
    }

    const totalSlides = track.children.length;
    const visible = getVisibleCarouselCount();
    const maxIdx = Math.max(0, totalSlides - visible);
    if (carouselIndex > maxIdx) carouselIndex = 0;
    if (carouselIndex < 0) carouselIndex = maxIdx;

    const stepPct = 100 / visible;
    track.style.transform = `translateX(-${carouselIndex * stepPct}%)`;

    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, idx) => {
        dot.classList.toggle("active", idx === carouselIndex);
      });
    }
  }

  window.renderProjectsCarousel = function (items, lang) {
    const track = document.getElementById("projectsCarouselTrack");
    const dotsWrap = document.getElementById("projectsCarouselDots");
    if (!track) return;

    const allItems = items || [];
    renderShowcaseFilterBar(allItems, lang);

    const visibleItems =
      activeShowcaseFilter === "all"
        ? allItems
        : allItems.filter((it) => classifyShowcaseProject(it) === activeShowcaseFilter);

    track.innerHTML = visibleItems
      .map((item) => {
        const isInternalAnchor = (item.url || "").startsWith("#");
        const targetAttr = isInternalAnchor ? "" : 'target="_blank" rel="noopener noreferrer"';
        const ctaText = (item.cta && item.cta[lang]) || (lang === "ar" ? "فتح المشروع ↗" : "Open Demo ↗");
        const previewBtnText = lang === "ar" ? "معاينة هنا" : "Live Preview";
        const askSimilarText = lang === "ar" ? "اطلب مثله" : "Request Similar";
        const titleText = (item.title && (item.title[lang] || item.title.ar || item.title.en)) || "";
        const catObj = item.category || item.subtitle || {};
        const catText = catObj[lang] || catObj.ar || catObj.en || "";
        const descObj = item.desc || item.description || {};
        const descText = descObj[lang] || descObj.ar || descObj.en || "";

        return `
        <div class="carousel-slide">
          <article class="showcase-card">
            <div class="showcase-thumb">
              <img src="${escapeHtml(item.image || "")}" alt="${escapeHtml(titleText)}" loading="lazy" />
              ${
                item.badge && item.badge[lang]
                  ? `<span class="showcase-live-badge">${escapeHtml(item.badge[lang])}</span>`
                  : ""
              }
            </div>
            <div class="showcase-body">
              <span class="showcase-cat">${escapeHtml(catText)}</span>
              <h3 class="showcase-title">${escapeHtml(titleText)}</h3>
              <p class="showcase-desc">${escapeHtml(descText)}</p>
              <div class="showcase-tech">
                ${(item.tech || []).map((t) => `<span dir="ltr">${escapeHtml(t)}</span>`).join("")}
              </div>
              <div class="showcase-card-actions">
                <a href="${escapeHtml(item.url || "#")}" ${targetAttr} class="showcase-link-btn">
                  <span>${escapeHtml(ctaText)}</span>
                  <svg class="icon icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <div class="showcase-sub-actions">
                  <button type="button" class="showcase-mini-btn js-inline-preview" data-url="${escapeHtml(item.url || "#")}" data-title="${escapeHtml(titleText)}">
                    <span>🖥️</span><span>${escapeHtml(previewBtnText)}</span>
                  </button>
                  <button type="button" class="showcase-mini-btn js-ask-similar" data-title="${escapeHtml(titleText)}">
                    <span>💬</span><span>${escapeHtml(askSimilarText)}</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
      })
      .join("");

    track.querySelectorAll(".js-inline-preview").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectPreviewModal(btn.getAttribute("data-url"), btn.getAttribute("data-title"));
      });
    });

    track.querySelectorAll(".js-ask-similar").forEach((btn) => {
      btn.addEventListener("click", () => {
        requestSimilarProject(btn.getAttribute("data-title"));
      });
    });

    const visible = getVisibleCarouselCount();
    const needsSliding = !showcaseGridMode && visibleItems.length > visible;
    track.classList.toggle("grid-mode", showcaseGridMode);
    track.classList.toggle("centered", !showcaseGridMode && !needsSliding);

    const controlsEl = document.querySelector(".carousel-controls");
    if (controlsEl) {
      controlsEl.style.display = needsSliding ? "flex" : "none";
    }

    if (dotsWrap) {
      if (!needsSliding) {
        dotsWrap.innerHTML = "";
        dotsWrap.style.display = "none";
      } else {
        dotsWrap.style.display = "flex";
        const pages = Math.max(1, visibleItems.length - visible + 1);
        dotsWrap.innerHTML = Array.from({ length: pages })
          .map(
            (_, idx) =>
              `<button type="button" class="carousel-dot ${idx === 0 ? "active" : ""}" data-slide="${idx}" aria-label="Slide ${
                idx + 1
              }"></button>`
          )
          .join("");

        dotsWrap.querySelectorAll(".carousel-dot").forEach((dot) => {
          dot.addEventListener("click", () => {
            carouselIndex = parseInt(dot.getAttribute("data-slide"), 10) || 0;
            updateCarouselTransform();
            startCarouselAutoplay();
          });
        });
      }
    }

    carouselIndex = 0;
    updateCarouselTransform();
  };

  function startCarouselAutoplay() {
    stopCarouselAutoplay();
    carouselTimer = setInterval(() => {
      const track = document.getElementById("projectsCarouselTrack");
      if (!track) return;
      const visible = getVisibleCarouselCount();
      const maxIdx = Math.max(0, track.children.length - visible);
      carouselIndex = carouselIndex >= maxIdx ? 0 : carouselIndex + 1;
      updateCarouselTransform();
    }, 4500);
  }

  function stopCarouselAutoplay() {
    if (carouselTimer) {
      clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  const prevCarouselBtn = document.getElementById("carouselPrevBtn");
  const nextCarouselBtn = document.getElementById("carouselNextBtn");
  const carouselViewport = document.getElementById("projectsCarouselViewport");

  if (prevCarouselBtn) {
    prevCarouselBtn.addEventListener("click", () => {
      const track = document.getElementById("projectsCarouselTrack");
      if (!track) return;
      const visible = getVisibleCarouselCount();
      const maxIdx = Math.max(0, track.children.length - visible);
      carouselIndex = carouselIndex <= 0 ? maxIdx : carouselIndex - 1;
      updateCarouselTransform();
      startCarouselAutoplay();
    });
  }

  if (nextCarouselBtn) {
    nextCarouselBtn.addEventListener("click", () => {
      const track = document.getElementById("projectsCarouselTrack");
      if (!track) return;
      const visible = getVisibleCarouselCount();
      const maxIdx = Math.max(0, track.children.length - visible);
      carouselIndex = carouselIndex >= maxIdx ? 0 : carouselIndex + 1;
      updateCarouselTransform();
      startCarouselAutoplay();
    });
  }

  if (carouselViewport) {
    carouselViewport.addEventListener("mouseenter", stopCarouselAutoplay);
    carouselViewport.addEventListener("mouseleave", () => {
      if (!showcaseGridMode) startCarouselAutoplay();
    });

    // Live Mouse & Touch Dragging on Live Projects Carousel
    attachInteractiveDrag({
      viewportEl: carouselViewport,
      getTrackEl: () => document.getElementById("projectsCarouselTrack"),
      isDisabled: () => {
        const track = document.getElementById("projectsCarouselTrack");
        if (showcaseGridMode || !track) return true;
        return track.children.length <= getVisibleCarouselCount();
      },
      getBasePct: () => -(carouselIndex * (100 / getVisibleCarouselCount())),
      onDragStart: stopCarouselAutoplay,
      onDragEnd: () => {
        if (!showcaseGridMode) startCarouselAutoplay();
      },
      onStep: (delta) => {
        const track = document.getElementById("projectsCarouselTrack");
        if (!track) return;
        const visible = getVisibleCarouselCount();
        const maxIdx = Math.max(0, track.children.length - visible);
        carouselIndex = delta > 0 ? (carouselIndex >= maxIdx ? 0 : carouselIndex + 1) : carouselIndex <= 0 ? maxIdx : carouselIndex - 1;
        updateCarouselTransform();
      },
      onSnapBack: updateCarouselTransform
    });
  }

  document.getElementById("showcaseModeBtn")?.addEventListener("click", () => {
    showcaseGridMode = !showcaseGridMode;
    window.renderProjectsCarousel(window.getPortfolioData().showcaseProjects || [], currentLang);
    if (showcaseGridMode) {
      stopCarouselAutoplay();
    } else {
      startCarouselAutoplay();
    }
  });

  // Live Preview Modal Device Toggle & Close Handlers
  document.getElementById("closePreviewModalBtn")?.addEventListener("click", closeProjectPreviewModal);
  document.getElementById("projectPreviewModal")?.addEventListener("click", (e) => {
    if (e.target.id === "projectPreviewModal") closeProjectPreviewModal();
  });
  document.getElementById("previewRequestBtn")?.addEventListener("click", () => {
    const title = currentPreviewProjectTitle;
    closeProjectPreviewModal();
    requestSimilarProject(title);
  });
  document.querySelectorAll("#projectPreviewModal .device-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dev = btn.getAttribute("data-device");
      document.querySelectorAll("#projectPreviewModal .device-btn").forEach((b) => b.classList.toggle("active", b === btn));
      const stage = document.getElementById("previewIframeStage");
      if (stage) stage.classList.toggle("is-mobile", dev === "mobile");
    });
  });

  window.addEventListener("resize", () => {
    const data = window.getPortfolioData();
    if (window.renderProjectsCarousel) {
      window.renderProjectsCarousel(data.showcaseProjects || [], currentLang);
    }
  });

  window.renderProjectsCarousel(window.getPortfolioData().showcaseProjects || [], currentLang);
  startCarouselAutoplay();

  // 10. Hero Developer Code & Node Constellation Canvas Animation
  (function initHeroDevCanvas() {
    const canvas = document.getElementById("heroDevCanvas");
    const heroSec = document.getElementById("hero");
    if (!canvas || !heroSec) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const codeTokens = ["<C#/>", ".NET 8", "{ ERP }", "SELECT *", "async", "=>", "[API]", "SQL", "EF Core", "</>", "LINQ", "REST", "Git", "JSON", "UI/UX", "DI"];
    const matrixChars = "0123456789ABCDEF<>{}[]=/+*#;:.アイウエオカキクケコサシスセソタチツテト";
    let width = 0;
    let height = 0;
    let nodes = [];
    let streams = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;
    let tickCount = 0;

    function randomGlyph() {
      return matrixChars[Math.floor(Math.random() * matrixChars.length)];
    }

    function setupCanvas() {
      const rect = heroSec.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Subtle Matrix Digital Waterfall Columns in far background
      const colSpacing = width < 680 ? 28 : 26;
      const colCount = Math.ceil(width / colSpacing);
      streams = Array.from({ length: colCount }, (_, c) => {
        const len = 8 + Math.floor(Math.random() * 8);
        return {
          x: c * colSpacing + 6,
          y: Math.random() * height,
          speed: 0.55 + Math.random() * 0.85,
          step: 16,
          len,
          glyphs: Array.from({ length: len }, randomGlyph)
        };
      });

      const count = width < 680 ? 22 : 42;
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: idx % 3 === 0 ? 3.4 : 2.3,
        token: idx % 2 === 0 ? codeTokens[idx % codeTokens.length] : null,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function drawFrame() {
      tickCount += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Far-Background Subtle Falling Hacker Code Waterfall (Barely Visible)
      ctx.font = "600 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      for (let sIdx = 0; sIdx < streams.length; sIdx++) {
        const st = streams[sIdx];
        if (!prefersReduced) {
          st.y += st.speed;
          if (st.y - st.len * st.step > height) {
            st.y = -Math.random() * 140;
            st.speed = 0.55 + Math.random() * 0.85;
          }
          if (tickCount % 7 === sIdx % 7) {
            const mutIdx = Math.floor(Math.random() * st.len);
            st.glyphs[mutIdx] = randomGlyph();
          }
        }

        for (let k = 0; k < st.len; k++) {
          const gy = st.y - k * st.step;
          if (gy < -16 || gy > height + 16) continue;
          const fade = 1 - k / st.len;
          if (k === 0) {
            ctx.fillStyle = "rgba(167, 243, 208, 0.2)";
          } else {
            ctx.fillStyle = `rgba(52, 211, 153, ${(fade * 0.12).toFixed(3)})`;
          }
          ctx.fillText(st.glyphs[k], st.x, gy);
        }
      }

      // 2. Interactive Developer Node & .NET Code Constellation Layer
      const lineBase = "96, 165, 250";
      const tokenColor = "147, 197, 253";
      const accentColor = "52, 211, 153";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.phase += 0.02;
          if (n.x < -30) n.x = width + 30;
          if (n.x > width + 30) n.x = -30;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;

          // Gentle attraction toward cursor
          const mdx = mouse.x - n.x;
          const mdy = mouse.y - n.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 170 && mdist > 1) {
            n.x += (mdx / mdist) * 0.35;
            n.y += (mdy / mdist) * 0.35;
          }
        }

        // Draw links between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * 0.34;
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Draw node dot or developer code token
        const pulse = 0.7 + Math.sin(n.phase) * 0.3;
        if (n.token) {
          ctx.font = "700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
          ctx.fillStyle = `rgba(${tokenColor}, ${(0.56 * pulse).toFixed(3)})`;
          ctx.fillText(n.token, n.x + 6, n.y + 4);
        } else {
          ctx.fillStyle = `rgba(${accentColor}, ${(0.76 * pulse).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    heroSec.addEventListener("mousemove", (e) => {
      const rect = heroSec.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    heroSec.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    window.addEventListener("resize", setupCanvas);
    setupCanvas();
    drawFrame();

    // Pause canvas loop when Hero is scrolled out of view to save CPU
    if ("IntersectionObserver" in window && !prefersReduced) {
      const visObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !rafId) {
            rafId = window.requestAnimationFrame(drawFrame);
          } else if (!entry.isIntersecting && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        });
      });
      visObs.observe(heroSec);
    }
  })();
});
