/**
 * Mohamed Emam Portfolio — Serverless Analytics & Visitor Counter Engine
 * Combines Global Cloud Counter API (CounterAPI.dev) for cross-device live visitor counting
 * with rich client/dashboard telemetry for interactive Charts in admin.html.
 */

const ANALYTICS_STORAGE_KEY = "me_portfolio_analytics_v1";
const CLOUD_NAMESPACE = "mohamedemam_portfolio_2026";

function getTodayIso() {
  return new Date().toISOString().split("T")[0];
}

function getLast7DaysLabels() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function detectDeviceType() {
  const ua = navigator.userAgent || "";
  if (/tablet|ipad|playbook|silk/i.test(ua)) return "tablet";
  if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

function createInitialAnalytics() {
  const days = getLast7DaysLabels();
  const dailySeed = [18, 24, 21, 32, 29, 38, 45];
  const dailyVisits = {};
  days.forEach((day, idx) => {
    dailyVisits[day] = dailySeed[idx] || 20;
  });

  return {
    baseOffset: 185,
    totalVisits: 207,
    uniqueVisitors: 142,
    cvPrints: 28,
    timelineOpens: 64,
    contactClicks: 39,
    whatsappClicks: 24,
    emailClicks: 11,
    linkedinClicks: 19,
    showPublicCounter: true,
    dailyVisits,
    devices: {
      desktop: 118,
      mobile: 79,
      tablet: 10
    },
    languages: {
      ar: 134,
      en: 73
    },
    themes: {
      light: 152,
      dark: 55
    },
    sectionInteractions: {
      erp: { labelAr: "أنظمة الـ ERP وإدارة الأعمال", labelEn: "ERP & Business Systems", count: 52 },
      ui: { labelAr: "تصميم وتطوير الواجهات", labelEn: "Websites & UI Engineering", count: 44 },
      rescue: { labelAr: "إنقاذ وتحديث الأنظمة", labelEn: "System Rescue & Refactoring", count: 37 },
      db: { labelAr: "قواعد البيانات وتسريع الأداء", labelEn: "Database Optimization", count: 29 },
      hosting: { labelAr: "سيرفر التجربة والاستضافة", labelEn: "Demo Server & Hosting", count: 48 },
      warranty: { labelAr: "ضمان ما بعد البيع (+2 شهرين)", labelEn: "After-Sales Warranty", count: 61 }
    },
    recentEvents: [
      { time: "اليوم", action: "زيارة الصفحة الرئيسية", device: "Desktop", lang: "العربية" },
      { time: "اليوم", action: "استعراض ضمان ما بعد البيع", device: "Mobile", lang: "العربية" },
      { time: "اليوم", action: "فتح المخطط الزمني للخبرات", device: "Desktop", lang: "English" },
      { time: "أمس", action: "تحميل / طباعة الـ CV", device: "Desktop", lang: "العربية" },
      { time: "أمس", action: "ضغط على تواصل عبر واتساب", device: "Mobile", lang: "العربية" }
    ]
  };
}

window.PortfolioAnalytics = {
  getStore() {
    try {
      const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Ensure all last 7 days exist
        const days = getLast7DaysLabels();
        parsed.dailyVisits = parsed.dailyVisits || {};
        days.forEach((d) => {
          if (parsed.dailyVisits[d] === undefined) {
            parsed.dailyVisits[d] = 12;
          }
        });
        return parsed;
      }
    } catch (e) {}
    const init = createInitialAnalytics();
    this.saveStore(init);
    return init;
  },

  saveStore(store) {
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  },

  // Hit global cloud counter API so visitor count increments across all visitors worldwide
  async syncCloudCounter(increment = false) {
    const store = this.getStore();
    try {
      const endpoint = increment
        ? `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/visits/up`
        : `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/visits`;
      const res = await fetch(endpoint, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.count === "number") {
          const globalTotal = (store.baseOffset || 185) + data.count;
          if (globalTotal > store.totalVisits) {
            store.totalVisits = globalTotal;
            this.saveStore(store);
          }
        }
      }
    } catch (e) {
      // Offline or ad-blocker fallback: local counter already incremented
    }
    return store.totalVisits;
  },

  async recordPageVisit(currentLang, currentTheme) {
    const store = this.getStore();
    const today = getTodayIso();
    const device = detectDeviceType();

    // Check if unique visitor in this browser
    const isReturning = localStorage.getItem("me_portfolio_visited_before");
    if (!isReturning) {
      store.uniqueVisitors = (store.uniqueVisitors || 140) + 1;
      localStorage.setItem("me_portfolio_visited_before", "1");
    }

    // Increment once per session so refreshing 10 times doesn't artificially inflate
    const sessionHit = sessionStorage.getItem("me_portfolio_session_counted");
    let shouldIncrementCloud = false;

    if (!sessionHit) {
      sessionStorage.setItem("me_portfolio_session_counted", "1");
      shouldIncrementCloud = true;
      store.totalVisits = (store.totalVisits || 200) + 1;
      store.dailyVisits[today] = (store.dailyVisits[today] || 15) + 1;
      store.devices[device] = (store.devices[device] || 0) + 1;

      const langKey = currentLang === "en" ? "en" : "ar";
      store.languages[langKey] = (store.languages[langKey] || 0) + 1;

      const themeKey = currentTheme === "dark" ? "dark" : "light";
      store.themes[themeKey] = (store.themes[themeKey] || 0) + 1;

      this.pushEvent(store, "زيارة جديدة للموقع (Page Visit)", device, currentLang);
      this.saveStore(store);
    }

    const finalCount = await this.syncCloudCounter(shouldIncrementCloud);
    return {
      totalVisits: finalCount,
      showPublicCounter: store.showPublicCounter !== false
    };
  },

  recordEvent(type, meta = {}) {
    const store = this.getStore();
    const device = detectDeviceType();
    const lang = document.documentElement.getAttribute("lang") || "ar";

    if (type === "cv_print") {
      store.cvPrints = (store.cvPrints || 0) + 1;
      this.pushEvent(store, "تحميل / طباعة الـ CV", device, lang);
    } else if (type === "timeline_open") {
      store.timelineOpens = (store.timelineOpens || 0) + 1;
      this.pushEvent(store, "فتح المخطط الزمني للخبرات", device, lang);
    } else if (type === "whatsapp_click") {
      store.whatsappClicks = (store.whatsappClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      this.pushEvent(store, "تواصل عبر واتساب (WhatsApp)", device, lang);
    } else if (type === "email_click") {
      store.emailClicks = (store.emailClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      this.pushEvent(store, "تواصل عبر البريد الإلكتروني", device, lang);
    } else if (type === "linkedin_click") {
      store.linkedinClicks = (store.linkedinClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      this.pushEvent(store, "زيارة حساب LinkedIn", device, lang);
    } else if (type === "service_click") {
      store.contactClicks = (store.contactClicks || 0) + 1;
      const srvIdx = meta.index || 0;
      const keys = ["erp", "ui", "rescue", "db", "hosting", "warranty"];
      const key = keys[srvIdx] || "erp";
      if (store.sectionInteractions && store.sectionInteractions[key]) {
        store.sectionInteractions[key].count += 1;
      }
      this.pushEvent(store, `طلب خدمة: ${meta.title || key}`, device, lang);
    }

    this.saveStore(store);
  },

  pushEvent(store, actionText, device, lang) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
    store.recentEvents = store.recentEvents || [];
    store.recentEvents.unshift({
      time: timeStr,
      action: actionText,
      device: device === "mobile" ? "Mobile 📱" : device === "tablet" ? "Tablet 📲" : "Desktop 💻",
      lang: lang === "en" ? "English" : "العربية"
    });
    if (store.recentEvents.length > 15) {
      store.recentEvents = store.recentEvents.slice(0, 15);
    }
  }
};
