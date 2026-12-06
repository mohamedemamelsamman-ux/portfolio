/* ============================================================
   COACH TAREK EL-ZEINY — Data Seed & localStorage CRUD Layer
   Shared by Public Website (index.html) & Admin Demo (admin.html)
   ============================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "coach_tarek_demo_store_v1";

  const TODAY_ISO = new Date().toISOString().split("T")[0];
  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  }

  const DEFAULT_DATA = {
    settings: {
      coachName: { ar: "كابتن طارق الزيني", en: "Coach Tarek El-Zeiny" },
      coachTitle: {
        ar: "مدرب لياقة بدنية وتأهيل كرة قدم (UEFA & NASM-CPT)",
        en: "Strength, Gym & Football Conditioning Coach (NASM-CPT)"
      },
      coachBio: {
        ar: "أساعد الرياضيين والمبتدئين على بناء قوة وظيفية حقيقية، تطوير السرعة والرشاقة في الملعب، وتحقيق تحولات بدنية مستدامة بعيداً عن الحلول المؤقتة.",
        en: "Helping athletes and everyday performers build functional strength, pitch speed, agility, and sustainable body transformations backed by sports science."
      },
      whatsappNumber: "201000005544", // Safe demo number
      phoneDisplay: "+20 100 000 5544",
      workingDays: [0, 1, 2, 3, 4, 6], // 0=Sun .. 6=Sat (Friday=5 off by default)
      startTime: "10:00",
      endTime: "21:00",
      slotStepMinutes: 60
    },
    programs: [
      {
        id: "prog-gym",
        icon: "dumbbell",
        badge: { ar: "تدريب شخصي 1-on-1", en: "1-on-1 Coaching" },
        title: { ar: "بناء القوة والعضلات في الجيم", en: "1-on-1 Gym Strength & Hypertrophy" },
        duration: { ar: "60 دقيقة / الجلسة • متابعة أسبوعية", en: "60 Min / Session • Weekly Check-in" },
        desc: {
          ar: "برنامج مصمم خصيصاً لجسمك وأهدافك يشمل خطة أوزان متدرجة، تصحيح الأداء الحركي، ونظام تغذية مرن.",
          en: "Tailored hypertrophy & strength programming featuring progressive overload, technique correction, and flexible macros."
        }
      },
      {
        id: "prog-football",
        icon: "trophy",
        badge: { ar: "إعداد لاعبي كرة القدم", en: "Pro Pitch Prep" },
        title: { ar: "اللياقة البدنية والسرعة للاعبي الكرة", en: "Football Speed, Agility & Conditioning" },
        duration: { ar: "75 دقيقة • ملعب أو صالة تورف", en: "75 Min • Turf Pitch Conditioning" },
        desc: {
          ar: "تطوير الانطلاق السريع، الرشاقة وتغيير الاتجاه، قوة الالتحام، والوقاية من إصابات العضلة الضامة والرباط الصليبي.",
          en: "Explosive first-step acceleration, multi-directional agility drills, repeat-sprint stamina, and ACL/groin injury prevention."
        }
      },
      {
        id: "prog-online",
        icon: "smartphone",
        badge: { ar: "متابعة أونلاين شاملة", en: "Remote Coaching" },
        title: { ar: "باقة التحول البدني أونلاين", en: "Online Transformation Blueprint" },
        duration: { ar: "خطة 12 أسبوع • تواصل واتساب يومي", en: "12-Week Plan • Daily WhatsApp Support" },
        desc: {
          ar: "جداول تمرين بالفيديو حسب المتاح في جيمك أو منزلك مع تقييم أسبوعي للأوزان والمقاسات وتعديلات مستمرة.",
          en: "Video-guided gym or home workouts paired with weekly body-composition reviews and dynamic plan adjustments."
        }
      },
      {
        id: "prog-rehab",
        icon: "activity",
        badge: { ar: "استشفاء وحركة", en: "Mobility & Recovery" },
        title: { ar: "تأهيل الإصابات ومرونة المفاصل", en: "Return-to-Play & Athletic Mobility" },
        duration: { ar: "50 دقيقة • تقييم حركي شامل", en: "50 Min • Functional Movement Screen" },
        desc: {
          ar: "جلسات مخصصة بعد الإصابات الرياضية لإعادة التوازن العضلي، تقوية الجذع (Core)، ورفع مدى الحركة بأمان.",
          en: "Targeted post-injury conditioning restoring joint stability, core resilience, and safe return to competitive sport."
        }
      }
    ],
    portfolio: [
      {
        id: "pf-1",
        category: "transformations",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
        title: { ar: "تحول كريم — خسارة 14 كجم دهون في 16 أسبوع", en: "Karim — 14 kg Fat Loss in 16 Weeks" },
        result: {
          ar: "انخفاض نسبة الدهون من 26% إلى 13.5% مع الحفاظ على الكتلة العضلية وتحسين السكوات بنسبة 45%.",
          en: "Dropped body fat from 26% to 13.5% while preserving lean muscle and increasing squat strength by 45%."
        },
        feedback: {
          ar: "\"أفضل نظام مرن التزمت بيه في حياتي بدون حرمان.\"",
          en: "\"The most sustainable coaching system I have ever followed.\""
        }
      },
      {
        id: "pf-2",
        category: "training",
        image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=80",
        title: { ar: "تأهيل بدني موسمي لفريق شباب كرة قدم", en: "Pre-Season Football Conditioning Camp" },
        result: {
          ar: "إعداد بدني مكثف لمدة 6 أسابيع لـ 22 لاعب (سرعة 30 متر، رشاقة، وقدرة تحمل هوائي).",
          en: "6-week high-intensity pitch conditioning for 22 squad players focusing on 30m sprint speed and VO2 max."
        },
        feedback: {
          ar: "\"الفريق كمل الموسم بأقل معدل إصابات عضلية.\"",
          en: "\"Our squad finished the season with record-low soft-tissue injuries.\""
        }
      },
      {
        id: "pf-3",
        category: "transformations",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
        title: { ar: "تحول يوسف — زيادة 7 كجم عضل صافي", en: "Youssef — +7 kg Lean Muscle Gain" },
        result: {
          ar: "برنامج تضخيم نظيف على 20 أسبوع مع متابعة التغذية وتقنيات التنفيذ الدقيق.",
          en: "20-week lean-gain hypertrophy cycle with structured nutrition periodization and form mastery."
        },
        feedback: {
          ar: "\"فرقت معايا جداً متابعة التكنيك والتدرج في الأوزان.\"",
          en: "\"Dialing in technique and progressive tracking changed everything.\""
        }
      },
      {
        id: "pf-4",
        category: "workshops",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80",
        title: { ar: "ورشة عمل: علم السرعة وتفادي الإصابات", en: "Workshop: Sprint Mechanics & ACL Prevention" },
        result: {
          ar: "ورشة عملية بحضور 40 مدرب ولاعب حول آليات الهبوط السليم والإحماء العصبي العضلي.",
          en: "Hands-on clinic for 40 coaches and athletes covering deceleration mechanics and neuromuscular warmups."
        },
        feedback: {
          ar: "\"محتوى عملي مباشر يطبق في الملعب فوراً.\"",
          en: "\"Actionable field protocols we implemented the very next day.\""
        }
      }
    ],
    bookings: [
      {
        id: "BK-1041",
        programId: "prog-football",
        date: offsetDate(1),
        time: "17:00",
        clientName: "عمر شريف",
        clientPhone: "+20 101 234 5678",
        notes: "لاعب جناح — حابب التركيز على الانطلاق والرشاقة قبل اختبارات النادي.",
        status: "Pending",
        createdAt: new Date().toISOString()
      },
      {
        id: "BK-1042",
        programId: "prog-gym",
        date: offsetDate(2),
        time: "19:00",
        clientName: "أحمد خالد",
        clientPhone: "+20 112 987 6543",
        notes: "هدف بناء عضلي وخسارة 6 كيلو دهون.",
        status: "Confirmed",
        createdAt: new Date().toISOString()
      },
      {
        id: "BK-1043",
        programId: "prog-online",
        date: TODAY_ISO,
        time: "14:00",
        clientName: "Adam Hassan",
        clientPhone: "+20 120 445 8899",
        notes: "Training 4 days/week at home with adjustable dumbbells.",
        status: "Pending",
        createdAt: new Date().toISOString()
      }
    ],
    messages: [
      {
        id: "MSG-201",
        name: "سيف الدين مصطفى",
        phone: "+20 109 555 3210",
        message: "السلام عليكم يا كابتن، هل متاح تدريب مجموعات صغيرة لـ 3 لاعبين كرة قدم؟",
        read: false,
        createdAt: new Date().toISOString()
      },
      {
        id: "MSG-202",
        name: "Nourhan Ali",
        phone: "+20 115 222 1900",
        message: "Interested in the Online Transformation blueprint for 12 weeks.",
        read: true,
        createdAt: new Date().toISOString()
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = clone(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, clone(DEFAULT_DATA.settings), parsed.settings || {}),
        programs: Array.isArray(parsed.programs) && parsed.programs.length ? parsed.programs : clone(DEFAULT_DATA.programs),
        portfolio: Array.isArray(parsed.portfolio) ? parsed.portfolio : clone(DEFAULT_DATA.portfolio),
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
        messages: Array.isArray(parsed.messages) ? parsed.messages : []
      };
    } catch (e) {
      const seed = clone(DEFAULT_DATA);
      return seed;
    }
  }

  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  function resetData() {
    const seed = clone(DEFAULT_DATA);
    saveData(seed);
    return seed;
  }

  function parseMinutes(hhmm) {
    const [h, m] = String(hhmm || "09:00").split(":").map(Number);
    return (isNaN(h) ? 9 : h) * 60 + (isNaN(m) ? 0 : m);
  }

  function formatHHMM(totalMins) {
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function generateTimeSlots(dateStr, settings) {
    if (!dateStr) return [];
    const parts = dateStr.split("-").map(Number);
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    const dayOfWeek = localDate.getDay(); // 0=Sun..6=Sat

    const workDays = Array.isArray(settings.workingDays) ? settings.workingDays : [0, 1, 2, 3, 4, 6];
    if (!workDays.includes(dayOfWeek)) {
      return [];
    }

    const startMin = parseMinutes(settings.startTime || "10:00");
    const endMin = parseMinutes(settings.endTime || "21:00");
    const step = Number(settings.slotStepMinutes) || 60;

    const slots = [];
    for (let t = startMin; t < endMin; t += step) {
      slots.push(formatHHMM(t));
    }
    return slots;
  }

  window.CoachStore = {
    STORAGE_KEY,
    DEFAULT_DATA,
    getData,
    saveData,
    resetData,
    generateTimeSlots,

    addBooking(booking) {
      const data = getData();
      const record = Object.assign(
        {
          id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
          status: "Pending",
          createdAt: new Date().toISOString()
        },
        booking
      );
      data.bookings.unshift(record);
      saveData(data);
      return record;
    },

    updateBookingStatus(id, status) {
      const data = getData();
      const target = data.bookings.find((b) => b.id === id);
      if (target) {
        target.status = status;
        saveData(data);
      }
      return data;
    },

    updateSettings(patch) {
      const data = getData();
      data.settings = Object.assign({}, data.settings, patch);
      saveData(data);
      return data;
    },

    addPortfolioItem(item) {
      const data = getData();
      data.portfolio.unshift(
        Object.assign({ id: `pf-${Date.now()}` }, item)
      );
      saveData(data);
      return data;
    },

    deletePortfolioItem(id) {
      const data = getData();
      data.portfolio = data.portfolio.filter((p) => p.id !== id);
      saveData(data);
      return data;
    },

    addMessage(msg) {
      const data = getData();
      const record = Object.assign(
        {
          id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
          read: false,
          createdAt: new Date().toISOString()
        },
        msg
      );
      data.messages.unshift(record);
      saveData(data);
      return record;
    },

    toggleMessageRead(id) {
      const data = getData();
      const msg = data.messages.find((m) => m.id === id);
      if (msg) {
        msg.read = !msg.read;
        saveData(data);
      }
      return data;
    },

    deleteMessage(id) {
      const data = getData();
      data.messages = data.messages.filter((m) => m.id !== id);
      saveData(data);
      return data;
    }
  };
})();
