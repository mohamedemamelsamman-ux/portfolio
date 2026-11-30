/**
 * Mohamed Emam Portfolio — Real-Time Zero-Based Visitor & Event Analytics Engine
 * - Instant synchronous updates (0ms delay) on every page visit/refresh & button click.
 * - Live cross-tab sync with Admin Dashboard (`storage` & `visibilitychange` events).
 * - Non-blocking background cloud counter sync.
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

// Non-blocking cloud counter helper with 2.5s timeout
async function cloudCounterHit(key, increment = false) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const url = increment
      ? `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${key}/up`
      : `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${key}`;
    const res = await fetch(url, { cache: "no-store", signal: controller.signal });
    clearTimeout(timer);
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
        parsed.devices = parsed.devices || { desktop: 0, mobile: 0, tablet: 0 };
        parsed.languages = parsed.languages || { ar: 0, en: 0 };
        parsed.themes = parsed.themes || { light: 0, dark: 0 };
        parsed.sectionInteractions = parsed.sectionInteractions || createZeroAnalytics().sectionInteractions;
        parsed.recentEvents = parsed.recentEvents || [];
        return parsed;
      }
    } catch (e) {}
    const init = createZeroAnalytics();
    this.saveStore(init);
    return init;
  },

  saveStore(store) {
    try {
      store._lastModified = Date.now();
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  },

  resetToZero() {
    localStorage.removeItem("me_portfolio_visited_before_v2");
    sessionStorage.removeItem("me_portfolio_session_counted_v2");
    const zeroed = createZeroAnalytics();
    zeroed._resetTimestamp = Date.now();
    this.saveStore(zeroed);
    return zeroed;
  },

  // Record page visit synchronously first so every refresh/visit updates 100% immediately
  recordPageVisit(currentLang, currentTheme, onCloudUpdate) {
    const store = this.getStore();
    const today = getTodayIso();
    const device = detectDeviceType();

    // 1. Unique visitor check
    const isReturning = localStorage.getItem("me_portfolio_visited_before_v2");
    if (!isReturning) {
      store.uniqueVisitors = (store.uniqueVisitors || 0) + 1;
      localStorage.setItem("me_portfolio_visited_before_v2", "1");
      cloudCounterHit("unique_visitors", true);
    }

    // 2. Always increment totalVisits & dailyVisits on page load/refresh
    store.totalVisits = (store.totalVisits || 0) + 1;
    store.dailyVisits[today] = (store.dailyVisits[today] || 0) + 1;
    store.devices[device] = (store.devices[device] || 0) + 1;

    const langKey = currentLang === "en" ? "en" : "ar";
    store.languages[langKey] = (store.languages[langKey] || 0) + 1;

    const themeKey = currentTheme === "dark" ? "dark" : "light";
    store.themes[themeKey] = (store.themes[themeKey] || 0) + 1;

    this.pushEvent(store, "زيارة وتصفح الصفحة الرئيسية (Page Visit)", device, currentLang);
    this.saveStore(store);

    // 3. Background non-blocking cloud sync
    cloudCounterHit("total_visits", true).then((cloudCount) => {
      if (typeof cloudCount === "number" && !store._resetTimestamp) {
        const latestStore = this.getStore();
        if (cloudCount > latestStore.totalVisits) {
          latestStore.totalVisits = cloudCount;
          this.saveStore(latestStore);
          if (typeof onCloudUpdate === "function") {
            onCloudUpdate(latestStore.totalVisits);
          }
        }
      }
    });

    return {
      totalVisits: store.totalVisits,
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
    } else if (type === "phone_click") {
      store.contactClicks = (store.contactClicks || 0) + 1;
      this.pushEvent(store, "اتصال هاتفي مباشر", device, lang);
    } else if (type === "hero_cta") {
      store.contactClicks = (store.contactClicks || 0) + 1;
      if (meta.sectionKey && store.sectionInteractions && store.sectionInteractions[meta.sectionKey]) {
        store.sectionInteractions[meta.sectionKey].count += 1;
      }
      this.pushEvent(store, `ضغط زر الواجهة: ${meta.label || ""}`, device, lang);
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
    } else if (type === "lang_switch") {
      const langKey = meta.lang === "en" ? "en" : "ar";
      store.languages[langKey] = (store.languages[langKey] || 0) + 1;
      this.pushEvent(store, `تغيير لغة الموقع إلى ${langKey === "en" ? "English" : "العربية"}`, device, meta.lang);
    }

    this.saveStore(store);
  },

  pushEvent(store, actionText, device, lang) {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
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
