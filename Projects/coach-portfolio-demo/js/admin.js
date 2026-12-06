/* ============================================================
   COACH TAREK EL-ZEINY — Admin Dashboard Controller (admin.html)
   ============================================================ */

(function () {
  "use strict";

  const SESSION_AUTH_KEY = "coach_admin_demo_authed";
  let activeTab = "bookings";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function showToast(msg) {
    const el = document.getElementById("coachToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._tm);
    el._tm = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function renderStats(data, lang) {
    const el = document.getElementById("adminStatsGrid");
    if (!el) return;

    const total = (data.bookings || []).length;
    const pending = (data.bookings || []).filter((b) => b.status === "Pending").length;
    const confirmed = (data.bookings || []).filter((b) => b.status === "Confirmed").length;
    const unread = (data.messages || []).filter((m) => !m.read).length;

    const cards = [
      { label: window.CoachI18n.t("adm.statTotal", lang), val: total },
      { label: window.CoachI18n.t("adm.statPending", lang), val: pending },
      { label: window.CoachI18n.t("adm.statConfirmed", lang), val: confirmed },
      { label: window.CoachI18n.t("adm.statMsgs", lang), val: unread }
    ];

    el.innerHTML = cards
      .map(
        (c) => `
      <div class="adm-stat-card">
        <strong dir="ltr">${c.val}</strong>
        <span>${escapeHtml(c.label)}</span>
      </div>`
      )
      .join("");
  }

  function renderBookings(data, lang) {
    const wrap = document.getElementById("adminBookingsList");
    if (!wrap) return;

    if (!data.bookings || !data.bookings.length) {
      wrap.innerHTML = `<div class="booking-item-card">${
        lang === "ar" ? "لا توجد طلبات حجز حالياً." : "No booking requests yet."
      }</div>`;
      return;
    }

    wrap.innerHTML = data.bookings
      .map((b) => {
        const prog = (data.programs || []).find((p) => p.id === b.programId);
        const progTitle = prog ? prog.title[lang] : b.programId;

        const cleanPhone = String(b.clientPhone || "").replace(/[^0-9]/g, "");
        const replyText =
          lang === "ar"
            ? `أهلاً ${b.clientName}، معاك كابتن طارق الزيني بخصوص حجزك (${b.id}) لبرنامج "${progTitle}" يوم ${b.date} الساعة ${b.time}.`
            : `Hi ${b.clientName}, this is Coach Tarek following up on your booking (${b.id}) for "${progTitle}" on ${b.date} at ${b.time}.`;
        const waHref = `https://wa.me/${cleanPhone || data.settings.whatsappNumber}?text=${encodeURIComponent(replyText)}`;

        return `
        <article class="booking-item-card">
          <div class="booking-top-row">
            <div>
              <strong style="font-size:1.05rem;">${escapeHtml(b.clientName)}</strong>
              <span dir="ltr" style="color:var(--ink-muted); font-size:0.84rem; margin-inline-start:8px;">(${escapeHtml(b.id)})</span>
            </div>
            <span class="status-badge status-${escapeHtml(b.status)}">${escapeHtml(b.status)}</span>
          </div>
          <div style="font-size:0.9rem; color:var(--lime); font-weight:700; margin-bottom:4px;">${escapeHtml(progTitle)}</div>
          <div style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:6px;">
            📅 <span dir="ltr">${escapeHtml(b.date)} • ${escapeHtml(b.time)}</span> &nbsp;|&nbsp; 📱 <span dir="ltr">${escapeHtml(b.clientPhone)}</span>
          </div>
          ${b.notes ? `<p style="font-size:0.86rem; background:rgba(15,23,42,0.5); padding:8px 12px; border-radius:8px;">${escapeHtml(b.notes)}</p>` : ""}

          <div class="booking-actions-row">
            <button type="button" class="btn btn-lime btn-sm" onclick="setBookingStatus('${escapeHtml(b.id)}', 'Confirmed')">
              ${escapeHtml(window.CoachI18n.t("adm.confirm", lang))}
            </button>
            <button type="button" class="btn btn-danger-outline btn-sm" onclick="setBookingStatus('${escapeHtml(b.id)}', 'Cancelled')">
              ${escapeHtml(window.CoachI18n.t("adm.cancel", lang))}
            </button>
            <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa-solid btn-sm">
              ${escapeHtml(window.CoachI18n.t("adm.waReply", lang))}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  window.setBookingStatus = function (id, status) {
    window.CoachStore.updateBookingStatus(id, status);
    renderDashboard();
    showToast(window.CoachI18n.getLang() === "ar" ? `تم تحديث الحالة إلى ${status}` : `Updated status to ${status}`);
  };

  function renderAvailability(data, lang) {
    const grid = document.getElementById("workingDaysGrid");
    const s = data.settings;
    if (!grid) return;

    const days = [
      { idx: 0, ar: "الأحد", en: "Sunday" },
      { idx: 1, ar: "الإثنين", en: "Monday" },
      { idx: 2, ar: "الثلاثاء", en: "Tuesday" },
      { idx: 3, ar: "الأربعاء", en: "Wednesday" },
      { idx: 4, ar: "الخميس", en: "Thursday" },
      { idx: 5, ar: "الجمعة", en: "Friday" },
      { idx: 6, ar: "السبت", en: "Saturday" }
    ];

    grid.innerHTML = days
      .map(
        (d) => `
      <label class="day-check-pill">
        <input type="checkbox" name="workDay" value="${d.idx}" ${(s.workingDays || []).includes(d.idx) ? "checked" : ""} />
        <span>${escapeHtml(d[lang])}</span>
      </label>`
      )
      .join("");

    document.getElementById("availStartTime").value = s.startTime || "10:00";
    document.getElementById("availEndTime").value = s.endTime || "21:00";
    document.getElementById("availWhatsapp").value = s.whatsappNumber || "201000005544";
  }

  function renderPortfolioManager(data, lang) {
    const list = document.getElementById("adminPortfolioList");
    if (!list) return;

    list.innerHTML = (data.portfolio || [])
      .map(
        (p) => `
      <div class="adm-pf-row">
        <div style="display:flex; align-items:center; gap:14px;">
          <img src="${escapeHtml(p.image)}" alt="" />
          <div>
            <strong>${escapeHtml(p.title[lang])}</strong>
            <div style="font-size:0.8rem; color:var(--lime);">${escapeHtml(p.category)}</div>
            <small style="color:var(--ink-muted);">${escapeHtml(p.result[lang])}</small>
          </div>
        </div>
        <button type="button" class="btn btn-danger-outline btn-sm" onclick="removePortfolioItem('${escapeHtml(p.id)}')">
          ${lang === "ar" ? "حذف" : "Delete"}
        </button>
      </div>`
      )
      .join("");
  }

  window.removePortfolioItem = function (id) {
    window.CoachStore.deletePortfolioItem(id);
    renderDashboard();
    showToast(window.CoachI18n.getLang() === "ar" ? "تم الحذف من المعرض" : "Deleted from portfolio");
  };

  function renderMessages(data, lang) {
    const list = document.getElementById("adminMessagesList");
    if (!list) return;

    if (!data.messages || !data.messages.length) {
      list.innerHTML = `<div class="msg-item-card">${
        lang === "ar" ? "لا توجد رسائل واردة." : "No contact messages."
      }</div>`;
      return;
    }

    list.innerHTML = data.messages
      .map(
        (m) => `
      <article class="msg-item-card" style="border-inline-start: 4px solid ${m.read ? "var(--border)" : "var(--orange)"};">
        <div class="booking-top-row">
          <strong>${escapeHtml(m.name)}</strong>
          <span dir="ltr" style="font-size:0.82rem; color:var(--lime);">${escapeHtml(m.phone)}</span>
        </div>
        <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:12px;">${escapeHtml(m.message)}</p>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" onclick="toggleMsgRead('${escapeHtml(m.id)}')">
            ${m.read ? (lang === "ar" ? "تحديد كغير مقروء" : "Mark Unread") : (lang === "ar" ? "تحديد كمقروء" : "Mark Read")}
          </button>
          <button type="button" class="btn btn-danger-outline btn-sm" onclick="removeMsg('${escapeHtml(m.id)}')">
            ${lang === "ar" ? "حذف" : "Delete"}
          </button>
        </div>
      </article>`
      )
      .join("");
  }

  window.toggleMsgRead = function (id) {
    window.CoachStore.toggleMessageRead(id);
    renderDashboard();
  };

  window.removeMsg = function (id) {
    window.CoachStore.deleteMessage(id);
    renderDashboard();
  };

  function renderDashboard() {
    const lang = window.CoachI18n.setLang(window.CoachI18n.getLang());
    const data = window.CoachStore.getData();

    const btn = document.getElementById("adminLangToggleBtn");
    if (btn) btn.textContent = lang === "ar" ? "EN" : "عربي";

    renderStats(data, lang);
    renderBookings(data, lang);
    renderAvailability(data, lang);
    renderPortfolioManager(data, lang);
    renderMessages(data, lang);
    refreshIcons();
  }

  function unlockAdmin() {
    sessionStorage.setItem(SESSION_AUTH_KEY, "1");
    document.getElementById("adminLoginGate").hidden = true;
    document.getElementById("adminShell").hidden = false;
    renderDashboard();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.CoachI18n.setLang(window.CoachI18n.getLang());
    refreshIcons();

    if (sessionStorage.getItem(SESSION_AUTH_KEY) === "1") {
      unlockAdmin();
    }

    document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("adminUser").value.trim();
      const p = document.getElementById("adminPin").value.trim();
      if (u === "admin" && p === "1234") {
        unlockAdmin();
      } else {
        document.getElementById("loginErrorMsg").hidden = false;
      }
    });

    document.getElementById("quickLoginBtn")?.addEventListener("click", unlockAdmin);

    document.getElementById("adminLangToggleBtn")?.addEventListener("click", () => {
      const next = window.CoachI18n.getLang() === "ar" ? "en" : "ar";
      window.CoachI18n.setLang(next);
      if (!document.getElementById("adminShell").hidden) {
        renderDashboard();
      }
      refreshIcons();
    });

    document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
      window.CoachStore.resetData();
      renderDashboard();
      showToast(
        window.CoachI18n.getLang() === "ar"
          ? "تمت استعادة البيانات الافتراضية بنجاح"
          : "Demo data reset to defaults"
      );
    });

    // Tab switcher
    document.querySelectorAll(".admin-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab") || "bookings";
        document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".admin-panel").forEach((p) => {
          p.hidden = p.id !== `panel-${activeTab}`;
        });
      });
    });

    // Availability Save
    document.getElementById("availabilityForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const checkedDays = Array.from(document.querySelectorAll('input[name="workDay"]:checked')).map((el) => Number(el.value));
      const startTime = document.getElementById("availStartTime").value;
      const endTime = document.getElementById("availEndTime").value;
      const whatsappNumber = document.getElementById("availWhatsapp").value.replace(/[^0-9]/g, "");

      window.CoachStore.updateSettings({
        workingDays: checkedDays,
        startTime,
        endTime,
        whatsappNumber: whatsappNumber || "201000005544"
      });
      renderDashboard();
      showToast(
        window.CoachI18n.getLang() === "ar"
          ? "✅ تم حفظ مواعيد العمل وتحديث جدول الحجوزات"
          : "✅ Working hours saved & synced with booking form"
      );
    });

    // Add Portfolio Case
    document.getElementById("addPortfolioForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const titleAr = document.getElementById("pfTitleAr").value.trim();
      const titleEn = document.getElementById("pfTitleEn").value.trim();
      const category = document.getElementById("pfCategory").value;
      const image = document.getElementById("pfImage").value.trim() || "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80";
      const descAr = document.getElementById("pfDescAr").value.trim();
      const descEn = document.getElementById("pfDescEn").value.trim();

      window.CoachStore.addPortfolioItem({
        category,
        image,
        title: { ar: titleAr, en: titleEn },
        result: { ar: descAr, en: descEn },
        feedback: { ar: "", en: "" }
      });

      e.target.reset();
      renderDashboard();
      showToast(window.CoachI18n.getLang() === "ar" ? "✅ تم إضافة العمل الجديد بنجاح" : "✅ New portfolio item added");
    });
  });
})();
