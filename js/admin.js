/**
 * Mohamed Emam Portfolio — Serverless Admin Dashboard Controller
 * Features:
 * 1. SHA-256 Hashed Login Gate reading/writing `data/auth.json` & `js/auth-config.js`.
 * 2. Full CRUD for Hero, Counters, Companies (with Logo upload), Timeline, Services, Skills, Projects, Education, and Contact.
 * 3. Instant Live Preview via localStorage sync across tabs.
 * 4. Direct Folder Saving via Browser File System Access API:
 *    - Saves uploaded company logos directly into `assets/companies/<filename>`
 *    - Writes updated data directly to `js/portfolio-data.js`
 *    - Writes updated hashed credentials directly to `data/auth.json` and `js/auth-config.js`
 */

let state = window.getPortfolioData();
let rootDirHandle = null;

/* ==========================================================================
   GITHUB REST API DIRECT CLOUD SYNC HELPERS
   ========================================================================== */
function getGithubConfig() {
  try {
    const raw = localStorage.getItem("me_portfolio_gh_config");
    if (raw) {
      const cfg = JSON.parse(raw);
      if (cfg && cfg.token && cfg.owner && cfg.repo) {
        return cfg;
      }
    }
  } catch (e) {}
  return null;
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function githubPutFile(path, base64Content, commitMessage) {
  const cfg = getGithubConfig();
  if (!cfg) throw new Error("GitHub token not configured");

  const apiUrl = `https://api.github.com/repos/${cfg.owner}/${cfg.repo}/contents/${path}`;
  const headers = {
    Authorization: `Bearer ${cfg.token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json"
  };

  // 1. Check if file already exists to get its current SHA
  let sha = null;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch || "main")}`, {
    headers,
    cache: "no-store"
  });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha;
  }

  // 2. PUT updated or new file to GitHub
  const body = {
    message: commitMessage || `Dashboard update: ${path}`,
    content: base64Content,
    branch: cfg.branch || "main"
  };
  if (sha) body.sha = sha;

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify(body)
  });

  if (!putRes.ok) {
    const errData = await putRes.json().catch(() => ({}));
    throw new Error(errData.message || `GitHub API Error (${putRes.status})`);
  }
  return await putRes.json();
}

async function pushAllToGithub() {
  const cfg = getGithubConfig();
  if (!cfg) return false;

  showToast("⏳ جاري رفع ونشر التعديلات مباشرة إلى GitHub...");
  const jsContent = buildPortfolioDataJsContent();
  await githubPutFile(
    "js/portfolio-data.js",
    utf8ToBase64(jsContent),
    "Dashboard Live Publish: update portfolio-data.js"
  );
  showToast("☁️ تم النشر مباشرة على GitHub! خلال دقيقة سيظهر التحديث لكل زوار الموقع.");
  return true;
}

/* ==========================================================================
   SHA-256 CRYPTO & AUTHENTICATION HELPERS
   ========================================================================== */
async function sha256Hex(text) {
  if (window.crypto && window.crypto.subtle) {
    const buf = new TextEncoder().encode(text);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", buf);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Pure JS SHA-256 fallback for environments where subtle crypto is restricted
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = text.length * 8;
  let hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  text += "\x80";
  while ((text.length % 64) - 56) text += "\x00";
  for (let i = 0; i < text.length; i++) {
    const j = text.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;
  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash;
    hash = hash.slice(0, 8);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15],
        w2 = w[i - 2];
      const a = hash[0],
        e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? 0 : "") + b.toString(16);
    }
  }
  return result;
}

async function loadAuthConfig() {
  // 1. Check localStorage override if changed in browser
  try {
    const localAuth = localStorage.getItem("me_portfolio_admin_auth");
    if (localAuth) {
      return JSON.parse(localAuth);
    }
  } catch (e) {}

  // 2. Try fetching data/auth.json if served over HTTP/HTTPS
  try {
    const res = await fetch("data/auth.json", { cache: "no-store" });
    if (res.ok) {
      return await res.json();
    }
  } catch (e) {}

  // 3. Fallback to js/auth-config.js (works on file:// offline protocol)
  return window.DEFAULT_ADMIN_AUTH || {
    algorithm: "SHA-256",
    salt: "ME_PORTFOLIO_SALT_2026",
    usernameHash: "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918",
    passwordHash: "815de5d09f96a3ea4c7bef7d59bcc1e9271456b70b9f767267b7225ee72bca17",
    updatedAt: "2026-11-30"
  };
}

async function saveAuthConfigToFolder(authObj) {
  localStorage.setItem("me_portfolio_admin_auth", JSON.stringify(authObj));
  window.DEFAULT_ADMIN_AUTH = authObj;
  updateAuthPreviewBox(authObj);

  const authJsonText = JSON.stringify(authObj, null, 2) + "\n";
  const authJsText = `/**\n * Hashed Admin Credentials Loader (SHA-256 + Salt)\n * Synchronized with data/auth.json\n */\nwindow.DEFAULT_ADMIN_AUTH = ${JSON.stringify(authObj, null, 2)};\n`;

  // 1. Push directly to GitHub if connected
  const ghCfg = getGithubConfig();
  if (ghCfg) {
    try {
      showToast("⏳ جاري تشفير ورفع بيانات الدخول الجديدة إلى GitHub...");
      await githubPutFile("data/auth.json", utf8ToBase64(authJsonText), "Dashboard: update hashed data/auth.json");
      await githubPutFile("js/auth-config.js", utf8ToBase64(authJsText), "Dashboard: sync js/auth-config.js");
      showToast("☁️ تم تحديث اليوزر والباسورد المشفر مباشرة على GitHub!");
      if (!rootDirHandle) return;
    } catch (err) {
      console.error("GitHub auth push error:", err);
      showToast("⚠️ تعذر رفع الباسورد لـ GitHub: " + err.message);
    }
  }

  if (!rootDirHandle) {
    showToast("🔐 تم تشفير وحفظ اليوزر والباسورد الجديد! (اربط GitHub أو الفولدر لتحديث الملفات تلقائياً)");
    return;
  }

  try {
    const dataDir = await rootDirHandle.getDirectoryHandle("data", { create: true });
    const authJsonHandle = await dataDir.getFileHandle("auth.json", { create: true });
    const w1 = await authJsonHandle.createWritable();
    await w1.write(authJsonText);
    await w1.close();

    const jsDir = await rootDirHandle.getDirectoryHandle("js", { create: true });
    const authJsHandle = await jsDir.getFileHandle("auth-config.js", { create: true });
    const w2 = await authJsHandle.createWritable();
    await w2.write(authJsText);
    await w2.close();

    showToast("🔐 تم تحديث ملف data/auth.json المتهيش مباشرة في الفولدر!");
  } catch (err) {
    console.error("Failed to write auth.json to folder:", err);
    showToast("⚠️ تم حفظ الباسورد المشفر في المتصفح، تعذر الكتابة في الفولدر.");
  }
}

function updateAuthPreviewBox(authObj) {
  const box = document.getElementById("authJsonPreview");
  if (box && authObj) {
    box.textContent = JSON.stringify(authObj, null, 2);
  }
}

/* ==========================================================================
   GENERAL HELPERS
   ========================================================================== */
function esc(val) {
  if (val === undefined || val === null) return "";
  return String(val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function updateBadges() {
  document.getElementById("badgeCompanies").textContent = (state.companies || []).length;
  document.getElementById("badgeTimeline").textContent = (state.timeline || []).length;
  document.getElementById("badgeServices").textContent = (state.services || []).length;
  const scBadge = document.getElementById("badgeShowcase");
  if (scBadge) scBadge.textContent = (state.showcaseProjects || []).length;
  document.getElementById("badgeSkills").textContent = (state.skills || []).length;
  document.getElementById("badgeProjects").textContent = (state.projects || []).length;
  document.getElementById("badgeEducation").textContent = (state.education || []).length;
}

function syncLivePreview() {
  state.meta = state.meta || {};
  state.meta.lastUpdated = new Date().toISOString().split("T")[0];
  state.meta.timestamp = Date.now();
  localStorage.setItem("me_portfolio_cms_data", JSON.stringify(state));
  updateBadges();
}

function buildPortfolioDataJsContent() {
  return `/**
 * Central Bilingual Portfolio Data Store
 * Auto-managed by Admin Dashboard (admin.html) & read by Landing Page (index.html).
 * Works 100% offline/local (file://) and online without any database server.
 */

window.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(state, null, 2)};

window.getPortfolioData = function () {
  const defaults = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
  try {
    const localOverride = localStorage.getItem("me_portfolio_cms_data");
    if (localOverride) {
      const parsed = JSON.parse(localOverride);
      const fileTs = (defaults.meta && defaults.meta.timestamp) || 0;
      const localTs = (parsed.meta && parsed.meta.timestamp) || 0;
      if (fileTs > localTs) {
        localStorage.removeItem("me_portfolio_cms_data");
        return defaults;
      }
      if (
        !parsed.showcaseProjects ||
        !parsed.showcaseProjects.length ||
        (parsed.showcaseProjects.some((p) => p.id === "sc-2" && (p.url || "").includes("#results")) &&
          parsed.showcaseProjects.some((p) => p.id === "sc-4" && p.url === "#contact"))
      ) {
        parsed.showcaseProjects = defaults.showcaseProjects;
        localStorage.setItem("me_portfolio_cms_data", JSON.stringify(parsed));
      } else {
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-redtrix")) {
          const redtrixProj = defaults.showcaseProjects.find((p) => p.id === "sc-redtrix");
          if (redtrixProj) parsed.showcaseProjects.push(redtrixProj);
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-sufra")) {
          const sufraProj = defaults.showcaseProjects.find((p) => p.id === "sc-sufra");
          if (sufraProj) parsed.showcaseProjects.push(sufraProj);
        }
        const creatorDefault = defaults.showcaseProjects.find((p) => p.id === "sc-creator");
        const creatorIdx = parsed.showcaseProjects.findIndex((p) => p.id === "sc-creator");
        if (creatorDefault) {
          if (creatorIdx === -1) {
            parsed.showcaseProjects.push(creatorDefault);
          } else if (!parsed.showcaseProjects[creatorIdx].category || !parsed.showcaseProjects[creatorIdx].desc) {
            parsed.showcaseProjects[creatorIdx] = creatorDefault;
          }
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-architect")) {
          const archProj = defaults.showcaseProjects.find((p) => p.id === "sc-architect");
          if (archProj) parsed.showcaseProjects.push(archProj);
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-supermarket")) {
          const marketProj = defaults.showcaseProjects.find((p) => p.id === "sc-supermarket");
          if (marketProj) parsed.showcaseProjects.push(marketProj);
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-lune-bags")) {
          const luneProj = defaults.showcaseProjects.find((p) => p.id === "sc-lune-bags");
          if (luneProj) parsed.showcaseProjects.push(luneProj);
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-veloura")) {
          const velouraProj = defaults.showcaseProjects.find((p) => p.id === "sc-veloura");
          if (velouraProj) parsed.showcaseProjects.push(velouraProj);
        }
        if (!parsed.showcaseProjects.some((p) => p.id === "sc-coach")) {
          const coachProj = defaults.showcaseProjects.find((p) => p.id === "sc-coach");
          if (coachProj) parsed.showcaseProjects.push(coachProj);
        }
        localStorage.setItem("me_portfolio_cms_data", JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (e) {
    console.warn("Could not read localStorage override, using file data.", e);
  }
  return defaults;
};
`;
}

async function saveToConnectedFolder() {
  syncLivePreview();

  // 1. If GitHub Cloud Sync is configured, push directly to GitHub repo!
  const ghCfg = getGithubConfig();
  if (ghCfg) {
    try {
      await pushAllToGithub();
      if (!rootDirHandle) return;
    } catch (err) {
      console.error("GitHub push error:", err);
      showToast("⚠️ تعذر النشر التلقائي على GitHub: " + err.message);
    }
  }

  if (!rootDirHandle) {
    showToast("✅ تم الحفظ في المتصفح! (اضغط '☁️ إعداد النشر التلقائي على GitHub' للنشر لايف لكل الزوار)");
    return;
  }

  try {
    const jsDir = await rootDirHandle.getDirectoryHandle("js", { create: true });
    const fileHandle = await jsDir.getFileHandle("portfolio-data.js", { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(buildPortfolioDataJsContent());
    await writable.close();

    const activeAuth = await loadAuthConfig();
    const dataDir = await rootDirHandle.getDirectoryHandle("data", { create: true });
    const authJsonHandle = await dataDir.getFileHandle("auth.json", { create: true });
    const wAuth = await authJsonHandle.createWritable();
    await wAuth.write(JSON.stringify(activeAuth, null, 2) + "\n");
    await wAuth.close();

    localStorage.setItem("me_portfolio_cms_data", JSON.stringify(state));
    showToast("💾 تم حفظ التعديلات مباشرة في ملفات الفولدر!");
  } catch (err) {
    console.error("Error writing to folder:", err);
    showToast("⚠️ تم الحفظ في المتصفح، تعذر الكتابة في الفولدر: " + err.message);
  }
}

async function handleCompanyLogoUpload(index, file) {
  if (!file) return;
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();

  // 1. If GitHub Cloud Sync is active, upload image binary directly to `assets/companies/<safeName>` on GitHub!
  const ghCfg = getGithubConfig();
  if (ghCfg) {
    try {
      showToast(`⏳ جاري رفع صورة ${safeName} مباشرة إلى فولدر assets/companies على GitHub...`);
      const arrayBuf = await file.arrayBuffer();
      const base64Img = arrayBufferToBase64(arrayBuf);
      const repoPath = `assets/companies/${safeName}`;
      await githubPutFile(repoPath, base64Img, `Dashboard: upload company logo ${safeName}`);

      state.companies[index].logo = repoPath;
      await pushAllToGithub();
      renderCompaniesEditor();
      showToast(`☁️ تم رفع اللوجو في ${repoPath} ونشره على GitHub بنجاح!`);
      return;
    } catch (err) {
      console.warn("GitHub image upload failed, falling back:", err);
      showToast("⚠️ تعذر رفع الصورة كملف على GitHub، سيتم حفظها مدمجة: " + err.message);
    }
  }

  // 2. If Local Folder is connected, write image file to `assets/companies/` on disk
  if (rootDirHandle) {
    try {
      const assetsDir = await rootDirHandle.getDirectoryHandle("assets", { create: true });
      const companiesDir = await assetsDir.getDirectoryHandle("companies", { create: true });
      const fileHandle = await companiesDir.getFileHandle(safeName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(file);
      await writable.close();

      state.companies[index].logo = `assets/companies/${safeName}`;
      await saveToConnectedFolder();
      renderCompaniesEditor();
      showToast(`🖼️ تم حفظ اللوجو في assets/companies/${safeName} وتحديث الشركة!`);
      return;
    } catch (err) {
      console.warn("Could not write image file to folder, falling back to DataURL:", err);
    }
  }

  // 3. Fallback: Base64 DataURL (and if GitHub is connected, push portfolio-data.js)
  const reader = new FileReader();
  reader.onload = async (e) => {
    state.companies[index].logo = e.target.result;
    syncLivePreview();
    renderCompaniesEditor();
    if (getGithubConfig()) {
      await pushAllToGithub();
    } else {
      showToast("🖼️ تم تحديث لوجو الشركة! (اربط GitHub Token لنشرها أونلاين تلقائياً)");
    }
  };
  reader.readAsDataURL(file);
}

/* ==========================================================================
   RENDERERS FOR EACH DASHBOARD SECTION
   ========================================================================== */

function renderHeroEditor() {
  const h = state.hero;
  const container = document.getElementById("heroFormContainer");
  container.innerHTML = `
    <div class="bilingual-grid">
      <div class="field">
        <label>شارة الحالة (Badge) <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="badge.ar" value="${esc(h.badge.ar)}" />
      </div>
      <div class="field">
        <label>Status Badge <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="badge.en" value="${esc(h.badge.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>الترحيب <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="greeting.ar" value="${esc(h.greeting.ar)}" />
      </div>
      <div class="field">
        <label>Greeting <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="greeting.en" value="${esc(h.greeting.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>الاسم بالكامل <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="name.ar" value="${esc(h.name.ar)}" />
      </div>
      <div class="field">
        <label>Full Name <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="name.en" value="${esc(h.name.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>المسمى الوظيفي الرئيسي <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="title.ar" value="${esc(h.title.ar)}" />
      </div>
      <div class="field">
        <label>Primary Job Title <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="title.en" value="${esc(h.title.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>المسمى الإضافي <span class="lang-chip">عربي</span></label>
        <input type="text" data-hero="subtitle2.ar" value="${esc(h.subtitle2.ar)}" />
      </div>
      <div class="field">
        <label>Secondary Title <span class="lang-chip">EN</span></label>
        <input type="text" data-hero="subtitle2.en" value="${esc(h.subtitle2.en)}" dir="ltr" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>النبذة التعريفية <span class="lang-chip">عربي</span></label>
        <textarea rows="3" data-hero="description.ar">${esc(h.description.ar)}</textarea>
      </div>
      <div class="field">
        <label>Bio Description <span class="lang-chip">EN</span></label>
        <textarea rows="3" data-hero="description.en" dir="ltr">${esc(h.description.en)}</textarea>
      </div>
    </div>
  `;

  container.querySelectorAll("[data-hero]").forEach((input) => {
    input.addEventListener("input", () => {
      const [field, lang] = input.getAttribute("data-hero").split(".");
      state.hero[field][lang] = input.value;
      syncLivePreview();
    });
  });
}

function renderCountersEditor() {
  const list = document.getElementById("countersEditorList");
  list.innerHTML = (state.counters || [])
    .map(
      (cnt, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">📊 بوكس عداد #${idx + 1} (${esc(cnt.number)})</h4>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeCounter(${idx})">🗑️ حذف</button>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>الرقم / القيمة البارزة (مثل: +10 أو A+)</label>
          <input type="text" value="${esc(cnt.number)}" oninput="updateCounter(${idx}, 'number', null, this.value)" dir="ltr" />
        </div>
        <div class="field">
          <label>لون الأيقونة</label>
          <select onchange="updateCounter(${idx}, 'color', null, this.value)">
            <option value="blue" ${cnt.color === "blue" ? "selected" : ""}>أزرق (Blue)</option>
            <option value="indigo" ${cnt.color === "indigo" ? "selected" : ""}>بنفسجي (Indigo)</option>
            <option value="emerald" ${cnt.color === "emerald" ? "selected" : ""}>أخضر (Emerald)</option>
            <option value="amber" ${cnt.color === "amber" ? "selected" : ""}>ذهبي (Amber)</option>
          </select>
        </div>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>العنوان <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(cnt.title.ar)}" oninput="updateCounter(${idx}, 'title', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Title <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(cnt.title.en)}" oninput="updateCounter(${idx}, 'title', 'en', this.value)" dir="ltr" />
        </div>
      </div>
      <div class="bilingual-grid">
        <div class="field">
          <label>الوصف الفرعي <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(cnt.sub.ar)}" oninput="updateCounter(${idx}, 'sub', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Subtitle <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(cnt.sub.en)}" oninput="updateCounter(${idx}, 'sub', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.updateCounter = function (idx, field, lang, val) {
  if (lang) {
    state.counters[idx][field][lang] = val;
  } else {
    state.counters[idx][field] = val;
  }
  syncLivePreview();
};

window.removeCounter = function (idx) {
  state.counters.splice(idx, 1);
  syncLivePreview();
  renderCountersEditor();
};

function renderCompaniesEditor() {
  const list = document.getElementById("companiesEditorList");
  list.innerHTML = (state.companies || [])
    .map(
      (comp, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">🏢 ${idx + 1}. ${esc(comp.name.ar || comp.name.en)}</h4>
        <div class="item-actions">
          ${idx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveCompany(${idx}, -1)" title="تحريك لأعلى">⬆️</button>` : ""}
          ${idx < state.companies.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveCompany(${idx}, 1)" title="تحريك لأسفل">⬇️</button>` : ""}
          <button type="button" class="btn btn-danger btn-sm" onclick="removeCompany(${idx})">🗑️ حذف الشركة</button>
        </div>
      </div>

      <div class="logo-upload-row">
        <img src="${esc(comp.logo)}" alt="Logo" class="logo-preview" onerror="this.src='assets/companies/fridal.svg'" />
        <div class="logo-upload-actions">
          <label style="font-size:0.84rem; font-weight:700;">لوجو الشركة (صورة PNG / SVG / JPG أو مسار الملف في <code>assets/companies/</code>)</label>
          <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
            <input type="file" accept="image/*" style="max-width:260px; font-size:0.82rem;" onchange="onCompanyFileChange(${idx}, this)" />
            <input type="text" value="${esc(comp.logo.startsWith('data:') ? '(صورة مرفوعة في المتصفح)' : comp.logo)}" 
                   placeholder="assets/companies/logo.png" 
                   style="flex:1; min-width:200px; padding:8px 12px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary);"
                   oninput="if(!this.value.startsWith('(')) { updateCompany(${idx}, 'logo', null, this.value); }" dir="ltr" />
          </div>
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>اسم الشركة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.name.ar)}" oninput="updateCompany(${idx}, 'name', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Company Name <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.name.en)}" oninput="updateCompany(${idx}, 'name', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>المسمى الوظيفي <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.role.ar)}" oninput="updateCompany(${idx}, 'role', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Job Role <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.role.en)}" oninput="updateCompany(${idx}, 'role', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>عدد السنين / المدة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(comp.years.ar)}" oninput="updateCompany(${idx}, 'years', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Duration / Years <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(comp.years.en)}" oninput="updateCompany(${idx}, 'years', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="three-col-grid">
        <div class="field">
          <label>نوع الشارة العلوية (Badge Style)</label>
          <select onchange="updateCompany(${idx}, 'badgeType', null, this.value)">
            <option value="none" ${comp.badgeType === "none" ? "selected" : ""}>بدون شارة</option>
            <option value="active" ${comp.badgeType === "active" ? "selected" : ""}>أخضر (حالياً / Current)</option>
            <option value="lead" ${comp.badgeType === "lead" ? "selected" : ""}>بنفسجي (استشاري / Consultant)</option>
            <option value="multi" ${comp.badgeType === "multi" ? "selected" : ""}>ذهبي (فترتا عمل / 2 Tenures)</option>
          </select>
        </div>
        <div class="field">
          <label>نص الشارة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc((comp.badgeText && comp.badgeText.ar) || "")}" placeholder="حالياً / استشاري" oninput="updateCompany(${idx}, 'badgeText', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Badge Text <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc((comp.badgeText && comp.badgeText.en) || "")}" placeholder="Current / Consultant" oninput="updateCompany(${idx}, 'badgeText', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.onCompanyFileChange = function (idx, inputEl) {
  if (inputEl.files && inputEl.files[0]) {
    handleCompanyLogoUpload(idx, inputEl.files[0]);
  }
};

window.updateCompany = function (idx, field, lang, val) {
  if (lang) {
    state.companies[idx][field] = state.companies[idx][field] || {};
    state.companies[idx][field][lang] = val;
  } else {
    state.companies[idx][field] = val;
  }
  syncLivePreview();
};

window.moveCompany = function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.companies.length) return;
  const temp = state.companies[idx];
  state.companies[idx] = state.companies[target];
  state.companies[target] = temp;
  syncLivePreview();
  renderCompaniesEditor();
};

window.removeCompany = function (idx) {
  if (!confirm("هل أنت متأكد من حذف هذه الشركة؟")) return;
  state.companies.splice(idx, 1);
  syncLivePreview();
  renderCompaniesEditor();
};

function renderTimelineEditor() {
  const list = document.getElementById("timelineEditorList");
  list.innerHTML = (state.timeline || [])
    .map((item, idx) => {
      const bulletsAr = (item.bullets || []).map((b) => b.ar).join("\n");
      const bulletsEn = (item.bullets || []).map((b) => b.en).join("\n");
      const tagsStr = (item.tags || []).join(", ");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">⏳ ${idx + 1}. ${esc(item.role.ar)} — ${esc(item.company.ar)}</h4>
          <div class="item-actions">
            ${idx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, -1)">⬆️</button>` : ""}
            ${idx < state.timeline.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveTimeline(${idx}, 1)">⬇️</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm" onclick="removeTimeline(${idx})">🗑️ حذف</button>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>المسمى الوظيفي <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.role.ar)}" oninput="updateTimeline(${idx}, 'role', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Role Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.role.en)}" oninput="updateTimeline(${idx}, 'role', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>اسم الشركة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.company.ar)}" oninput="updateTimeline(${idx}, 'company', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Company Name <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.company.en)}" oninput="updateTimeline(${idx}, 'company', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التاريخ / الفترة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.date.ar)}" oninput="updateTimeline(${idx}, 'date', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Date Range <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.date.en)}" oninput="updateTimeline(${idx}, 'date', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نوع الدوام / الشارة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(item.badge.ar)}" oninput="updateTimeline(${idx}, 'badge', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Badge Label <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(item.badge.en)}" oninput="updateTimeline(${idx}, 'badge', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>المهام والإنجازات (كل مهمة في سطر) <span class="lang-chip">عربي</span></label>
            <textarea rows="4" oninput="updateTimelineBullets(${idx}, 'ar', this.value)">${esc(bulletsAr)}</textarea>
          </div>
          <div class="field">
            <label>Achievements (One per line) <span class="lang-chip">EN</span></label>
            <textarea rows="4" dir="ltr" oninput="updateTimelineBullets(${idx}, 'en', this.value)">${esc(bulletsEn)}</textarea>
          </div>
        </div>

        <div class="field">
          <label>التقنيات المستخدمة (افصل بينها بفاصلة <code>,</code>)</label>
          <input type="text" value="${esc(tagsStr)}" dir="ltr" oninput="updateTimelineTags(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateTimeline = function (idx, field, lang, val) {
  state.timeline[idx][field][lang] = val;
  syncLivePreview();
};

window.updateTimelineBullets = function (idx, lang, text) {
  const lines = text.split("\n");
  const current = state.timeline[idx].bullets || [];
  const maxLen = Math.max(lines.length, current.length);
  const next = [];
  for (let i = 0; i < maxLen; i++) {
    const arVal = lang === "ar" ? (lines[i] ?? "") : (current[i]?.ar ?? "");
    const enVal = lang === "en" ? (lines[i] ?? "") : (current[i]?.en ?? "");
    if (arVal.trim() || enVal.trim()) {
      next.push({ ar: arVal, en: enVal });
    }
  }
  state.timeline[idx].bullets = next;
  syncLivePreview();
};

window.updateTimelineTags = function (idx, val) {
  state.timeline[idx].tags = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.moveTimeline = function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.timeline.length) return;
  const temp = state.timeline[idx];
  state.timeline[idx] = state.timeline[target];
  state.timeline[target] = temp;
  syncLivePreview();
  renderTimelineEditor();
};

window.removeTimeline = function (idx) {
  if (!confirm("حذف هذه الخبرة من المخطط الزمني؟")) return;
  state.timeline.splice(idx, 1);
  syncLivePreview();
  renderTimelineEditor();
};

function renderServicesEditor() {
  const list = document.getElementById("servicesEditorList");
  list.innerHTML = (state.services || [])
    .map((srv, idx) => {
      const hAr = (srv.highlights || []).map((h) => h.ar).join("\n");
      const hEn = (srv.highlights || []).map((h) => h.en).join("\n");
      const impactAr = (srv.impact && srv.impact.ar) || "";
      const impactEn = (srv.impact && srv.impact.en) || "";
      const ctaAr = (srv.cta && srv.cta.ar) || "";
      const ctaEn = (srv.cta && srv.cta.en) || "";
      const techStr = (srv.tech || []).join(", ");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">✨ خدمة #${idx + 1}: ${esc(srv.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeService(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التصنيف الصغير (Pill) <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(srv.pill.ar)}" oninput="updateService(${idx}, 'pill', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category Pill <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(srv.pill.en)}" oninput="updateService(${idx}, 'pill', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان الخدمة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(srv.title.ar)}" oninput="updateService(${idx}, 'title', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Service Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(srv.title.en)}" oninput="updateService(${idx}, 'title', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>وصف الخدمة <span class="lang-chip">عربي</span></label>
            <textarea rows="3" oninput="updateService(${idx}, 'desc', 'ar', this.value)">${esc(srv.desc.ar)}</textarea>
          </div>
          <div class="field">
            <label>Service Description <span class="lang-chip">EN</span></label>
            <textarea rows="3" dir="ltr" oninput="updateService(${idx}, 'desc', 'en', this.value)">${esc(srv.desc.en)}</textarea>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نقاط القوة ✓ (كل نقطة في سطر) <span class="lang-chip">عربي</span></label>
            <textarea rows="2" oninput="updateServiceHighlights(${idx}, 'ar', this.value)">${esc(hAr)}</textarea>
          </div>
          <div class="field">
            <label>Highlights ✓ (One per line) <span class="lang-chip">EN</span></label>
            <textarea rows="2" dir="ltr" oninput="updateServiceHighlights(${idx}, 'en', this.value)">${esc(hEn)}</textarea>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>🎯 النتيجة لشركتك (Business Impact) <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(impactAr)}" oninput="updateService(${idx}, 'impact', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>🎯 Business Result <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(impactEn)}" oninput="updateService(${idx}, 'impact', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نص زرار الطلب (CTA Button) <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(ctaAr)}" oninput="updateService(${idx}, 'cta', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>CTA Button Text <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(ctaEn)}" oninput="updateService(${idx}, 'cta', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="field">
          <label>التقنيات المعروضة أسفل الكارت (افصل بينها بفاصلة <code>,</code>)</label>
          <input type="text" value="${esc(techStr)}" dir="ltr" oninput="updateServiceTech(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateService = function (idx, field, lang, val) {
  state.services[idx][field] = state.services[idx][field] || {};
  state.services[idx][field][lang] = val;
  syncLivePreview();
};

window.updateServiceTech = function (idx, val) {
  state.services[idx].tech = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.updateServiceHighlights = function (idx, lang, text) {
  const lines = text.split("\n");
  const current = state.services[idx].highlights || [];
  const maxLen = Math.max(lines.length, current.length);
  const next = [];
  for (let i = 0; i < maxLen; i++) {
    const arVal = lang === "ar" ? (lines[i] ?? "") : (current[i]?.ar ?? "");
    const enVal = lang === "en" ? (lines[i] ?? "") : (current[i]?.en ?? "");
    if (arVal.trim() || enVal.trim()) {
      next.push({ ar: arVal, en: enVal });
    }
  }
  state.services[idx].highlights = next;
  syncLivePreview();
};

window.removeService = function (idx) {
  state.services.splice(idx, 1);
  syncLivePreview();
  renderServicesEditor();
};

// 4.5 SHOWCASE PROJECTS CAROUSEL
function renderShowcaseEditor() {
  const list = document.getElementById("showcaseEditorList");
  if (!list) return;
  state.showcaseProjects = state.showcaseProjects || [];
  list.innerHTML = state.showcaseProjects
    .map((item, idx) => {
      const techStr = (item.tech || []).join(", ");
      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">🖼️ ${idx + 1}. ${esc((item.title && item.title.ar) || "")}</h4>
          <div class="item-actions">
            ${idx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveShowcase(${idx}, -1)">⬆️</button>` : ""}
            ${idx < state.showcaseProjects.length - 1 ? `<button type="button" class="btn btn-secondary btn-sm" onclick="moveShowcase(${idx}, 1)">⬇️</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm" onclick="removeShowcase(${idx})">🗑️ حذف</button>
          </div>
        </div>

        <div class="logo-upload-row">
          <img src="${esc(item.image)}" alt="Project Preview" class="logo-preview" style="width:96px; height:64px; object-fit:cover;" onerror="this.src='assets/og-preview.svg'" />
          <div class="logo-upload-actions">
            <label style="font-size:0.84rem; font-weight:700;">صورة الغلاف (ارفع صورة أو اكتب مسارها مثل <code>Projects/medical-lab/assets/images/slide-1.jpg</code>)</label>
            <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
              <input type="file" accept="image/*" style="max-width:240px; font-size:0.82rem;" onchange="onShowcaseFileChange(${idx}, this)" />
              <input type="text" value="${esc(item.image.startsWith("data:") ? "(صورة مرفوعة)" : item.image)}"
                     style="flex:1; min-width:200px; padding:8px 12px; border-radius:8px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary);"
                     oninput="if(!this.value.startsWith('(')) { updateShowcase(${idx}, 'image', null, this.value); }" dir="ltr" />
            </div>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>رابط المشروع المباشر (URL أو مسار داخل <code>Projects/</code>)</label>
            <input type="text" value="${esc(item.url)}" dir="ltr" placeholder="Projects/medical-lab/index.html" oninput="updateShowcase(${idx}, 'url', null, this.value)" />
          </div>
          <div class="field">
            <label>التقنيات المستخدمة (افصل بفاصلة <code>,</code>)</label>
            <input type="text" value="${esc(techStr)}" dir="ltr" oninput="updateShowcaseTech(${idx}, this.value)" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>الشارة العلوية (Badge) <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc((item.badge && item.badge.ar) || "")}" oninput="updateShowcase(${idx}, 'badge', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Top Badge <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc((item.badge && item.badge.en) || "")}" dir="ltr" oninput="updateShowcase(${idx}, 'badge', 'en', this.value)" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التصنيف <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc((item.category && item.category.ar) || "")}" oninput="updateShowcase(${idx}, 'category', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc((item.category && item.category.en) || "")}" dir="ltr" oninput="updateShowcase(${idx}, 'category', 'en', this.value)" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان المشروع <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc((item.title && item.title.ar) || "")}" oninput="updateShowcase(${idx}, 'title', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Project Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc((item.title && item.title.en) || "")}" dir="ltr" oninput="updateShowcase(${idx}, 'title', 'en', this.value)" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>الوصف <span class="lang-chip">عربي</span></label>
            <textarea rows="2" oninput="updateShowcase(${idx}, 'desc', 'ar', this.value)">${esc((item.desc && item.desc.ar) || "")}</textarea>
          </div>
          <div class="field">
            <label>Description <span class="lang-chip">EN</span></label>
            <textarea rows="2" dir="ltr" oninput="updateShowcase(${idx}, 'desc', 'en', this.value)">${esc((item.desc && item.desc.en) || "")}</textarea>
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>نص زر المعاينة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc((item.cta && item.cta.ar) || "")}" oninput="updateShowcase(${idx}, 'cta', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Button Text <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc((item.cta && item.cta.en) || "")}" dir="ltr" oninput="updateShowcase(${idx}, 'cta', 'en', this.value)" />
          </div>
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateShowcase = function (idx, field, lang, val) {
  if (lang) {
    state.showcaseProjects[idx][field] = state.showcaseProjects[idx][field] || {};
    state.showcaseProjects[idx][field][lang] = val;
  } else {
    state.showcaseProjects[idx][field] = val;
  }
  syncLivePreview();
};

window.updateShowcaseTech = function (idx, val) {
  state.showcaseProjects[idx].tech = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.moveShowcase = function (idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= state.showcaseProjects.length) return;
  const temp = state.showcaseProjects[idx];
  state.showcaseProjects[idx] = state.showcaseProjects[target];
  state.showcaseProjects[target] = temp;
  syncLivePreview();
  renderShowcaseEditor();
};

window.removeShowcase = function (idx) {
  if (!confirm("هل تريد حذف هذا المشروع من الكاروسول؟")) return;
  state.showcaseProjects.splice(idx, 1);
  syncLivePreview();
  renderShowcaseEditor();
};

window.onShowcaseFileChange = async function (idx, inputEl) {
  const file = inputEl.files && inputEl.files[0];
  if (!file) return;
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").toLowerCase();
  const ghCfg = getGithubConfig();

  if (ghCfg) {
    try {
      showToast(`⏳ جاري رفع صورة المشروع ${safeName} إلى GitHub...`);
      const arr = await file.arrayBuffer();
      const repoPath = `assets/projects/${safeName}`;
      await githubPutFile(repoPath, arrayBufferToBase64(arr), `Dashboard: upload project cover ${safeName}`);
      state.showcaseProjects[idx].image = repoPath;
      await pushAllToGithub();
      renderShowcaseEditor();
      return;
    } catch (err) {
      console.warn("GitHub showcase image upload failed:", err);
    }
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    state.showcaseProjects[idx].image = e.target.result;
    syncLivePreview();
    renderShowcaseEditor();
    showToast("🖼️ تم تحديث صورة المشروع!");
  };
  reader.readAsDataURL(file);
};

function renderSkillsEditor() {
  const list = document.getElementById("skillsEditorList");
  list.innerHTML = (state.skills || [])
    .map((cat, idx) => {
      const itemsStr = (cat.items || [])
        .map((it) => (it.highlight ? `*${it.name}` : it.name))
        .join(", ");

      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">🛠️ قسم مهارات #${idx + 1}: ${esc(cat.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeSkillCat(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان القسم <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(cat.title.ar)}" oninput="updateSkillCatTitle(${idx}, 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(cat.title.en)}" oninput="updateSkillCatTitle(${idx}, 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="field">
          <label>المهارات (افصل بفاصلة <code>,</code> وضع نجمة <code>*</code> قبل المهارة المميزة، مثال: <code>*C#, *ASP.NET Core, VB.NET</code>)</label>
          <input type="text" value="${esc(itemsStr)}" dir="ltr" oninput="updateSkillCatItems(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateSkillCatTitle = function (idx, lang, val) {
  state.skills[idx].title[lang] = val;
  syncLivePreview();
};

window.updateSkillCatItems = function (idx, val) {
  state.skills[idx].items = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((raw) => {
      if (raw.startsWith("*")) {
        return { name: raw.slice(1).trim(), highlight: true };
      }
      return { name: raw, highlight: false };
    });
  syncLivePreview();
};

window.removeSkillCat = function (idx) {
  state.skills.splice(idx, 1);
  syncLivePreview();
  renderSkillsEditor();
};

function renderProjectsEditor() {
  const list = document.getElementById("projectsEditorList");
  list.innerHTML = (state.projects || [])
    .map((p, idx) => {
      const stackStr = (p.stack || []).join(", ");
      return `
      <div class="admin-card">
        <div class="admin-card-header">
          <h4 class="admin-card-title">🚀 مشروع #${idx + 1}: ${esc(p.title.ar)}</h4>
          <button type="button" class="btn btn-danger btn-sm" onclick="removeProject(${idx})">🗑️ حذف</button>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>التصنيف / الشركة <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(p.category.ar)}" oninput="updateProject(${idx}, 'category', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Category / Client <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(p.category.en)}" oninput="updateProject(${idx}, 'category', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>عنوان المشروع / الحل <span class="lang-chip">عربي</span></label>
            <input type="text" value="${esc(p.title.ar)}" oninput="updateProject(${idx}, 'title', 'ar', this.value)" />
          </div>
          <div class="field">
            <label>Project Title <span class="lang-chip">EN</span></label>
            <input type="text" value="${esc(p.title.en)}" oninput="updateProject(${idx}, 'title', 'en', this.value)" dir="ltr" />
          </div>
        </div>

        <div class="bilingual-grid">
          <div class="field">
            <label>الوصف والتفاصيل <span class="lang-chip">عربي</span></label>
            <textarea rows="3" oninput="updateProject(${idx}, 'desc', 'ar', this.value)">${esc(p.desc.ar)}</textarea>
          </div>
          <div class="field">
            <label>Project Description <span class="lang-chip">EN</span></label>
            <textarea rows="3" dir="ltr" oninput="updateProject(${idx}, 'desc', 'en', this.value)">${esc(p.desc.en)}</textarea>
          </div>
        </div>

        <div class="field">
          <label>التقنيات المستخدمة (افصل بفاصلة <code>,</code>)</label>
          <input type="text" value="${esc(stackStr)}" dir="ltr" oninput="updateProjectStack(${idx}, this.value)" />
        </div>
      </div>
    `;
    })
    .join("");
}

window.updateProject = function (idx, field, lang, val) {
  state.projects[idx][field][lang] = val;
  syncLivePreview();
};

window.updateProjectStack = function (idx, val) {
  state.projects[idx].stack = val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  syncLivePreview();
};

window.removeProject = function (idx) {
  state.projects.splice(idx, 1);
  syncLivePreview();
  renderProjectsEditor();
};

function renderEducationEditor() {
  const list = document.getElementById("educationEditorList");
  list.innerHTML = (state.education || [])
    .map(
      (ed, idx) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <h4 class="admin-card-title">🎓 ${idx + 1}. ${esc(ed.title.ar)}</h4>
        <button type="button" class="btn btn-danger btn-sm" onclick="removeEducation(${idx})">🗑️ حذف</button>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>السنة / التاريخ <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.year.ar)}" oninput="updateEducation(${idx}, 'year', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Year / Date <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.year.en)}" oninput="updateEducation(${idx}, 'year', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>اسم المؤهل أو الشهادة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.title.ar)}" oninput="updateEducation(${idx}, 'title', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Degree / Certificate Title <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.title.en)}" oninput="updateEducation(${idx}, 'title', 'en', this.value)" dir="ltr" />
        </div>
      </div>

      <div class="bilingual-grid">
        <div class="field">
          <label>الجهة / الجامعة <span class="lang-chip">عربي</span></label>
          <input type="text" value="${esc(ed.inst.ar)}" oninput="updateEducation(${idx}, 'inst', 'ar', this.value)" />
        </div>
        <div class="field">
          <label>Institution <span class="lang-chip">EN</span></label>
          <input type="text" value="${esc(ed.inst.en)}" oninput="updateEducation(${idx}, 'inst', 'en', this.value)" dir="ltr" />
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

window.updateEducation = function (idx, field, lang, val) {
  state.education[idx][field][lang] = val;
  syncLivePreview();
};

window.removeEducation = function (idx) {
  state.education.splice(idx, 1);
  syncLivePreview();
  renderEducationEditor();
};

function renderContactEditor() {
  const c = state.contact;
  const container = document.getElementById("contactFormContainer");
  container.innerHTML = `
    <div class="bilingual-grid">
      <div class="field">
        <label>البريد الإلكتروني (Email Address)</label>
        <input type="email" value="${esc(c.email)}" dir="ltr" oninput="updateContact('email', this.value)" />
      </div>
      <div class="field">
        <label>رقم الهاتف المعروض (Phone Display)</label>
        <input type="text" value="${esc(c.phoneDisplay)}" dir="ltr" oninput="updateContact('phoneDisplay', this.value)" />
      </div>
    </div>

    <div class="bilingual-grid">
      <div class="field">
        <label>رقم الواتساب بالرمز الدولي بدون + (مثال: 201110306860)</label>
        <input type="text" value="${esc(c.whatsappNumber)}" dir="ltr" oninput="updateContact('whatsappNumber', this.value)" />
      </div>
      <div class="field">
        <label>رابط حساب LinkedIn الكامل</label>
        <input type="url" value="${esc(c.linkedinUrl)}" dir="ltr" oninput="updateContact('linkedinUrl', this.value)" />
      </div>
    </div>
  `;
}

window.updateContact = function (field, val) {
  state.contact[field] = val;
  syncLivePreview();
};

/* ==========================================================================
   0. ANALYTICS & INTERACTIVE CHARTS RENDERER
   ========================================================================== */
async function renderAnalyticsDashboard() {
  try {
    if (!window.PortfolioAnalytics) return;

    const store = window.PortfolioAnalytics.getStore();

    const badgeVisits = document.getElementById("badgeVisits");
    if (badgeVisits) badgeVisits.textContent = Number(store.totalVisits || 0).toLocaleString();

    // 1. Render 4 KPI Summary Cards
    const kpiGrid = document.getElementById("analyticsKpiGrid");
    if (kpiGrid) {
      const engagementRate = store.totalVisits
        ? Math.min(98, Math.round(((store.timelineOpens + store.contactClicks + store.cvPrints) / store.totalVisits) * 100))
        : 68;

      kpiGrid.innerHTML = `
        <div class="kpi-card kpi-blue">
          <div class="kpi-top">
            <span class="kpi-label">إجمالي زيارات الموقع</span>
            <span class="kpi-icon">👁️</span>
          </div>
          <div class="kpi-value">${Number(store.totalVisits || 0).toLocaleString()}</div>
          <div class="kpi-trend">زيارات فعلية منذ التصفير</div>
        </div>

        <div class="kpi-card kpi-emerald">
          <div class="kpi-top">
            <span class="kpi-label">الزوار الفريدين (Unique)</span>
            <span class="kpi-icon">👥</span>
          </div>
          <div class="kpi-value">${Number(store.uniqueVisitors || 0).toLocaleString()}</div>
          <div class="kpi-trend">أجهزة ومتصفحات حقيقية</div>
        </div>

        <div class="kpi-card kpi-indigo">
          <div class="kpi-top">
            <span class="kpi-label">مشاهدات المخطط والـ CV</span>
            <span class="kpi-icon">📄</span>
          </div>
          <div class="kpi-value">${Number((store.timelineOpens || 0) + (store.cvPrints || 0)).toLocaleString()}</div>
          <div class="kpi-trend">${store.timelineOpens || 0} مخطط زمني • ${store.cvPrints || 0} طباعة CV</div>
        </div>

        <div class="kpi-card kpi-amber">
          <div class="kpi-top">
            <span class="kpi-label">نقرات التواصل وطلب الخدمات</span>
            <span class="kpi-icon">🚀</span>
          </div>
          <div class="kpi-value">${Number(store.contactClicks || 0).toLocaleString()}</div>
          <div class="kpi-trend">معدل التفاعل: ${store.totalVisits ? engagementRate : 0}% من الزوار</div>
        </div>
      `;
    }

    // 2. Render SVG Line / Area Chart for Last 7 Days
    const dailyChartEl = document.getElementById("dailyVisitsChart");
    if (dailyChartEl) {
      const entries = Object.entries(store.dailyVisits || {}).slice(-7);
      const maxVal = Math.max(...entries.map(([, v]) => v), 10);
      const width = 560;
      const height = 190;
      const padX = 36;
      const padY = 26;
      const usableW = width - padX * 2;
      const usableH = height - padY * 2;

      const points = entries.map(([day, val], i) => {
        const x = padX + (entries.length > 1 ? (i / (entries.length - 1)) * usableW : usableW / 2);
        const y = padY + usableH - (val / maxVal) * usableH;
        return { x, y, day: day.slice(5), val };
      });

      const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
      const areaPoints = `${points[0].x},${padY + usableH} ${polylinePoints} ${points[points.length - 1].x},${padY + usableH}`;

      dailyChartEl.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" dir="ltr">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.38" />
              <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="var(--border-color)" stroke-dasharray="4 4" />
          <line x1="${padX}" y1="${padY + usableH / 2}" x2="${width - padX}" y2="${padY + usableH / 2}" stroke="var(--border-color)" stroke-dasharray="4 4" />
          <line x1="${padX}" y1="${padY + usableH}" x2="${width - padX}" y2="${padY + usableH}" stroke="var(--border-color)" />

          <polygon points="${areaPoints}" fill="url(#areaGrad)" />
          <polyline fill="none" stroke="var(--accent-primary)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" points="${polylinePoints}" />

          ${points
            .map(
              (p) => `
            <g>
              <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--bg-surface)" stroke="var(--accent-primary)" stroke-width="3" />
              <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">${p.val}</text>
              <text x="${p.x}" y="${height - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-weight="600">${p.day}</text>
            </g>
          `
            )
            .join("")}
        </svg>
      `;
    }

    // 3. Render Popular Services Horizontal Bar Chart
    const srvChartEl = document.getElementById("servicesPopularityChart");
    if (srvChartEl && store.sectionInteractions) {
      const items = Object.values(store.sectionInteractions).sort((a, b) => b.count - a.count);
      const maxCount = Math.max(...items.map((i) => i.count), 1);

      srvChartEl.innerHTML = items
        .map((item) => {
          const pct = Math.round((item.count / maxCount) * 100);
          return `
          <div>
            <div class="bar-item-top">
              <span>${esc(item.labelAr)}</span>
              <span style="color:var(--accent-primary);">${item.count} تفاعل</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${pct}%;"></div>
            </div>
          </div>
        `;
        })
        .join("");
    }

    // 4. Render Devices Donut Chart
    const donutEl = document.getElementById("devicesDonutChart");
    if (donutEl && store.devices) {
      const dDesktop = store.devices.desktop || 0;
      const dMobile = store.devices.mobile || 0;
      const dTablet = store.devices.tablet || 0;
      const totalDev = Math.max(dDesktop + dMobile + dTablet, 1);

      const pDesktop = Math.round((dDesktop / totalDev) * 100);
      const pMobile = Math.round((dMobile / totalDev) * 100);
      const pTablet = Math.max(0, 100 - pDesktop - pMobile);

      const C = 339.29;
      const lenDesktop = (pDesktop / 100) * C;
      const lenMobile = (pMobile / 100) * C;
      const lenTablet = (pTablet / 100) * C;

      donutEl.innerHTML = `
        <div class="donut-svg-wrap">
          <svg viewBox="0 0 140 140" style="transform: rotate(-90deg);">
            <circle cx="70" cy="70" r="54" fill="none" stroke="var(--bg-secondary)" stroke-width="16" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#1d4ed8" stroke-width="16"
                    stroke-dasharray="${lenDesktop} ${C}" stroke-dashoffset="0" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#10b981" stroke-width="16"
                    stroke-dasharray="${lenMobile} ${C}" stroke-dashoffset="-${lenDesktop}" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#f59e0b" stroke-width="16"
                    stroke-dasharray="${lenTablet} ${C}" stroke-dashoffset="-${lenDesktop + lenMobile}" />
          </svg>
          <div class="donut-center-label">
            <strong>${totalDev}</strong>
            <span>جهاز</span>
          </div>
        </div>

        <div class="donut-legend">
          <div class="legend-row">
            <span><span class="legend-dot" style="background:#1d4ed8;"></span>كمبيوتر (Desktop)</span>
            <strong>${pDesktop}% (${dDesktop})</strong>
          </div>
          <div class="legend-row">
            <span><span class="legend-dot" style="background:#10b981;"></span>موبايل (Mobile)</span>
            <strong>${pMobile}% (${dMobile})</strong>
          </div>
          <div class="legend-row">
            <span><span class="legend-dot" style="background:#f59e0b;"></span>تابلت (Tablet)</span>
            <strong>${pTablet}% (${dTablet})</strong>
          </div>
        </div>
      `;
    }

    // 5. Render Languages & Contact Channels Breakdown
    const channelsEl = document.getElementById("channelsAndLangChart");
    if (channelsEl) {
      const arCount = (store.languages && store.languages.ar) || 0;
      const enCount = (store.languages && store.languages.en) || 0;
      const langTotal = Math.max(arCount + enCount, 1);
      const arPct = Math.round((arCount / langTotal) * 100);
      const enPct = 100 - arPct;

      channelsEl.innerHTML = `
        <div class="bar-list">
          <div>
            <div class="bar-item-top">
              <span>🇸🇦 اللغة العربية (${arCount} زيارة)</span>
              <span>🇬🇧 الإنجليزية (${enCount} زيارة)</span>
            </div>
            <div class="bar-track" style="display:flex; height:12px;">
              <div style="width:${arPct}%; background:var(--accent-primary); height:100%;" title="العربية ${arPct}%"></div>
              <div style="width:${enPct}%; background:var(--indigo); height:100%;" title="English ${enPct}%"></div>
            </div>
          </div>

          <div style="padding-top:8px; border-top:1px dashed var(--border-color); display:grid; grid-template-columns:repeat(3,1fr); gap:10px; text-align:center;">
            <div style="background:var(--bg-secondary); padding:10px; border-radius:10px;">
              <strong style="display:block; font-size:1.2rem; color:var(--emerald);">${store.whatsappClicks || 0}</strong>
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-secondary);">💬 واتساب</span>
            </div>
            <div style="background:var(--bg-secondary); padding:10px; border-radius:10px;">
              <strong style="display:block; font-size:1.2rem; color:var(--accent-primary);">${store.emailClicks || 0}</strong>
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-secondary);">✉️ إيميل</span>
            </div>
            <div style="background:var(--bg-secondary); padding:10px; border-radius:10px;">
              <strong style="display:block; font-size:1.2rem; color:var(--indigo);">${store.linkedinClicks || 0}</strong>
              <span style="font-size:0.75rem; font-weight:700; color:var(--text-secondary);">🔗 LinkedIn</span>
            </div>
          </div>
        </div>
      `;
    }

    // 6. Recent Activity Log Table
    const tbody = document.getElementById("recentActivityTableBody");
    if (tbody) {
      const evList = (store.recentEvents || []).slice(0, 7);
      if (evList.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted); padding:18px;">لا توجد تفاعلات مسجلة بعد — افتح الموقع الرئيسي لتسجيل أول زيارة حقيقية!</td></tr>`;
      } else {
        tbody.innerHTML = evList
          .map(
            (ev) => `
          <tr>
            <td style="font-weight:700; color:var(--text-muted);">${esc(ev.time)}</td>
            <td style="font-weight:700;">${esc(ev.action)}</td>
            <td>${esc(ev.device)}</td>
            <td><span class="lang-chip">${esc(ev.lang)}</span></td>
          </tr>
        `
          )
          .join("");
      }
    }

    // 7. Populate Counter Settings Inputs
    const toggleSelect = document.getElementById("togglePublicCounterSelect");
    const manualInput = document.getElementById("manualVisitorCountInput");
    if (toggleSelect) toggleSelect.value = store.showPublicCounter !== false ? "true" : "false";
    if (manualInput) manualInput.value = store.totalVisits || 0;
  } catch (err) {
    console.warn("Analytics render warning:", err);
  }
}

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", async () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const loginGate = document.getElementById("loginGate");
  const adminApp = document.getElementById("adminApp");
  const loginForm = document.getElementById("loginForm");
  const loginError = document.getElementById("loginError");
  const logoutBtn = document.getElementById("logoutBtn");

  // 1. Theme
  const savedTheme = localStorage.getItem("me_portfolio_theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("me_portfolio_theme", next);
  });

  // 2. Authentication Gate Check
  const currentAuth = await loadAuthConfig();
  updateAuthPreviewBox(currentAuth);

  function unlockDashboard() {
    loginGate.classList.add("hidden");
    adminApp.classList.remove("locked");
  }

  function lockDashboard() {
    sessionStorage.removeItem("me_portfolio_auth_token");
    adminApp.classList.add("locked");
    loginGate.classList.remove("hidden");
    document.getElementById("loginPassword").value = "";
  }

  if (sessionStorage.getItem("me_portfolio_auth_token") === currentAuth.passwordHash) {
    unlockDashboard();
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const activeAuth = await loadAuthConfig();
    const userRaw = document.getElementById("loginUsername").value.trim();
    const passRaw = document.getElementById("loginPassword").value;

    const inputUserHash = await sha256Hex(userRaw);
    const inputPassHash = await sha256Hex(`${activeAuth.salt}:${passRaw}`);

    if (inputUserHash === activeAuth.usernameHash && inputPassHash === activeAuth.passwordHash) {
      loginError.classList.remove("show");
      sessionStorage.setItem("me_portfolio_auth_token", activeAuth.passwordHash);
      unlockDashboard();
      showToast("🔓 مرحباً بك يا باشمهندس محمد!");
    } else {
      loginError.classList.add("show");
    }
  });

  logoutBtn.addEventListener("click", () => {
    lockDashboard();
  });

  // 3. Change Hashed Username & Password Form
  const changeCredentialsForm = document.getElementById("changeCredentialsForm");
  changeCredentialsForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const activeAuth = await loadAuthConfig();
    const currentPass = document.getElementById("currentPassInput").value;
    const newUsername = document.getElementById("newUsernameInput").value.trim();
    const newPass = document.getElementById("newPassInput").value;
    const confirmPass = document.getElementById("confirmNewPassInput").value;

    const currentPassHash = await sha256Hex(`${activeAuth.salt}:${currentPass}`);
    if (currentPassHash !== activeAuth.passwordHash) {
      alert("❌ كلمة المرور الحالية غير صحيحة!");
      return;
    }

    if (newPass.length < 4) {
      alert("⚠️ كلمة المرور الجديدة يجب أن تكون 4 أحرف أو أرقام على الأقل.");
      return;
    }

    if (newPass !== confirmPass) {
      alert("⚠️ كلمة المرور الجديدة وتأكيدها غير متطابقين!");
      return;
    }

    const salt = activeAuth.salt || "ME_PORTFOLIO_SALT_2026";
    const newAuthObj = {
      algorithm: "SHA-256",
      salt,
      usernameHash: await sha256Hex(newUsername),
      passwordHash: await sha256Hex(`${salt}:${newPass}`),
      updatedAt: new Date().toISOString().split("T")[0]
    };

    sessionStorage.setItem("me_portfolio_auth_token", newAuthObj.passwordHash);
    await saveAuthConfigToFolder(newAuthObj);
    changeCredentialsForm.reset();
  });

  document.getElementById("downloadAuthJsonBtn").addEventListener("click", async () => {
    const activeAuth = await loadAuthConfig();
    const blob = new Blob([JSON.stringify(activeAuth, null, 2) + "\n"], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "auth.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("📥 تم تنزيل ملف auth.json المتهيش (ضعه داخل فولدر data)");
  });

  // 4. Tabs switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      document.getElementById(targetId).classList.add("active");
    });
  });

  // 5. Render all editors & Analytics Charts
  function renderEverything() {
    renderAnalyticsDashboard();
    renderHeroEditor();
    renderCountersEditor();
    renderCompaniesEditor();
    renderTimelineEditor();
    renderServicesEditor();
    renderShowcaseEditor();
    renderSkillsEditor();
    renderProjectsEditor();
    renderEducationEditor();
    renderContactEditor();
    updateBadges();
  }

  renderEverything();

  const refreshAnalyticsBtn = document.getElementById("refreshAnalyticsBtn");
  if (refreshAnalyticsBtn) {
    refreshAnalyticsBtn.addEventListener("click", async () => {
      await renderAnalyticsDashboard();
      showToast("📊 تم تحديث إحصائيات وتشارتات الزوار!");
    });
  }

  const resetAnalyticsZeroBtn = document.getElementById("resetAnalyticsZeroBtn");
  if (resetAnalyticsZeroBtn) {
    resetAnalyticsZeroBtn.addEventListener("click", () => {
      if (!confirm("هل تريد تصفير جميع العدادات والتشارتات للبدء من 0؟")) return;
      if (window.PortfolioAnalytics) {
        window.PortfolioAnalytics.resetToZero();
        renderAnalyticsDashboard();
        showToast("🗑️ تم تصفير جميع الإحصائيات والبدء من 0 حقيقي!");
      }
    });
  }

  // Auto-refresh Analytics Charts live whenever index.html records a visit/click in another tab or when switching back to admin tab
  window.addEventListener("storage", (e) => {
    if (e.key === "me_portfolio_analytics_real_v2") {
      renderAnalyticsDashboard();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      renderAnalyticsDashboard();
    }
  });

  const saveCounterSettingsBtn = document.getElementById("saveCounterSettingsBtn");
  if (saveCounterSettingsBtn) {
    saveCounterSettingsBtn.addEventListener("click", () => {
      if (!window.PortfolioAnalytics) return;
      const store = window.PortfolioAnalytics.getStore();
      const showPublic = document.getElementById("togglePublicCounterSelect").value === "true";
      const manualTotal = parseInt(document.getElementById("manualVisitorCountInput").value, 10);

      store.showPublicCounter = showPublic;
      if (!isNaN(manualTotal) && manualTotal >= 0) {
        store.totalVisits = manualTotal;
      }
      window.PortfolioAnalytics.saveStore(store);
      renderAnalyticsDashboard();
      showToast("✅ تم حفظ إعدادات عداد الزوار بنجاح!");
    });
  }

  // 6. GitHub Direct Cloud Sync & Local Folder Setup
  const connectFolderBtn = document.getElementById("connectFolderBtn");
  const openGithubSetupBtn = document.getElementById("openGithubSetupBtn");
  const folderBanner = document.getElementById("folderBanner");
  const folderStatusTitle = document.getElementById("folderStatusTitle");
  const folderStatusDesc = document.getElementById("folderStatusDesc");
  const githubConfigForm = document.getElementById("githubConfigForm");
  const testGithubPushBtn = document.getElementById("testGithubPushBtn");
  const disconnectGithubBtn = document.getElementById("disconnectGithubBtn");

  function refreshSyncBannerUI() {
    const ghCfg = getGithubConfig();
    if (ghCfg) {
      folderBanner.classList.add("connected");
      folderStatusTitle.textContent = `☁️ متصل مباشرة بمستودع GitHub: (${ghCfg.owner}/${ghCfg.repo})`;
      folderStatusDesc.textContent =
        "أي صورة شركة ترفعها أو تعديل تحفظه من هنا (حتى من الموبايل أو اللينك الأونلاين) بيتنشر أوتوماتيك على الموقع اللايف بدون git push!";
      document.getElementById("ghOwnerInput").value = ghCfg.owner;
      document.getElementById("ghRepoInput").value = ghCfg.repo;
      document.getElementById("ghBranchInput").value = ghCfg.branch || "main";
      document.getElementById("ghTokenInput").value = ghCfg.token;
    } else if (!rootDirHandle) {
      folderBanner.classList.remove("connected");
    }
  }

  refreshSyncBannerUI();

  if (openGithubSetupBtn) {
    openGithubSetupBtn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      const ghTabBtn = document.querySelector('.tab-btn[data-tab="tab-github"]');
      if (ghTabBtn) ghTabBtn.classList.add("active");
      document.getElementById("tab-github").classList.add("active");
    });
  }

  if (githubConfigForm) {
    githubConfigForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const cfg = {
        owner: document.getElementById("ghOwnerInput").value.trim(),
        repo: document.getElementById("ghRepoInput").value.trim(),
        branch: document.getElementById("ghBranchInput").value.trim() || "main",
        token: document.getElementById("ghTokenInput").value.trim()
      };
      localStorage.setItem("me_portfolio_gh_config", JSON.stringify(cfg));
      refreshSyncBannerUI();
      try {
        await pushAllToGithub();
      } catch (err) {
        alert("⚠️ تأكد من صحة الكود (GitHub Token) وصلاحية repo: " + err.message);
      }
    });
  }

  if (testGithubPushBtn) {
    testGithubPushBtn.addEventListener("click", async () => {
      if (!getGithubConfig()) {
        alert("أدخل كود GitHub Token واضغط حفظ أولاً.");
        return;
      }
      try {
        await pushAllToGithub();
      } catch (err) {
        alert("⚠️ خطأ أثناء النشر على GitHub: " + err.message);
      }
    });
  }

  if (disconnectGithubBtn) {
    disconnectGithubBtn.addEventListener("click", () => {
      localStorage.removeItem("me_portfolio_gh_config");
      document.getElementById("ghTokenInput").value = "";
      refreshSyncBannerUI();
      showToast("❌ تم إلغاء ربط كود GitHub من هذا المتصفح.");
    });
  }

  connectFolderBtn.addEventListener("click", async () => {
    if (!window.showDirectoryPicker) {
      alert("متصفحك الحالي لا يدعم File System Access API. استخدم Chrome أو Edge، أو اضغط على 'تنزيل البيانات'.");
      return;
    }
    try {
      rootDirHandle = await window.showDirectoryPicker({ mode: "readwrite" });
      folderBanner.classList.add("connected");
      folderStatusTitle.textContent = `✅ متصل بفولدر المشروع: (${rootDirHandle.name})`;
      folderStatusDesc.textContent = "أي حفظ أو رفع صورة أو تغيير باسورد هيتسجل مباشرة جوه الفولدر بتاعك أوتوماتيك!";
      connectFolderBtn.textContent = "🔄 تغيير الفولدر";
      await saveToConnectedFolder();
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    }
  });

  // Save All Button
  document.getElementById("saveAllBtn").addEventListener("click", async () => {
    await saveToConnectedFolder();
  });

  // Manual Export / Download Button
  document.getElementById("exportDataBtn").addEventListener("click", () => {
    syncLivePreview();
    const blob = new Blob([buildPortfolioDataJsContent()], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.js";
    a.click();
    URL.revokeObjectURL(url);
    showToast("📥 تم تنزيل ملف portfolio-data.js (ضعه داخل فولدر js)");
  });

  // Add New Items Buttons
  document.getElementById("addCounterBtn").addEventListener("click", () => {
    state.counters.push({
      id: "cnt-" + Date.now(),
      number: "+1",
      color: "blue",
      title: { ar: "عنوان العداد", en: "Counter Title" },
      sub: { ar: "وصف فرعي", en: "Subtitle" }
    });
    syncLivePreview();
    renderCountersEditor();
    showToast("➕ تم إضافة بوكس عداد جديد!");
  });

  document.getElementById("addCompanyBtn").addEventListener("click", () => {
    state.companies.unshift({
      id: "comp-" + Date.now(),
      logo: "assets/companies/fridal.svg",
      badgeType: "active",
      badgeText: { ar: "جديد", en: "New" },
      name: { ar: "اسم الشركة الجديدة", en: "New Company Name" },
      role: { ar: "Software Developer Specialist", en: "Software Developer Specialist" },
      years: { ar: "2025 – الآن", en: "2025 – Present" }
    });
    syncLivePreview();
    renderCompaniesEditor();
    showToast("🏢 تم إضافة شركة جديدة في أول القائمة!");
  });

  document.getElementById("addTimelineBtn").addEventListener("click", () => {
    state.timeline.unshift({
      id: "tl-" + Date.now(),
      isCurrent: true,
      badgeType: "current",
      badge: { ar: "دوام كامل", en: "Full-time" },
      role: { ar: "المسمى الوظيفي الجديد", en: "New Role Title" },
      company: { ar: "اسم الشركة", en: "Company Name" },
      date: { ar: "2025 – الآن", en: "2025 – Present" },
      bullets: [
        { ar: "وصف المهام والإنجازات في هذه الوظيفة.", en: "Description of responsibilities and achievements." }
      ],
      tags: ["ASP.NET Core", "C#", "SQL Server"]
    });
    syncLivePreview();
    renderTimelineEditor();
    showToast("⏳ تم إضافة خبرة جديدة في المخطط الزمني!");
  });

  document.getElementById("addServiceBtn").addEventListener("click", () => {
    const num = String((state.services || []).length + 1).padStart(2, "0");
    state.services.push({
      id: "srv-" + Date.now(),
      num,
      color: "blue",
      pill: { ar: "تصنيف الخدمة", en: "Service Category" },
      title: { ar: "عنوان الخدمة الجديدة", en: "New Service Title" },
      desc: { ar: "وصف الخدمة التي تقدمها للعملاء.", en: "Description of the service offered to clients." },
      highlights: [
        { ar: "ميزة أساسية أولى", en: "First key highlight" }
      ]
    });
    syncLivePreview();
    renderServicesEditor();
    showToast("✨ تم إضافة خدمة جديدة!");
  });

  const addShowcaseBtn = document.getElementById("addShowcaseBtn");
  if (addShowcaseBtn) {
    addShowcaseBtn.addEventListener("click", () => {
      state.showcaseProjects = state.showcaseProjects || [];
      state.showcaseProjects.unshift({
        id: "sc-" + Date.now(),
        image: "assets/og-preview.svg",
        badge: { ar: "مشروع لايف", en: "Live Project" },
        category: { ar: "تصنيف المشروع", en: "Project Category" },
        title: { ar: "اسم المشروع الجديد", en: "New Project Title" },
        desc: { ar: "وصف مختصر للمشروع ومميزاته.", en: "Short project description." },
        tech: ["HTML5", "CSS3", "JavaScript"],
        url: "Projects/medical-lab/index.html",
        cta: { ar: "معاينة المشروع لايف", en: "Open Live Demo" }
      });
      syncLivePreview();
      renderShowcaseEditor();
      showToast("🖼️ تم إضافة مشروع جديد للكاروسول!");
    });
  }

  document.getElementById("addSkillCatBtn").addEventListener("click", () => {
    state.skills.push({
      id: "sk-" + Date.now(),
      color: "blue",
      title: { ar: "قسم مهارات جديد", en: "New Skills Category" },
      items: [
        { name: "C#", highlight: true },
        { name: "ASP.NET Core", highlight: false }
      ]
    });
    syncLivePreview();
    renderSkillsEditor();
    showToast("🛠️ تم إضافة قسم مهارات جديد!");
  });

  document.getElementById("addProjectBtn").addEventListener("click", () => {
    const num = String((state.projects || []).length + 1).padStart(2, "0");
    state.projects.push({
      id: "proj-" + Date.now(),
      num,
      category: { ar: "مشروع جديد", en: "New Project" },
      title: { ar: "اسم المشروع أو الحل البرمجي", en: "Project or Solution Title" },
      desc: { ar: "تفاصيل المشروع وما تم إنجازه.", en: "Project details and accomplishments." },
      m1Val: { ar: "100%", en: "100%" },
      m1Lbl: { ar: "كفاءة الأداء", en: "Performance" },
      m2Val: { ar: "متكامل", en: "Full-Stack" },
      m2Lbl: { ar: "تصميم وبرمجة", en: "Design & Code" },
      stack: ["ASP.NET Core", "SQL Server", "Bootstrap"]
    });
    syncLivePreview();
    renderProjectsEditor();
    showToast("🚀 تم إضافة مشروع جديد!");
  });

  document.getElementById("addEducationBtn").addEventListener("click", () => {
    state.education.push({
      id: "edu-" + Date.now(),
      year: { ar: "2025", en: "2025" },
      title: { ar: "اسم الشهادة أو المؤهل", en: "Certificate or Degree Name" },
      inst: { ar: "اسم الجهة المانحة", en: "Issuing Institution" },
      grade: { ar: "", en: "" },
      desc: { ar: "وصف مختصر للشهادة.", en: "Brief description of the credential." },
      bullets: []
    });
    syncLivePreview();
    renderEducationEditor();
    showToast("🎓 تم إضافة شهادة جديدة!");
  });

  // Reset to Default Data
  document.getElementById("resetDefaultBtn").addEventListener("click", async () => {
    if (!confirm("هل تريد استعادة البيانات الأصلية بالكامل؟")) return;
    localStorage.removeItem("me_portfolio_cms_data");
    state = JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
    renderEverything();
    if (rootDirHandle) {
      await saveToConnectedFolder();
    }
    showToast("🔄 تم استعادة البيانات الأصلية بنجاح!");
  });
});
