/* ============ الخطوة أكاديمي · الاتجاه الزجاجي — المنطق ============ */
const LS = "khatwa_d3_v1";
const DEFAULT_STATE = {
  user: null,            // {name, role}
  role: "student",
  accent: "#2f6bd8",
  theme: "light",
  lang: "ar",
  enrolled: ["c1"],      // اشتراكات وهمية
  saved: ["c3"],
  watched: {},           // lessonId -> true
  notes: {},             // lessonId -> string
  ratings: {},           // courseId -> stars
  quiz: null,            // نتيجة الكويز
  notifRead: [],
  wallet: 640,
  points: 275,
  walletTx: null,
  cart: [],
  tickets: [],
  lastRoute: null,
  seenSplash: false
};
let S = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS) || "{}");
    return Object.assign({}, DEFAULT_STATE, raw);
  } catch (e) { return Object.assign({}, DEFAULT_STATE); }
}
function save() {
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {}
}

/* ---------- أدوات ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const money = (n) => `<span class="mono-num">${n}</span> <small>ج.م</small>`;
const priceLabel = (c) => (c.free || c.price === 0 ? `<span class="chip ok">مجاني</span>` : `<span class="price">${money(c.price)}</span>`);
const teacherOf = (id) => DB.teachers.find((t) => t.id === id) || DB.teachers[0];
const courseOf = (id) => DB.courses.find((c) => c.id === id);
const pkgOf = (id) => DB.packages.find((p) => p.id === id);
const isEnrolled = (id) => S.enrolled.includes(id);
const stars = (n) => `<span class="rating">${svg("star", "f")} ${n}</span>`;

function toast(msg, ms = 2000) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), ms);
}

/* bottom sheet */
function sheet(title, html, opts = {}) {
  closeSheet();
  const root = $("#sheet-root");
  const bd = document.createElement("div");
  bd.className = "backdrop";
  const sh = document.createElement("div");
  sh.className = "sheet";
  sh.innerHTML = `<div class="grip"></div>${title ? `<h3>${title}</h3>` : ""}${opts.hint ? `<p class="hint">${opts.hint}</p>` : ""}${html}`;
  root.appendChild(bd);
  root.appendChild(sh);
  requestAnimationFrame(() => { bd.classList.add("show"); sh.classList.add("show"); });
  bd.addEventListener("click", closeSheet);
  return sh;
}
function closeSheet() {
  const root = $("#sheet-root");
  $$(".backdrop,.sheet", root).forEach((n) => {
    n.classList.remove("show");
    setTimeout(() => n.remove(), 340);
  });
}

/* ---------- أيقونات ---------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M19 18v3H6.5"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c.6-3.4 3.1-5.2 6.2-5.2s5.6 1.8 6.2 5.2"/><path d="M16.5 5.2a3 3 0 0 1 0 5.6"/><path d="M18 14.9c2 .7 3.2 2.4 3.5 5.1"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  bag: '<path d="M5 8h14l-1.2 12.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21c.7-4 3.8-6 7.5-6s6.8 2 7.5 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6"/><path d="M10.5 20a2 2 0 0 0 3 0"/>',
  back: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  chev: '<path d="m6 9.5 6 6 6-6"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  star: '<path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/>',
  bookmark: '<path d="M6.5 4h11v17l-5.5-4-5.5 4z"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="3.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.2"/>',
  settings: '<circle cx="12" cy="12" r="3.1"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
  support: '<path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"/><rect x="2.8" y="12.5" width="4" height="6.5" rx="2"/><rect x="17.2" y="12.5" width="4" height="6.5" rx="2"/><path d="M19.5 19a4 4 0 0 1-4 3h-2"/>',
  logout: '<path d="M15 5.5H6.5A2.5 2.5 0 0 0 4 8v8a2.5 2.5 0 0 0 2.5 2.5H15"/><path d="m12.5 8.5 3.5 3.5-3.5 3.5"/><path d="M16 12H8"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 3c0 4.8-7.5 9.4-7.5 9.4z"/>',
  stethoscope: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="10" r="2"/>',
  atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6.2L5.2 18a2.4 2.4 0 0 0 2.1 3.5h9.4a2.4 2.4 0 0 0 2.1-3.5L14 9.2V3"/>',
  code: '<path d="m9 7-5 5 5 5"/><path d="m15 7 5 5-5 5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.5 2.3 3.8 5.2 3.8 8.5S14.5 18.2 12 20.5c-2.5-2.3-3.8-5.2-3.8-8.5S9.5 5.8 12 3.5z"/>',
  spark: '<path d="m12 3 1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7z"/>',
  dna: '<path d="M7 3c0 5 10 5 10 10s-10 5-10 8"/><path d="M17 3c0 5-10 5-10 10s10 5 10 8"/>',
  shirt: '<path d="m8 3 4 2 4-2 5 4-3 3v10H6V10L3 7z"/>',
  tool: '<path d="M14.5 3.5a4.5 4.5 0 0 0 5.8 5.8L9.8 20.3a2.6 2.6 0 0 1-3.7-3.7z"/><path d="M4 4l4 4"/>',
  gift: '<rect x="3.5" y="9" width="17" height="11" rx="2.5"/><path d="M3.5 13h17"/><path d="M12 9v11"/><path d="M12 9C9 9 7.5 7.8 7.5 6a2 2 0 0 1 4-.4c.3.9.5 2.2.5 3.4zM12 9c3 0 4.5-1.2 4.5-3a2 2 0 0 0-4-.4c-.3.9-.5 2.2-.5 3.4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".9" fill="currentColor"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  refresh: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4 7.5 8 5.5 8-5.5"/>',
  eye: '<path d="M2.8 12S6.2 6 12 6s9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z"/><circle cx="12" cy="12" r="2.6"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m14.5 5.5 4 4"/>'
};
function svg(name, cls) {
  return `<svg class="${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
}

/* ---------- الترويسة والتاب بار ---------- */
const NAV = [
  { r: "home", label: "الرئيسية", ic: "home" },
  { r: "courses", label: "الكورسات", ic: "book" },
  { r: "ask", label: "خطوة AI", ic: "spark", center: true },
  { r: "store", label: "المتجر", ic: "bag" },
  { r: "account", label: "حسابي", ic: "user" }
];
const TITLES = {
  home: ["الرئيسية", "أهلاً " + ""],
  courses: ["الكورسات", "كل التخصصات"],
  course: ["تفاصيل الكورس", "الكورسات"],
  lesson: ["مشغل الدرس", "الكورسات"],
  quiz: ["الكويز", "التقييم"],
  teachers: ["المحاضرين", "فريق الخطوة"],
  teacher: ["صفحة المحاضر", "المحاضرين"],
  packages: ["الباقات والعروض", "وفّر أكتر"],
  store: ["المتجر", "كتب ومذكرات"],
  account: ["حسابي", "بياناتك وإعداداتك"],
  "my-courses": ["كورساتي", "حسابي"],
  saved: ["المحفوظات", "حسابي"],
  notifications: ["الإشعارات", "حسابي"],
  wallet: ["المحفظة", "حسابي"],
  settings: ["الإعدادات", "حسابي"],
  support: ["الدعم", "مساعدة"],
  admin: ["لوحة التحكم", "نسخة تجريبية"],
  auth: ["تسجيل الدخول", "الخطوة أكاديمي"],
  ask: ["مساعد خطوة", "اسأل أي حاجة"]
};

function currentRoute() {
  const h = (location.hash || "#/home").replace(/^#\/?/, "");
  const [name, ...rest] = h.split("/");
  return { name: name || "home", arg: rest.join("/") };
}

function renderChrome() {
  const app = $("#app");
  const { name } = currentRoute();
  const meta = TITLES[name] || ["الخطوة أكاديمي", "منصة تعليمية"];
  let ctx = meta[1];
  if (name === "course") { const c = courseOf(currentRoute().arg); if (c) ctx = "الكورسات › " + c.title; }
  if (name === "lesson") { const c = courseOf(currentRoute().arg.split("/")[0]); if (c) ctx = c.title; }
  if (name === "teacher") { const t = teacherOf(currentRoute().arg); if (t) ctx = "المحاضرين › " + t.name; }
  if (name === "home" && S.user) ctx = `${S.user.role === "student" ? "طالب" : S.user.role === "parent" ? "ولي أمر" : "محاضر"} · ${S.user.name}`;

  const isAuth = name === "auth";
  const showBack = ["course", "lesson", "quiz", "teacher", "my-courses", "saved", "notifications", "wallet", "settings", "support", "admin", "packages"].includes(name);
  const unread = DB.notifications.filter((n) => !S.notifRead.includes(n.id)).length;

  app.innerHTML = `
    <header class="appbar">
      ${showBack ? `<button class="iconbtn" data-act="back" aria-label="رجوع">${svg("back")}</button>`
                 : `<div class="brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>`}
      <div class="titles">
        <div class="ttl">${esc(meta[0])}</div>
        <div class="ctx">${esc(ctx)}</div>
      </div>
      <div class="spacer"></div>
      ${isAuth ? "" : `<button class="iconbtn" data-act="search" aria-label="بحث">${svg("search")}</button>
      <button class="iconbtn bell" data-act="notif" aria-label="الإشعارات">${svg("bell")}${unread ? '<i class="dot"></i>' : ""}</button>`}
    </header>
    <main id="view" class="view"></main>
    ${isAuth ? "" : `<nav class="tabbar" id="tabbar">
      ${NAV.map((n) => `<a href="#/${n.r === "ask" ? "ask" : n.r}" class="${name === n.r ? "active" : ""} ${n.center ? "center" : ""}">
        ${n.center ? `<span class="orb">${svg(n.ic)}</span>` : svg(n.ic)}
        <span>${n.label}</span></a>`).join("")}
    </nav>`}`;
}

function paint(html) {
  renderChrome();
  const view = $("#view");
  view.innerHTML = html;
  wireCommon();
  window.scrollTo({ top: 0 });
  S.lastRoute = location.hash || "#/home";
  save();
}

function wireCommon() {
  $$("[data-act]").forEach((b) => {
    const act = b.dataset.act;
    b.addEventListener("click", (e) => {
      e.preventDefault();
      if (act === "back") history.length > 1 ? history.back() : (location.hash = "#/home");
      else if (act === "search") openSearch();
      else if (act === "notif") location.hash = "#/notifications";
      else if (b.dataset.href) location.hash = b.dataset.href;
    });
  });
  $$("[data-href]").forEach((b) => {
    if (b.dataset.act) return;
    b.addEventListener("click", () => (location.hash = b.dataset.href));
  });
}

function openSearch() {
  const sh = sheet("ابحث في المنصة", `
    <div class="searchbox">${svg("search")}<input id="q" placeholder="اكتب اسم كورس أو محاضر…" autocomplete="off"></div>
    <div id="qres" style="margin-top:12px"></div>`, { hint: "بحث فوري في الكورسات والمحاضرين والباقات." });
  const q = $("#q", sh), res = $("#qres", sh);
  const run = () => {
    const v = q.value.trim();
    if (!v) { res.innerHTML = `<p class="note">مثال: فيزياء، تمريض، بايثون.</p>`; return; }
    const cs = DB.courses.filter((c) => c.title.includes(v));
    const ts = DB.teachers.filter((t) => t.name.includes(v) || t.subject.includes(v));
    res.innerHTML = (cs.length || ts.length)
      ? `<div class="stack">${cs.map((c) => `<div class="lrow" data-href="#/course/${c.id}"><div class="ic">${svg(c.icon)}</div><div class="t"><b>${esc(c.title)}</b><span>كورس · ${esc(c.cat)}</span></div><span class="go">${svg("next")}</span></div>`).join("")}
        ${ts.map((t) => `<div class="lrow" data-href="#/teacher/${t.id}"><div class="ic">${svg("user")}</div><div class="t"><b>${esc(t.name)}</b><span>محاضر · ${esc(t.subject)}</span></div><span class="go">${svg("next")}</span></div>`).join("")}</div>`
      : `<p class="note">مفيش نتائج لـ «${esc(v)}».</p>`;
    $$("[data-href]", res).forEach((r) => r.addEventListener("click", () => { closeSheet(); location.hash = r.dataset.href; }));
  };
  q.addEventListener("input", run);
  setTimeout(() => q.focus(), 260);
}

/* ---------- التمرير: إخفاء التاب بار ---------- */
let lastY = 0;
window.addEventListener("scroll", () => {
  const bar = $("#tabbar");
  if (!bar) return;
  const y = window.scrollY;
  if (y > lastY + 8 && y > 80) bar.classList.add("down");
  else if (y < lastY - 8 || y <= 60) bar.classList.remove("down");
  lastY = y;
}, { passive: true });

/* ---------- الثيم ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = S.theme;
  document.documentElement.style.setProperty("--accent", S.accent);
  document.documentElement.style.setProperty("--accent-2", shade(S.accent, 34));
  document.documentElement.style.setProperty("--accent-soft", hexA(S.accent, 0.13));
  document.documentElement.lang = S.lang === "en" ? "en" : "ar";
  document.documentElement.dir = S.lang === "en" ? "ltr" : "rtl";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", S.theme === "dark" ? "#0a0d14" : "#eef1f8");
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 255) + amt);
  const g = Math.min(255, ((n >> 8) & 255) + amt);
  const b = Math.min(255, (n & 255) + amt);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/* ---------- الراوتر ---------- */
const ROUTES = {
  home: () => screenHome(),
  courses: (a) => screenCourses(a),
  course: (a) => screenCourse(a),
  lesson: (a) => screenLesson(a),
  quiz: (a) => screenQuiz(a),
  teachers: () => screenTeachers(),
  teacher: (a) => screenTeacher(a),
  packages: () => screenPackages(),
  store: () => screenStore(),
  account: () => screenAccount(),
  "my-courses": () => screenMyCourses(),
  saved: () => screenSaved(),
  notifications: () => screenNotifications(),
  wallet: () => screenWallet(),
  settings: () => screenSettings(),
  support: () => screenSupport(),
  admin: () => screenAdmin(),
  auth: () => screenAuth(),
  ask: () => screenAsk()
};

function route() {
  const { name, arg } = currentRoute();
  if (!S.user && name !== "auth") { location.replace("#/auth"); return; }
  const fn = ROUTES[name] || ROUTES.home;
  try { paint(fn(arg)); const w = (typeof WIRE !== "undefined") && WIRE[name]; if (w) w(arg); } catch (err) { paint(`<div class="empty">${svg("info")}<p>حصل خطأ في العرض. جرّب ترجع للرئيسية.</p><button class="btn sm soft" data-href="#/home">الرئيسية</button></div>`); console.error(err); }
}

window.addEventListener("hashchange", route);

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  if (!S.user && new URLSearchParams(location.search).has("demo")) { S.user = { name: "أحمد محمود", role: "student", phone: "01012345678", stage: "الثالث الثانوي" }; save(); }
  // splash
  const sp = $("#splash");
  if (new URLSearchParams(location.search).has("nosplash") && sp) sp.remove();
  if (new URLSearchParams(location.search).has("still")) { const st = document.createElement("style"); st.textContent = "*{animation:none!important;transition:none!important}"; document.head.appendChild(st); }
  if (sp && !new URLSearchParams(location.search).has("splash")) setTimeout(() => { sp.classList.add("hide"); setTimeout(() => sp.remove(), 600); }, 1150);
  if (!location.hash) location.hash = S.user ? "#/home" : "#/auth";
  route();
});
