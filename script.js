/* ============================================================
   RespiQCM — Logique de l'application (JavaScript vanilla)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Constantes ---------- */
  const STORAGE_KEY = "respiqcm:progress:v1";
  const THEME_KEY = "respiqcm:theme";
  const COURSE_TOTAL = 30;
  const PREFERS_REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const THEMES = {
    "Infectieux":   { color: "#0b6fb0", soft: "rgba(11, 111, 176, 0.12)", dark: "#4cb8ff", softDark: "rgba(76, 184, 255, 0.15)" },
    "Plèvre":       { color: "#087a73", soft: "rgba(8, 122, 115, 0.12)",  dark: "#34d3c6", softDark: "rgba(52, 211, 198, 0.14)" },
    "Tuberculose":  { color: "#a55705", soft: "rgba(165, 87, 5, 0.13)",   dark: "#f5ab4b", softDark: "rgba(245, 171, 75, 0.15)" },
    "Tabac":        { color: "#b83b2d", soft: "rgba(184, 59, 45, 0.12)",  dark: "#ff8b7b", softDark: "rgba(255, 139, 123, 0.14)" },
    "Obstructif":   { color: "#3f4fc4", soft: "rgba(63, 79, 196, 0.12)",  dark: "#93a2ff", softDark: "rgba(147, 162, 255, 0.15)" },
    "Cancer":       { color: "#6a3cc4", soft: "rgba(106, 60, 196, 0.12)", dark: "#b699ff", softDark: "rgba(182, 153, 255, 0.15)" },
    "Interstitiel": { color: "#087056", soft: "rgba(8, 112, 86, 0.12)",   dark: "#43d6a6", softDark: "rgba(67, 214, 166, 0.14)" },
    "Sommeil":      { color: "#1b54bd", soft: "rgba(27, 84, 189, 0.12)",  dark: "#78adff", softDark: "rgba(120, 173, 255, 0.15)" }
  };

  /* ---------- Icônes SVG inline (aucune dépendance externe) ---------- */
  const ICONS = {
    lungs: '<path d="M12 2.8v6.1"/><path d="M12 8.9c-1.7-.9-4-.8-5.5.7C4.7 11.3 4 14.5 4 17c0 2.7 1.7 4.1 4 4.1 2.2 0 3.4-1.5 3.4-4V8.9Z"/><path d="M12 8.9c1.7-.9 4-.8 5.5.7C19.3 11.3 20 14.5 20 17c0 2.7-1.7 4.1-4 4.1-2.2 0-3.4-1.5-3.4-4V8.9Z"/>',
    pulse: '<path d="M2.5 12h4.3l2.4-6 4.1 12 2.5-6h5.7"/>',
    cavity: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><path d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2"/>',
    droplet: '<path d="M12 3.2c3.1 3.5 6 7 6 10.6a6 6 0 0 1-12 0c0-3.6 2.9-7.1 6-10.6Z"/><path d="M9.5 14.2a2.7 2.7 0 0 0 2.5 2.7"/>',
    layers: '<path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z"/><path d="m3 12.2 9 4.8 9-4.8"/><path d="m3 16.4 9 4.8 9-4.8"/>',
    wind: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>',
    bacteria: '<circle cx="12" cy="12" r="6"/><circle cx="9.6" cy="10.4" r="1" fill="currentColor" stroke="none"/><circle cx="14" cy="13.8" r="1.2" fill="currentColor" stroke="none"/><path d="M12 6V2.8M12 21.2V18M6 12H2.8M21.2 12H18M7.8 7.8 5.5 5.5M18.5 18.5l-2.3-2.3M16.2 7.8l2.3-2.3M5.5 18.5l2.3-2.3"/>',
    shield: '<path d="M12 3 5 5.8v5.4c0 4.3 2.8 7.9 7 9.8 4.2-1.9 7-5.5 7-9.8V5.8L12 3Z"/><path d="m9 12 2.1 2.1L15.2 10"/>',
    zap: '<path d="M13.2 2.5 4.5 13.8h6.3l-.9 7.7 8.8-11.4h-6.3l.8-7.6Z"/>',
    pill: '<path d="M10.2 20.6a4.9 4.9 0 0 1-6.9-6.9l7-7a4.9 4.9 0 0 1 6.9 6.9l-7 7Z"/><path d="m8.6 8.4 7 7"/>',
    ribbon: '<circle cx="12" cy="8.2" r="4.8"/><path d="M9 12.5 7.3 21.5l4.7-2.7 4.7 2.7-1.7-9"/>',
    cigarette: '<path d="M2.5 15h18.8v4.2H2.5z"/><path d="M19.2 15v4.2M7.2 15v4.2M12.2 15v4.2"/><path d="M16.2 11.5c1.7-1.1 1.7-3 0-4.1"/><path d="M19.5 11.5c1.7-1.1 1.7-3 0-4.1"/>',
    sprout: '<path d="M12 21.5v-9.2"/><path d="M12 12.3c0-4.1-3-7.2-7.2-7.2 0 4.1 3 7.2 7.2 7.2Z"/><path d="M12 9.3c0-3.4 2.8-6.2 6.2-6.2 0 3.4-2.8 6.2-6.2 6.2Z"/><path d="M8 21.5h8"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.2"/>',
    gauge: '<path d="M4.5 16.5a8 8 0 0 1 15 0"/><path d="m12 14.5 3.8-4.5"/><circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none"/><path d="M4.5 19.5h15"/>',
    waves: '<path d="M3 8c2.3 0 2.3 2 4.5 2s2.3-2 4.5-2 2.3 2 4.5 2 2.3-2 4.5-2"/><path d="M3 12c2.3 0 2.3 2 4.5 2s2.3-2 4.5-2 2.3 2 4.5 2 2.3-2 4.5-2"/><path d="M3 16c2.3 0 2.3 2 4.5 2s2.3-2 4.5-2 2.3 2 4.5 2 2.3-2 4.5-2"/>',
    moon: '<path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6 6.2 6.2M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
    grid: '<rect x="3.2" y="3.2" width="7.2" height="7.2" rx="1.6"/><rect x="13.6" y="3.2" width="7.2" height="7.2" rx="1.6"/><rect x="3.2" y="13.6" width="7.2" height="7.2" rx="1.6"/><rect x="13.6" y="13.6" width="7.2" height="7.2" rx="1.6"/>',
    mountain: '<path d="m2.8 20 6.2-10.4 4.1 6.2 2.3-3.2L21.2 20H2.8Z"/><path d="m7.8 13.5 1.4 1.9 1.4-1.8"/>',
    nodes: '<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="5.8" r="2"/><circle cx="19" cy="5.8" r="2"/><circle cx="5" cy="18.2" r="2"/><circle cx="19" cy="18.2" r="2"/><path d="m6.5 7.2 3.3 2.8M17.5 7.2l-3.3 2.8M6.5 16.8l3.3-2.8M17.5 16.8l-3.3-2.8"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    rotate: '<path d="M3.5 12a8.5 8.5 0 1 0 2.7-6.2L3.5 8.2"/><path d="M3.5 3.5v4.7h4.7"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.2"/><path d="M3.5 3.5v4.7h4.7M12 7.5V12l3 2"/>',
    bookOpen: '<path d="M12 6.5C10.4 5.2 8.2 4.6 4.5 4.6v13c3.7 0 5.9.6 7.5 1.9 1.6-1.3 3.8-1.9 7.5-1.9v-13c-3.7 0-5.9.6-7.5 1.9Z"/><path d="M12 6.5v13"/>',
    checkSquare: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8 12.2 2.7 2.7 5.5-5.7"/>',
    lightbulb: '<path d="M9.2 18h5.6M10.2 21h3.6"/><path d="M8.2 15.2A6.2 6.2 0 1 1 15.8 15c-.7.6-1.1 1.3-1.1 2.1H9.3c0-.8-.4-1.4-1.1-1.9Z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    play: '<path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor" stroke="none"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4.5v1.5A3 3 0 0 0 7.5 10M16 6h3.5v1.5a3 3 0 0 1-3 2.5M12 13v4.2M8.5 20.5h7M9.8 17.2h4.4"/>'
  };

  /* ---------- Raccourcis DOM ---------- */
  const $ = (id) => document.getElementById(id);

  /* ---------- Utilitaires ---------- */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function normalize(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function icon(name) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  }
  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (el) {
      if (el.querySelector("svg")) return;
      var name = el.getAttribute("data-icon");
      if (ICONS[name]) el.innerHTML = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
    });
  }
  function sameSet(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every(function (x) { return b.indexOf(x) !== -1; });
  }
  function orderSelection(selected, question) {
    return question.options.map(function (o) { return o.id; }).filter(function (id) { return selected.indexOf(id) !== -1; });
  }
  function getCourse(courseId) {
    return COURS.find(function (c) { return c.id === courseId; });
  }
  function getCourseQuestions(courseId) {
    return qcmData.filter(function (q) { return q.courseId === courseId; });
  }
  function themeVars(course) {
    var t = THEMES[course.theme] || THEMES["Infectieux"];
    return "--card-accent:" + t.color + ";--card-soft:" + t.soft + ";--card-accent-dark:" + t.dark + ";--card-soft-dark:" + t.softDark + ";";
  }
  function applyThemeToElement(el, course) {
    var t = THEMES[course.theme] || THEMES["Infectieux"];
    el.style.setProperty("--card-accent", t.color);
    el.style.setProperty("--card-soft", t.soft);
    el.style.setProperty("--card-accent-dark", t.dark);
    el.style.setProperty("--card-soft-dark", t.softDark);
  }
  function motion() { return PREFERS_REDUCED ? "auto" : "smooth"; }

  /* ---------- État et stockage ---------- */
  var state = {
    view: "home",
    courseId: null,
    loadedCourseId: null,
    index: 0,
    revision: false,
    selection: {},
    validated: {},
    filters: { query: "", theme: "Tous" }
  };
  var currentQuestions = [];
  var currentCourse = null;
  var toastTimer = null;
  var pendingScrollTarget = null;

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") {
        if (!parsed.courses || typeof parsed.courses !== "object") parsed.courses = {};
        return parsed;
      }
    } catch (e) {}
    return { version: 1, lastCourseId: null, courses: {} };
  }
  var store = loadStore();
  function persistStore() {
    try {
      var data = { version: 1, lastCourseId: store.lastCourseId || null, courses: store.courses || {} };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }
  function sanitizeSelection(rawSelection, questions) {
    var out = {};
    if (!rawSelection || typeof rawSelection !== "object") return out;
    questions.forEach(function (q) {
      var allowed = q.options.map(function (o) { return o.id; });
      var chosen = Array.isArray(rawSelection[q.id]) ? rawSelection[q.id].filter(function (id, i, arr) { return allowed.indexOf(id) !== -1 && arr.indexOf(id) === i; }) : [];
      if (q.type !== "multiple" && q.answers.length < 2 && chosen.length > 1) chosen = [chosen[0]];
      if (chosen.length) out[q.id] = chosen;
    });
    return out;
  }
  function sanitizeValidated(rawValidated, selection, questions) {
    var out = {};
    if (!rawValidated || typeof rawValidated !== "object") return out;
    questions.forEach(function (q) {
      if (rawValidated[q.id] === true && Array.isArray(selection[q.id]) && selection[q.id].length) out[q.id] = true;
    });
    return out;
  }
  function computeStats(selection, validated, questions) {
    var validatedCount = 0, correctCount = 0;
    questions.forEach(function (q) {
      var sel = selection[q.id];
      if (validated[q.id] === true && Array.isArray(sel) && sel.length) {
        validatedCount += 1;
        if (sameSet(sel, q.answers)) correctCount += 1;
      }
    });
    return { total: questions.length, validated: validatedCount, correct: correctCount, wrong: validatedCount - correctCount };
  }
  function courseProgress(courseId) {
    var questions = getCourseQuestions(courseId);
    var entry = store.courses && store.courses[courseId];
    if (!entry || !questions.length) return { total: questions.length, validated: 0, correct: 0 };
    var selection = sanitizeSelection(entry.selection, questions);
    var validated = sanitizeValidated(entry.validated, selection, questions);
    var stats = computeStats(selection, validated, questions);
    return { total: questions.length, validated: stats.validated, correct: stats.correct };
  }
  function saveCurrentCourse() {
    if (!state.courseId) return;
    if (!store.courses) store.courses = {};
    store.courses[state.courseId] = {
      index: state.index,
      selection: state.selection,
      validated: state.validated,
      updatedAt: Date.now()
    };
    store.lastCourseId = state.courseId;
    persistStore();
  }
  function showToast(message) {
    var toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2800);
  }

  /* ---------- Thème clair / sombre ---------- */
  function applyTheme(theme) {
    var isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    var toggle = $("themeToggle"), label = $("themeLabel");
    if (toggle) toggle.setAttribute("aria-label", isDark ? "Activer le mode clair" : "Activer le mode sombre");
    if (label) label.textContent = isDark ? "Mode clair" : "Mode sombre";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#07111f" : "#f4f8fd");
  }
  function initTheme() { applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light"); }
  function toggleTheme() {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    showToast(next === "dark" ? "Mode sombre activé" : "Mode clair activé");
  }

  /* ============================================================
     ACCUEIL : cartes, filtres, reprise
     ============================================================ */
  function updateHomeStats() {
    var themes = [];
    COURS.forEach(function (c) { if (themes.indexOf(c.theme) === -1) themes.push(c.theme); });
    $("statCours").textContent = String(COURS.length);
    $("statQcm").textContent = String(qcmData.length);
    $("statThemes").textContent = String(themes.length);
  }

  function renderThemeFilters() {
    var wrap = $("themeFilters");
    if (!wrap) return;
    var themes = ["Tous"];
    COURS.forEach(function (c) { if (themes.indexOf(c.theme) === -1) themes.push(c.theme); });
    if (themes.indexOf(state.filters.theme) === -1) state.filters.theme = "Tous";
    wrap.innerHTML = themes.map(function (theme) {
      var count = theme === "Tous" ? COURS.length : COURS.filter(function (c) { return c.theme === theme; }).length;
      var active = state.filters.theme === theme;
      return '<button type="button" class="chip' + (active ? " is-active" : "") + '" data-theme="' + escapeHtml(theme) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        escapeHtml(theme) + '<span class="chip-count">' + count + "</span></button>";
    }).join("");
  }

  function courseCardHTML(course) {
    var prog = courseProgress(course.id);
    var total = prog.total;
    var pct = total ? Math.round((prog.validated / total) * 100) : 0;
    var badges = '<span class="badge badge-theme">' + escapeHtml(course.theme) + "</span>";
    var badgeStatus = "";
    if (total === 0) {
      badgeStatus = '<span class="badge badge-soon">Bientôt</span>';
    } else if (total < COURSE_TOTAL) {
      badgeStatus = '<span class="badge badge-sample">Aperçu · ' + total + " QCM</span>";
    } else {
      if (prog.validated === total) badgeStatus = '<span class="badge badge-done">' + icon("check") + " Terminé</span>";
      else badgeStatus = '<span class="badge badge-ready">' + total + " QCM</span>";
    }
    var foot = "";
    if (total === 0) {
      foot = '<div class="course-foot-info"><span class="course-foot-cta course-foot-cta--muted">Série en préparation</span></div>' +
        '<span class="course-arrow" aria-hidden="true">' + icon("arrowRight") + "</span>";
    } else if (prog.validated > 0) {
      var validatedLabel = total >= COURSE_TOTAL && prog.validated === total ? "Série terminée" : "Progression";
      foot = '<div class="course-foot-info">' +
        '<div class="course-foot-text"><span>' + validatedLabel + '</span><span>' + prog.validated + " / " + total + ' validées</span></div>' +
        '<div class="course-progress" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
        '</div><span class="course-arrow" aria-hidden="true">' + icon("arrowRight") + "</span>";
    } else {
      foot = '<div class="course-foot-info"><span class="course-foot-cta">Commencer</span></div>' +
        '<span class="course-arrow" aria-hidden="true">' + icon("arrowRight") + "</span>";
    }
    return '<a class="course-card" href="#/cours/' + escapeHtml(course.id) + '" style="' + themeVars(course) + '" aria-label="Ouvrir le cours : ' + escapeHtml(course.titre) + '">' +
      '<div class="course-top"><span class="course-icon">' + icon(course.icone) + '</span><span class="course-num">' + pad2(course.numero) + "</span></div>" +
      '<div class="course-badges">' + badges + badgeStatus + "</div>" +
      "<h3>" + escapeHtml(course.titreCourt) + "</h3>" +
      "<p>" + escapeHtml(course.description) + "</p>" +
      '<div class="course-foot">' + foot + "</div></a>";
  }

  function renderCourses() {
    var grid = $("courseGrid"), empty = $("coursesEmpty"), countEl = $("courseCount");
    if (!grid) return;
    var query = normalize(state.filters.query.trim());
    var theme = state.filters.theme;
    var list = COURS.filter(function (c) {
      if (theme !== "Tous" && c.theme !== theme) return false;
      if (!query) return true;
      var haystack = normalize([c.titre, c.titreCourt, c.description, c.theme, "cours " + c.numero].concat(c.motsCles || []).join(" "));
      return haystack.indexOf(query) !== -1;
    });
    grid.innerHTML = list.map(courseCardHTML).join("");
    grid.hidden = list.length === 0;
    empty.hidden = list.length !== 0;
    if (list.length === COURS.length) countEl.textContent = COURS.length + " cours";
    else countEl.textContent = list.length + " cours sur " + COURS.length;
  }

  function findResumeInfo() {
    var best = null;
    Object.keys(store.courses || {}).forEach(function (courseId) {
      var course = getCourse(courseId);
      var questions = getCourseQuestions(courseId);
      if (!course || !questions.length) return;
      var entry = store.courses[courseId] || {};
      var selection = sanitizeSelection(entry.selection, questions);
      var validated = sanitizeValidated(entry.validated, selection, questions);
      var stats = computeStats(selection, validated, questions);
      var selectedCount = Object.keys(selection).length;
      if (!stats.validated && !selectedCount) return;
      var score = Number(entry.updatedAt) || 0;
      if (courseId === store.lastCourseId) score += 1e15;
      if (!best || score > best.score) {
        best = { score: score, courseId: courseId, course: course, total: questions.length, validated: stats.validated, correct: stats.correct, selectedCount: selectedCount };
      }
    });
    return best;
  }

  function updateResumeBanner() {
    var banner = $("resumeBanner"), heroBtn = $("heroResumeBtn");
    if (!banner || !heroBtn) return;
    var info = findResumeInfo();
    if (!info) {
      banner.hidden = true;
      heroBtn.hidden = true;
      return;
    }
    var hash = "#/cours/" + info.courseId;
    var pct = info.total ? Math.round((info.validated / info.total) * 100) : 0;
    banner.hidden = false;
    heroBtn.hidden = false;
    heroBtn.setAttribute("href", hash);
    $("resumeTitle").textContent = info.course.titreCourt;
    $("resumeBar").style.width = pct + "%";
    if (info.validated > 0) {
      $("resumeMeta").textContent = info.validated + " / " + info.total + " validées · " + info.correct + " bonne" + (info.correct > 1 ? "s" : "") + " réponse" + (info.correct > 1 ? "s" : "");
    } else {
      $("resumeMeta").textContent = info.selectedCount + " réponse" + (info.selectedCount > 1 ? "s" : "") + " en cours de sélection";
    }
    $("resumeLink").setAttribute("href", hash);
  }

  function renderHome() {
    $("homeView").hidden = false;
    $("quizView").hidden = true;
    document.title = "RespiQCM — Réviser la pathologie respiratoire";
    updateHomeStats();
    renderCourses();
    updateResumeBanner();
  }

  /* ============================================================
     NAVIGATION (routeur par hash)
     ============================================================ */
  function openCourseState(courseId) {
    currentCourse = getCourse(courseId);
    currentQuestions = getCourseQuestions(courseId);
    var entry = (store.courses && store.courses[courseId]) || {};
    state.courseId = courseId;
    state.loadedCourseId = courseId;
    state.selection = sanitizeSelection(entry.selection, currentQuestions);
    state.validated = sanitizeValidated(entry.validated, state.selection, currentQuestions);
    var total = currentQuestions.length;
    var idx = Number.isInteger(entry.index) ? entry.index : 0;
    state.index = total ? Math.min(Math.max(idx, 0), total - 1) : 0;
    state.revision = false;
    store.lastCourseId = courseId;
    persistStore();
  }

  function enterHome() {
    state.view = "home";
    state.courseId = null;
    state.loadedCourseId = null;
    state.revision = false;
    state.selection = {};
    state.validated = {};
    currentQuestions = [];
    currentCourse = null;
    renderHome();
    if (pendingScrollTarget) {
      var targetId = pendingScrollTarget;
      pendingScrollTarget = null;
      window.setTimeout(function () {
        var el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: motion(), block: "start" });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function route() {
    var rawHash = window.location.hash || "#/";
    var match = rawHash.match(/^#\/cours\/([a-z0-9-]+)(\/bilan)?\/?$/i);
    if (match) {
      var course = getCourse(match[1]);
      if (!course) {
        try { history.replaceState(null, "", "#/"); } catch (e) { window.location.hash = "#/"; }
        enterHome();
        return;
      }
      if (state.loadedCourseId !== course.id) openCourseState(course.id);
      state.view = match[2] ? "results" : "quiz";
      renderQuiz();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (rawHash === "#app") {
      var mainEl = $("app");
      if (mainEl) mainEl.focus();
      return;
    }
    if (rawHash === "#cours" || rawHash === "#methode") {
      var sectionId = rawHash.slice(1);
      enterHome();
      window.setTimeout(function () {
        var section = document.getElementById(sectionId);
        if (section) section.scrollIntoView({ behavior: motion(), block: "start" });
      }, 60);
      return;
    }
    if (rawHash === "#/" || rawHash === "#" || rawHash === "") {
      enterHome();
      return;
    }
    try { history.replaceState(null, "", "#/"); } catch (e) { window.location.hash = "#/"; }
    enterHome();
  }

  function navigate(hash) {
    if ((window.location.hash || "#/") === hash) route();
    else window.location.hash = hash;
  }

  /* ============================================================
     VUE QUIZ : rendu, progression, palette, question
     ============================================================ */
  function updateRevisionUI() {
    var toggle = $("revisionToggle"), box = $("revisionBox");
    if (toggle) toggle.checked = !!state.revision;
    if (box) box.classList.toggle("is-active", !!state.revision);
  }

  function syncSidebarResetBtn() {
    var btn = $("sidebarResetBtn");
    if (!btn) return;
    var stats = computeStats(state.selection, state.validated, currentQuestions);
    var hasWork = stats.validated > 0 || Object.keys(state.selection).length > 0;
    btn.disabled = !hasWork;
  }

  function updateProgressUI() {
    var stats = computeStats(state.selection, state.validated, currentQuestions);
    var total = stats.total;
    var pct = state.revision ? 100 : (total ? Math.round((stats.validated / total) * 100) : 0);
    $("progressText").textContent = state.revision
      ? "Mode révision · " + total + " question" + (total > 1 ? "s" : "") + " corrigée" + (total > 1 ? "s" : "")
      : stats.validated + " / " + total + " question" + (total > 1 ? "s" : "") + " validée" + (total > 1 ? "s" : "");
    $("progressPercent").textContent = pct + " %";
    $("progressFill").style.width = pct + "%";
    $("progressTrack").setAttribute("aria-valuenow", String(pct));
    if (state.revision) {
      $("scoreLabel").textContent = "Mode révision";
      $("scoreValue").textContent = "—";
      $("scoreDetail").textContent = "Toutes les corrections sont affichées";
    } else {
      $("scoreLabel").textContent = "Score en cours";
      $("scoreValue").textContent = stats.correct + " / " + stats.validated;
      $("scoreDetail").textContent = stats.validated === 0
        ? "Aucune question validée"
        : Math.round((stats.correct / stats.validated) * 100) + " % de réussite";
    }
    $("paletteCount").textContent = state.revision ? total + " / " + total : stats.validated + " / " + total;
  }

  function renderQuiz() {
    var course = currentCourse || getCourse(state.courseId);
    if (!course) { navigate("#/"); return; }
    currentCourse = course;
    if (!currentQuestions.length) currentQuestions = getCourseQuestions(course.id);

    $("homeView").hidden = true;
    $("quizView").hidden = false;
    applyThemeToElement($("quizView"), course);
    document.title = course.titre + " — RespiQCM";
    $("breadcrumbCourse").textContent = course.titreCourt;
    $("quizCourseIcon").innerHTML = icon(course.icone);
    $("quizCourseTheme").textContent = course.theme;
    $("quizCourseTitle").textContent = course.titre;
    $("quizCourseDesc").textContent = course.description;

    var total = currentQuestions.length;
    $("quizCourseCount").textContent = total === 0
      ? "30 QCM à venir"
      : (total < COURSE_TOTAL ? "Aperçu · " + total + " QCM" : total + " QCM");

    if (total === 0) {
      $("quizEmpty").hidden = false;
      $("revisionBox").hidden = true;
      $("quizProgressPanel").hidden = true;
      $("quizLayout").hidden = true;
      $("resultsPanel").hidden = true;
      $("emptyIcon").innerHTML = icon(course.icone);
      $("emptyTitle").textContent = course.titreCourt + " — bientôt disponible";
      $("emptyText").textContent = "Les 30 QCM de ce cours ne sont pas encore intégrés. Les séries sont ajoutées progressivement, cours par cours.";
      return;
    }

    $("quizEmpty").hidden = true;

    if (state.view === "results") {
      $("revisionBox").hidden = true;
      $("quizProgressPanel").hidden = true;
      $("quizLayout").hidden = true;
      $("resultsPanel").hidden = false;
      renderResults();
      return;
    }

    $("revisionBox").hidden = false;
    updateRevisionUI();
    $("resultsPanel").hidden = true;
    $("quizProgressPanel").hidden = false;
    $("quizLayout").hidden = false;
    state.index = Math.min(Math.max(state.index, 0), total - 1);
    updateProgressUI();
    syncSidebarResetBtn();
    renderPalette();
    renderQuestion();
  }

  function renderPalette() {
    var palette = $("palette");
    if (!palette) return;
    palette.innerHTML = currentQuestions.map(function (q, i) {
      var sel = state.selection[q.id] || [];
      var isValid = state.validated[q.id] === true && sel.length > 0;
      var isCorrect = isValid && sameSet(sel, q.answers);
      var cls = "palette-btn";
      var status = "à faire";
      if (isValid) {
        cls += isCorrect ? " is-correct" : " is-wrong";
        status = isCorrect ? "juste" : "à revoir";
      } else if (state.revision) {
        cls += " is-revealed";
        status = "corrigée";
      }
      if (i === state.index) cls += " is-current";
      return '<button type="button" class="' + cls + '" data-index="' + i + '" aria-label="Question ' + (i + 1) + ' : ' + status + (i === state.index ? ", en cours" : "") + '"' + (i === state.index ? ' aria-current="step"' : "") + ">" + (i + 1) + "</button>";
    }).join("");
  }

  function questionFeedbackHTML(q, selected, isValidated) {
    var isExact = isValidated && sameSet(selected, q.answers);
    var fbClass, fbIcon, fbKicker, fbTitle;
    if (isValidated) {
      if (isExact) {
        fbClass = "feedback is-correct";
        fbIcon = "check";
        fbKicker = "Question validée";
        fbTitle = q.answers.length > 1 ? "Toutes les bonnes réponses !" : "Bonne réponse !";
      } else {
        fbClass = "feedback is-wrong";
        fbIcon = "x";
        fbKicker = "À revoir";
        var subset = selected.every(function (id) { return q.answers.indexOf(id) !== -1; });
        fbTitle = subset ? "Réponse incomplète" : "Réponse incorrecte";
      }
    } else {
      fbClass = "feedback is-revision";
      fbIcon = "bookOpen";
      fbKicker = "Mode révision";
      fbTitle = "Correction commentée";
    }
    var expected = q.options.map(function (o) { return o.id; }).filter(function (id) { return q.answers.indexOf(id) !== -1; }).join(", ");
    var user = q.options.map(function (o) { return o.id; }).filter(function (id) { return selected.indexOf(id) !== -1; }).join(", ");
    var plural = q.answers.length > 1 ? "s" : "";
    var answerLine = "Réponse" + plural + " attendue" + plural + " : <strong>" + escapeHtml(expected) + "</strong>";
    if (isValidated) answerLine += ' <span aria-hidden="true">·</span> Votre réponse : <strong>' + escapeHtml(user) + "</strong>";
    return '<section class="' + fbClass + '" id="feedback" tabindex="-1" aria-live="polite">' +
      '<div class="feedback-head"><span class="feedback-icon">' + icon(fbIcon) + "</span>" +
      '<div><p class="feedback-kicker">' + fbKicker + '</p><h3 class="feedback-title">' + fbTitle + '</h3><p class="feedback-answer">' + answerLine + "</p></div></div>" +
      '<div class="feedback-body"><h4>Explication</h4><p class="feedback-explanation">' + escapeHtml(q.explanation || "") + "</p>" +
      (q.trap ? '<div class="feedback-trap"><span class="trap-icon">' + icon("lightbulb") + '</span><div><strong>Piège à retenir</strong><p>' + escapeHtml(q.trap) + "</p></div></div>" : "") +
      "</div></section>";
  }

  function renderQuestion() {
    var panel = $("questionPanel");
    var q = currentQuestions[state.index];
    if (!panel || !q) return;
    var total = currentQuestions.length;
    var isMultiple = q.type === "multiple" || q.answers.length > 1;
    var selected = Array.isArray(state.selection[q.id]) ? state.selection[q.id].slice() : [];
    var isValidated = state.validated[q.id] === true && selected.length > 0;
    var revealed = isValidated || state.revision;

    var optionsHtml = q.options.map(function (o) {
      var isCorrectOption = q.answers.indexOf(o.id) !== -1;
      var chosen = selected.indexOf(o.id) !== -1;
      var markedSelected = revealed ? (isValidated && chosen) : chosen;
      var chosenWrong = revealed && isValidated && chosen && !isCorrectOption;
      var cls = "option";
      if (revealed && isCorrectOption) cls += " is-correct";
      else if (chosenWrong) cls += " is-wrong";
      else if (!revealed && markedSelected) cls += " is-selected";
      if (revealed) cls += " is-revealed";
      var status = "";
      if (revealed) {
        if (isCorrectOption) status = '<span class="option-status">' + icon("check") + " Bonne réponse</span>";
        else if (chosenWrong) status = '<span class="option-status">' + icon("x") + " Votre choix</span>";
      } else if (markedSelected) {
        status = '<span class="option-status">' + icon("check") + " Votre choix</span>";
      }
      return '<label class="' + cls + '">' +
        '<input type="' + (isMultiple ? "checkbox" : "radio") + '" name="answer" value="' + escapeHtml(o.id) + '"' + (markedSelected ? " checked" : "") + (revealed ? " disabled" : "") + ">" +
        '<span class="option-letter">' + escapeHtml(o.id) + "</span>" +
        '<span class="option-text">' + escapeHtml(o.text) + "</span>" +
        status + "</label>";
    }).join("");

    var help = revealed
      ? (state.revision && !isValidated ? "Mode révision : la correction et l'explication s'affichent sans validation." : "Correction affichée : analysez l'explication et le piège avant de poursuivre.")
      : (isMultiple ? "Plusieurs propositions peuvent être exactes. Sélectionnez toutes les bonnes réponses, puis validez." : "Une seule proposition est exacte. Sélectionnez votre réponse, puis validez.");

    var prevBtn = state.index > 0
      ? '<button type="button" class="btn btn-outline" data-action="prev">' + icon("arrowLeft") + " Précédente</button>"
      : "";
    var actions = "";
    if (!revealed) {
      actions = prevBtn + '<span class="actions-spacer" aria-hidden="true"></span>' +
        '<button type="submit" class="btn btn-primary" id="validateBtn"' + (selected.length ? "" : " disabled") + ">" + icon("check") + " Valider mes réponses</button>";
    } else if (state.revision) {
      var nextRev = state.index < total - 1
        ? '<button type="button" class="btn btn-primary" data-action="next">Question suivante ' + icon("arrowRight") + "</button>"
        : '<a href="#/" class="btn btn-primary" data-home-section="cours">' + icon("arrowLeft") + " Retour aux cours</a>";
      actions = prevBtn + '<span class="actions-spacer" aria-hidden="true"></span>' + nextRev;
    } else {
      var nextNormal = state.index < total - 1
        ? '<button type="button" class="btn btn-primary" data-action="next">Question suivante ' + icon("arrowRight") + "</button>"
        : '<button type="button" class="btn btn-primary" data-action="finish">' + icon("trophy") + " Voir mon bilan</button>";
      actions = prevBtn + '<span class="actions-spacer" aria-hidden="true"></span>' + nextNormal;
    }

    panel.setAttribute("aria-labelledby", "questionTitle");
    panel.innerHTML =
      '<div class="question-top">' +
        '<span class="question-index">Question ' + pad2(state.index + 1) + " <span>/ " + pad2(total) + "</span></span>" +
        '<div class="question-tags"><span class="tag tag--type">' + icon(isMultiple ? "checkSquare" : "target") + (isMultiple ? " Choix multiples" : " Choix unique") + "</span></div>" +
      "</div>" +
      '<h2 class="question-title" id="questionTitle" tabindex="-1">' + escapeHtml(q.question) + "</h2>" +
      '<p class="question-help">' + help + "</p>" +
      '<form id="questionForm" novalidate>' +
        '<fieldset class="options"' + (revealed ? " disabled" : "") + '><legend class="sr-only">Propositions</legend>' + optionsHtml + "</fieldset>" +
        '<div class="question-actions">' + actions + "</div>" +
      "</form>" +
      (revealed ? questionFeedbackHTML(q, selected, isValidated) : "");
  }

  function scrollToQuestionTop() {
    var el = $("questionPanel");
    if (!el) return;
    var headerH = document.querySelector(".site-header") ? document.querySelector(".site-header").offsetHeight : 72;
    var top = el.getBoundingClientRect().top + window.scrollY - headerH - 14;
    if (window.scrollY > top + 2) window.scrollTo({ top: Math.max(0, top), behavior: motion() });
  }

  function goToQuestion(index) {
    if (index < 0 || index >= currentQuestions.length) return;
    state.index = index;
    saveCurrentCourse();
    updateProgressUI();
    renderPalette();
    renderQuestion();
    var title = $("questionTitle");
    if (title) { try { title.focus({ preventScroll: true }); } catch (e) {} }
    window.requestAnimationFrame(scrollToQuestionTop);
  }

  function handleOptionChange(input) {
    var q = currentQuestions[state.index];
    if (!q) return;
    var form = input.closest("#questionForm");
    if (!form) return;
    var checked = Array.prototype.slice.call(form.querySelectorAll('input[name="answer"]:checked')).map(function (i) { return i.value; });
    var ordered = orderSelection(checked, q);
    if (ordered.length) state.selection[q.id] = ordered;
    else delete state.selection[q.id];
    Array.prototype.forEach.call(form.querySelectorAll(".option"), function (label) {
      var inp = label.querySelector('input[name="answer"]');
      if (!inp) return;
      var isSel = inp.checked;
      label.classList.toggle("is-selected", isSel);
      var st = label.querySelector(".option-status");
      if (isSel) {
        if (!st) {
          st = document.createElement("span");
          st.className = "option-status";
          st.innerHTML = icon("check") + " Votre choix";
          label.appendChild(st);
        }
      } else if (st) {
        st.remove();
      }
    });
    var btn = form.querySelector("#validateBtn");
    if (btn) btn.disabled = ordered.length === 0;
    saveCurrentCourse();
    syncSidebarResetBtn();
  }

  function validateCurrent() {
    var q = currentQuestions[state.index];
    if (!q) return;
    var selected = state.selection[q.id] || [];
    if (!selected.length) return;
    state.validated[q.id] = true;
    saveCurrentCourse();
    updateProgressUI();
    syncSidebarResetBtn();
    renderPalette();
    renderQuestion();
    var fb = $("feedback");
    if (fb) {
      try { fb.focus({ preventScroll: true }); } catch (e) {}
      window.requestAnimationFrame(function () {
        var rect = fb.getBoundingClientRect();
        var headerH = document.querySelector(".site-header") ? document.querySelector(".site-header").offsetHeight : 72;
        if (rect.top < headerH + 10 || rect.bottom > window.innerHeight - 8) {
          fb.scrollIntoView({ behavior: motion(), block: "nearest" });
        }
      });
    }
  }

  function finishQuiz() {
    if (!state.courseId) return;
    state.view = "results";
    navigate("#/cours/" + state.courseId + "/bilan");
  }

  function setRevision(on) {
    state.revision = !!on;
    updateRevisionUI();
    updateProgressUI();
    syncSidebarResetBtn();
    renderPalette();
    renderQuestion();
    if (state.revision) {
      var fb = $("feedback");
      if (fb) window.requestAnimationFrame(function () { fb.scrollIntoView({ behavior: motion(), block: "nearest" }); });
    }
  }

  /* ============================================================
     BILAN DE FIN DE SÉRIE
     ============================================================ */
  function quizHash() { return "#/cours/" + state.courseId; }

  function renderResults() {
    var panel = $("resultsPanel");
    if (!panel) return;
    var stats = computeStats(state.selection, state.validated, currentQuestions);
    var total = stats.total;
    var unanswered = Math.max(0, total - stats.validated);
    var pct = total ? Math.round((stats.correct / total) * 100) : 0;
    var ringClass = pct >= 80 ? "is-great" : (pct >= 50 ? "is-mid" : "is-low");
    var title, text;
    if (pct >= 80) {
      title = "Excellent travail !";
      text = "Vous maîtrisez l'essentiel de ce cours. Continuez sur cette lancée.";
    } else if (pct >= 60) {
      title = "Bonne progression !";
      text = "Les notions principales sont acquises. Revoyez les questions manquées pour consolider vos acquis.";
    } else if (pct >= 40) {
      title = "Les bases sont là";
      text = "Relisez les explications des questions manquées, puis retentez la série pour gagner en précision.";
    } else {
      title = "Un nouveau tour s'impose";
      text = "Pas de panique : reprenez le cours, analysez chaque piège, puis recommencez la série à votre rythme.";
    }
    if (unanswered > 0) {
      text += "\n" + unanswered + " question" + (unanswered > 1 ? "s" : "") + " reste" + (unanswered > 1 ? "nt" : "") + " à valider pour un bilan complet.";
    }

    var primary = "";
    if (stats.wrong > 0) {
      primary = '<button type="button" class="btn btn-primary" data-result-action="errors">' + icon("target") + " Revoir mes erreurs (" + stats.wrong + ")</button>";
    } else if (unanswered > 0) {
      primary = '<button type="button" class="btn btn-primary" data-result-action="continue">' + icon("arrowRight") + " Continuer la série (" + unanswered + ")</button>";
    } else {
      primary = '<button type="button" class="btn btn-primary" data-result-action="review">' + icon("bookOpen") + " Relire en mode révision</button>";
    }
    var secondary = "";
    if (stats.wrong > 0 && unanswered > 0) {
      secondary += '<button type="button" class="btn btn-outline" data-result-action="continue">' + icon("arrowRight") + " Continuer la série (" + unanswered + ")</button>";
    }
    if (stats.wrong > 0) {
      secondary += '<button type="button" class="btn btn-outline" data-result-action="review">' + icon("bookOpen") + " Tout relire en mode révision</button>";
    }
    if (stats.wrong === 0 && unanswered === 0) {
      secondary += '<button type="button" class="btn btn-outline" data-result-action="reset">' + icon("rotate") + " Recommencer</button>";
    } else {
      secondary += '<button type="button" class="btn btn-outline" data-result-action="reset">' + icon("rotate") + " Recommencer</button>";
    }

    panel.innerHTML =
      '<div class="results-inner">' +
        '<p class="results-eyebrow">Bilan de la série</p>' +
        '<div class="result-ring-wrap ' + ringClass + '">' +
          '<svg class="result-ring" viewBox="0 0 180 180" aria-hidden="true"><circle class="ring-bg" cx="90" cy="90" r="74" pathLength="100"/><circle class="ring-value" cx="90" cy="90" r="74" pathLength="100" stroke-dasharray="' + pct + ' 100"/></svg>' +
          '<div class="result-ring-center"><strong>' + stats.correct + " / " + total + "</strong><span>" + pct + " % de réussite</span></div>" +
        "</div>" +
        '<h2 class="results-title" id="resultsTitle">' + title + "</h2>" +
        '<p class="results-text">' + text + "</p>" +
        '<div class="result-stats">' +
          '<div class="result-stat result-stat--ok"><strong>' + stats.correct + "</strong><span>Bonnes réponses</span></div>" +
          '<div class="result-stat result-stat--ko"><strong>' + stats.wrong + "</strong><span>À revoir</span></div>" +
          '<div class="result-stat result-stat--todo"><strong>' + unanswered + "</strong><span>Non validées</span></div>" +
        "</div>" +
        '<div class="results-actions">' + primary + secondary + '<a href="#/" class="btn btn-soft" data-home-section="cours">' + icon("arrowLeft") + " Retour aux cours</a></div>" +
      "</div>";
  }

  function handleResultsClick(event) {
    var btn = event.target.closest("[data-result-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-result-action");
    if (action === "reset") { openResetDialog(); return; }
    if (action === "errors") {
      var errorIndex = currentQuestions.findIndex(function (q) {
        return state.validated[q.id] === true && !sameSet(state.selection[q.id] || [], q.answers);
      });
      if (errorIndex < 0) return;
      state.revision = false;
      state.view = "quiz";
      state.index = errorIndex;
      saveCurrentCourse();
      navigate(quizHash());
      return;
    }
    if (action === "continue") {
      var nextIndex = currentQuestions.findIndex(function (q) {
        return state.validated[q.id] !== true || !(state.selection[q.id] || []).length;
      });
      if (nextIndex < 0) return;
      state.revision = false;
      state.view = "quiz";
      state.index = nextIndex;
      saveCurrentCourse();
      navigate(quizHash());
      return;
    }
    if (action === "review") {
      state.revision = true;
      state.view = "quiz";
      state.index = 0;
      saveCurrentCourse();
      navigate(quizHash());
    }
  }

  /* ============================================================
     RÉINITIALISATION D'UNE SÉRIE
     ============================================================ */
  function openResetDialog() {
    var course = currentCourse || getCourse(state.courseId);
    var nameEl = $("resetCourseName");
    if (nameEl) nameEl.textContent = course ? course.titreCourt : "ce cours";
    var dialog = $("resetDialog");
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      dialog.returnValue = "";
      dialog.showModal();
    } else if (window.confirm("Effacer vos réponses et recommencer cette série ?")) {
      doResetCourse();
    }
  }

  function doResetCourse() {
    if (!state.courseId) return;
    if (store.courses) delete store.courses[state.courseId];
    store.lastCourseId = null;
    persistStore();
    state.view = "quiz";
    state.index = 0;
    state.revision = false;
    state.selection = {};
    state.validated = {};
    var wasOnResults = window.location.hash.indexOf("/bilan") !== -1;
    if (wasOnResults) {
      navigate(quizHash());
    } else {
      renderQuiz();
      window.scrollTo({ top: 0, behavior: motion() });
    }
    showToast("Série réinitialisée. Bonne révision !");
  }

  /* ============================================================
     ÉVÉNEMENTS
     ============================================================ */
  function handleDocumentClick(event) {
    var skipLink = event.target.closest("a.skip-link");
    if (skipLink) {
      event.preventDefault();
      var mainEl = $("app");
      if (mainEl) mainEl.focus();
      return;
    }
    var sectionLink = event.target.closest("a[data-home-section]");
    if (sectionLink) {
      event.preventDefault();
      var target = sectionLink.getAttribute("data-home-section");
      if (state.view === "home") {
        var el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: motion(), block: "start" });
      } else {
        pendingScrollTarget = target;
        if ((window.location.hash || "#/") === "#/") route();
        else window.location.hash = "#/";
      }
      return;
    }
    var homeLink = event.target.closest('a[href="#/"]');
    if (homeLink && state.view === "home") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: motion() });
    }
  }

  function bindEvents() {
    $("themeToggle").addEventListener("click", toggleTheme);

    $("courseSearch").addEventListener("input", function () {
      state.filters.query = this.value;
      $("clearSearch").hidden = !this.value;
      renderCourses();
    });
    $("clearSearch").addEventListener("click", function () {
      state.filters.query = "";
      $("courseSearch").value = "";
      this.hidden = true;
      renderCourses();
      $("courseSearch").focus();
    });
    $("themeFilters").addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-theme]");
      if (!btn) return;
      state.filters.theme = btn.getAttribute("data-theme");
      renderThemeFilters();
      renderCourses();
    });
    $("resetFiltersBtn").addEventListener("click", function () {
      state.filters.query = "";
      state.filters.theme = "Tous";
      $("courseSearch").value = "";
      $("clearSearch").hidden = true;
      renderThemeFilters();
      renderCourses();
    });

    $("revisionToggle").addEventListener("change", function () { setRevision(this.checked); });

    $("palette").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-index]");
      if (!btn) return;
      goToQuestion(Number(btn.getAttribute("data-index")));
    });

    $("sidebarResetBtn").addEventListener("click", openResetDialog);
    $("resetDialog").addEventListener("close", function () {
      if (this.returnValue === "confirm") doResetCourse();
    });

    $("questionPanel").addEventListener("change", function (event) {
      if (event.target && event.target.matches('input[name="answer"]')) handleOptionChange(event.target);
    });
    $("questionPanel").addEventListener("submit", function (event) {
      if (event.target && event.target.id === "questionForm") {
        event.preventDefault();
        validateCurrent();
      }
    });
    $("questionPanel").addEventListener("click", function (event) {
      var btn = event.target.closest("[data-action]");
      if (!btn) return;
      var action = btn.getAttribute("data-action");
      if (action === "prev") goToQuestion(state.index - 1);
      else if (action === "next") goToQuestion(state.index + 1);
      else if (action === "finish") finishQuiz();
    });

    $("resultsPanel").addEventListener("click", handleResultsClick);
    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("hashchange", route);
  }

  /* ---------- Démarrage ---------- */
  function init() {
    hydrateIcons(document);
    initTheme();
    renderThemeFilters();
    bindEvents();
    route();
  }
  init();

})();
