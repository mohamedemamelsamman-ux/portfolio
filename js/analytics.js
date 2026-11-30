/**
 * Mohamed Emam Portfolio — Real Zero-Based Visitor & Event Analytics Engine
 * Every counter starts at 0 (zero fake seed data) and increments strictly on real visitor actions,
 * synced with Global Cloud Counter API (CounterAPI.dev) across devices.
 */

const ANALYTICS_STORAGE_KEY = "me_portfolio_analytics_real_v2";
const CLOUD_NAMESPACE = "mohamedemam_live_v2";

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

function createZeroAnalytics() {
  const days = getLast7DaysLabels();
  const dailyVisits = {};
  days.forEach((day) => {
    dailyVisits[day] = 0;
  });

  return {
    baseOffset: 0,
    totalVisits: 0,
    uniqueVisitors: 0,
    cvPrints: 0,
    timelineOpens: 0,
    contactClicks: 0,
    whatsappClicks: 0,
    emailClicks: 0,
    linkedinClicks: 0,
    showPublicCounter: true,
    dailyVisits,
    devices: {
      desktop: 0,
      mobile: 0,
      tablet: 0
    },
    languages: {
      ar: 0,
      en: 0
    },
    themes: {
      light: 0,
      dark: 0
    },
    sectionInteractions: {
      erp: { labelAr: "أنظمة الـ ERP وإدارة الأعمال", labelEn: "ERP & Business Systems", count: 0 },
      ui: { labelAr: "تصميم وتطوير الواجهات", labelEn: "Websites & UI Engineering", count: 0 },
      rescue: { labelAr: "إنقاذ وتحديث الأنظمة", labelEn: "System Rescue & Refactoring", count: 0 },
      db: { labelAr: "قواعد البيانات وتسريع الأداء", labelEn: "Database Optimization", count: 0 },
      hosting: { labelAr: "سيرفر التجربة والاستضافة", labelEn: "Demo Server & Hosting", count: 0 },
      warranty: { labelAr: "ضمان ما بعد البيع (+2 شهرين)", labelEn: "After-Sales Warranty", count: 0 }
    },
    recentEvents: []
  };
}

// Helper to increment or read a specific cloud counter key
async function cloudCounterHit(key, increment = false) {
  try {
    const url = increment
      ? `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${key}/up`
      : `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${key}`;
    const res = await fetch(url, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.count === "number") {
        return data.count;
      }
    }
  } catch (e) {}
  return null;
}

window.PortfolioAnalytics = {
  getStore() {
    try {
      const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const days = getLast7DaysLabels();
        parsed.dailyVisits = parsed.dailyVisits || {};
        days.forEach((d) => {
          if (parsed.dailyVisits[d] === undefined) {
            parsed.dailyVisits[d] = 0;
          }
        });
        return parsed;
      }
    } catch (e) {}
    const init = createZeroAnalytics();
    this.saveStore(init);
    return init;
  },

  saveStore(store) {
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  },

  resetToZero() {
    localStorage.removeItem("me_portfolio_visited_before_v2");
    sessionStorage.removeItem("me_portfolio_session_counted_v2");
    const zeroed = createZeroAnalytics();
    this.saveStore(zeroed);
    return zeroed;
  },

  // Sync with cloud counters
  async syncCloudCounter(increment = false) {
    const store = this.getStore();
    const today = getTodayIso();

    const cloudVisits = await cloudCounterHit("total_visits", increment);
    if (typeof cloudVisits === "number") {
      const total = Math.max(0, (store.baseOffset || 0) + cloudVisits);
      store.totalVisits = Math.max(store.totalVisits, total);
    }

    const cloudToday = await cloudCounterHit(`day_${today}`, increment);
    if (typeof cloudToday === "number") {
      store.dailyVisits[today] = Math.max(store.dailyVisits[today] || 0, cloudToday);
    }

    this.saveStore(store);
    return store.totalVisits;
  },

  async recordPageVisit(currentLang, currentTheme) {
    const store = this.getStore();
    const today = getTodayIso();
    const device = detectDeviceType();

    // Unique visitor check
    const isReturning = localStorage.getItem("me_portfolio_visited_before_v2");
    if (!isReturning) {
      store.uniqueVisitors = (store.uniqueVisitors || 0) + 1;
      localStorage.setItem("me_portfolio_visited_before_v2", "1");
      cloudCounterHit("unique_visitors", true);
    }

    // Session visit check
    const sessionHit = sessionStorage.getItem("me_portfolio_session_counted_v2");
    let shouldIncrementCloud = false;

    if (!sessionHit) {
      sessionStorage.setItem("me_portfolio_session_counted_v2", "1");
      shouldIncrementCloud = true;
      store.totalVisits = (store.totalVisits || 0) + 1;
      store.dailyVisits[today] = (store.dailyVisits[today] || 0) + 1;
      store.devices[device] = (store.devices[device] || 0) + 1;

      const langKey = currentLang === "en" ? "en" : "ar";
      store.languages[langKey] = (store.languages[langKey] || 0) + 1;

      const themeKey = currentTheme === "dark" ? "dark" : "light";
      store.themes[themeKey] = (store.themes[themeKey] || 0) + 1;

      cloudCounterHit(`device_${device}`, true);
      cloudCounterHit(`lang_${langKey}`, true);

      this.pushEvent(store, "زيارة فعلية للموقع (Page Visit)", device, currentLang);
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
      cloudCounterHit("cv_prints", true);
      this.pushEvent(store, "تحميل / طباعة الـ CV", device, lang);
    } else if (type === "timeline_open") {
      store.timelineOpens = (store.timelineOpens || 0) + 1;
      cloudCounterHit("timeline_opens", true);
      this.pushEvent(store, "فتح المخطط الزمني للخبرات", device, lang);
    } else if (type === "whatsapp_click") {
      store.whatsappClicks = (store.whatsappClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      cloudCounterHit("whatsapp_clicks", true);
      this.pushEvent(store, "تواصل عبر واتساب (WhatsApp)", device, lang);
    } else if (type === "email_click") {
      store.emailClicks = (store.emailClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      cloudCounterHit("email_clicks", true);
      this.pushEvent(store, "تواصل عبر البريد الإلكتروني", device, lang);
    } else if (type === "linkedin_click") {
      store.linkedinClicks = (store.linkedinClicks || 0) + 1;
      store.contactClicks = (store.contactClicks || 0) + 1;
      cloudCounterHit("linkedin_clicks", true);
      this.pushEvent(store, "زيارة حساب LinkedIn", device, lang);
    } else if (type === "service_click") {
      store.contactClicks = (store.contactClicks || 0) + 1;
      const srvIdx = meta.index || 0;
      const keys = ["erp", "ui", "rescue", "db", "hosting", "warranty"];
      const key = keys[srvIdx] || "erp";
      if (store.sectionInteractions && store.sectionInteractions[key]) {
        store.sectionInteractions[key].count += 1;
      }
      cloudCounterHit(`srv_${key}`, true);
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
