/* ============ الشاشات (٣): الحساب، المحفظة، الإعدادات، الدعم، الأدمن، المساعد ============ */

function screenAccount() {
  const u = S.user || { name: "أحمد محمود", role: "student" };
  const roleLabel = u.role === "student" ? "طالب · الثالث الثانوي" : u.role === "parent" ? "ولي أمر" : "محاضر";
  const rows = [
    ["my-courses", "كورساتي", S.enrolled.length + " كورس", "book"],
    ["saved", "المحفوظات", S.saved.length + " عنصر", "bookmark"],
    ["notifications", "الإشعارات", DB.notifications.filter((n) => !S.notifRead.includes(n.id)).length + " جديد", "bell"],
    ["wallet", "المحفظة", S.wallet + " ج.م", "wallet"],
    ["packages", "الباقات والعروض", "٣ باقات", "layers"],
    ["settings", "الإعدادات", "اللون · الدارك · اللغة", "settings"],
    ["support", "الدعم والمساعدة", "بنرد في أقل من ساعة", "support"],
    ["admin", "لوحة التحكم", "نسخة تجريبية", "grid"]
  ];
  return `
  <div class="view">
    <div class="profile">
      <div class="pat"></div>
      <div class="row">
        <div class="av lg">${esc(u.name.charAt(0))}</div>
        <div class="grow"><div class="nm">${esc(u.name)}</div><div class="rl">${roleLabel}</div>
          <div class="row" style="gap:5px;margin-top:6px"><span class="chip accent">${svg("spark")} ${S.points} خطوة</span><span class="chip">${svg("star")} مستوى ٣</span></div>
        </div>
        <button class="iconbtn" id="editProfile">${svg("edit")}</button>
      </div>
      <div class="quick">
        <div class="q"><b>${S.enrolled.length}</b><span>كورس</span></div>
        <div class="q"><b>${Object.keys(S.watched).length}</b><span>درس</span></div>
        <div class="q"><b>${S.wallet}</b><span>رصيد ج.م</span></div>
      </div>
    </div>

    <div class="stack" style="margin-top:14px">
      ${rows.map(([r, t, s, ic]) => `<div class="lrow" data-href="#/${r}">
        <div class="ic">${svg(ic)}</div><div class="t"><b>${t}</b><span>${s}</span></div><span class="go">${svg("next")}</span></div>`).join("")}
      <button class="lrow" id="logoutBtn" style="width:100%;text-align:start">
        <div class="ic" style="background:rgba(217,75,87,.12)">${svg("logout")}</div>
        <div class="t"><b>تسجيل الخروج</b><span>هترجع لشاشة الدخول</span></div><span class="go">${svg("next")}</span></button>
    </div>
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"><span>الإصدار 0.3 · نسخة تجريبية</span></div>
  </div>`;
}
function wireAccount() {
  const e = $("#editProfile");
  if (e) e.addEventListener("click", () => {
    const sh = sheet("تعديل البروفايل", `<div class="stack">
      <div class="field"><label>الاسم</label><input id="pName" value="${esc((S.user && S.user.name) || "")}"></div>
      <div class="field"><label>الموبايل</label><input id="pPhone" value="${esc((S.user && S.user.phone) || "")}" inputmode="tel"></div>
      <div class="field"><label>المرحلة</label><input id="pStage" value="${esc((S.user && S.user.stage) || "")}"></div></div>
      <button class="btn primary block" style="margin-top:14px" id="saveProfile">حفظ</button>`);
    $("#saveProfile", sh).addEventListener("click", () => {
      S.user = Object.assign({}, S.user, { name: $("#pName", sh).value, phone: $("#pPhone", sh).value, stage: $("#pStage", sh).value });
      save(); closeSheet(); toast("تم حفظ البيانات"); paint(screenAccount()); wireAccount();
    });
  });
  const l = $("#logoutBtn");
  if (l) l.addEventListener("click", () => {
    S.user = null; save(); toast("تم تسجيل الخروج"); location.hash = "#/auth";
  });
}

function screenMyCourses() {
  const list = DB.courses.filter((c) => isEnrolled(c.id));
  return `
  <div class="view">
    <div class="row between" style="margin-bottom:12px"><p class="sub">${list.length} كورس مفتوح ليك</p>
      <a class="chip accent" href="#/courses">أضف كورس ${svg("plus")}</a></div>
    ${list.length ? `<div class="stack">${list.map((c) => {
      const chs = chaptersFor(c);
      const all = chs.flatMap((x) => x.lessons);
      const done = all.filter((l) => S.watched[l.id]).length;
      const pct = Math.round((done / all.length) * 100);
      const next = all.find((l) => !S.watched[l.id]) || all[0];
      return `<div class="card tap" data-href="#/course/${c.id}">
        <div class="row" style="align-items:flex-start">
          <div style="width:104px;flex:0 0 104px">${artHTML(c, { tag: false, bm: false })}</div>
          <div class="grow"><h3 style="margin:0 0 3px;font-size:13.5px;font-weight:700">${esc(c.title)}</h3>
            <p class="note" style="margin:0">${esc(teacherOf(c.teacher).name)}</p>
            <div class="bar" style="height:5px;border-radius:99px;background:rgba(23,26,36,.1);overflow:hidden;margin-top:9px">
              <i style="display:block;height:100%;width:${pct}%;background:linear-gradient(90deg,var(--accent),var(--accent-2))"></i></div>
            <div class="row between" style="margin-top:6px"><span class="note">${done}/${all.length} درس · ${pct}٪</span>
              <a class="chip accent" href="#/lesson/${c.id}/${next.id}">${svg("play")} كمّل</a></div>
          </div>
        </div>
      </div>`;
    }).join("")}</div>` : `<div class="empty">${svg("book")}<p>لسه مشتركت في كورس. اتفرج على الكورسات وابدأ.</p>
      <a class="btn primary" href="#/courses">اتفرج على الكورسات</a></div>`}
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}

function screenSaved() {
  const list = DB.courses.filter((c) => S.saved.includes(c.id));
  return `
  <div class="view">
    <p class="sub" style="margin-bottom:12px">${list.length} كورس محفوظ عندك.</p>
    ${list.length ? `<div class="grid2">${list.map(gcard).join("")}</div>`
      : `<div class="empty">${svg("bookmark")}<p>مفيش حاجة محفوظة. دوس على العلامة في أي كورس.</p><a class="btn primary" href="#/courses">الكورسات</a></div>`}
  </div>`;
}

function screenNotifications() {
  return `
  <div class="view">
    <div class="row between" style="margin-bottom:12px"><p class="sub">${DB.notifications.length} إشعارات</p>
      <button class="chip" id="readAll">${svg("check")} تعليم الكل كمقروء</button></div>
    <div class="stack">
      ${DB.notifications.map((n) => {
        const read = S.notifRead.includes(n.id) || n.read;
        return `<div class="card ${read ? "" : "solid"}" data-nid="${n.id}">
          <div class="row" style="align-items:flex-start">
            <div class="ic" style="width:38px;height:38px;border-radius:13px;display:grid;place-items:center;background:var(--accent-soft);flex:0 0 38px">${svg(n.ic)}</div>
            <div class="grow"><div class="row between"><b style="font-size:13px">${esc(n.t)}</b>${read ? "" : `<span class="chip accent">جديد</span>`}</div>
              <p class="note" style="margin:4px 0 0;line-height:1.6">${esc(n.b)}</p>
              <span class="note" style="opacity:.8">${esc(n.time)}</span></div>
          </div>
        </div>`;
      }).join("")}
    </div>
  </div>`;
}
function wireNotifications() {
  $$("[data-nid]").forEach((c) => c.addEventListener("click", () => {
    const id = c.dataset.nid;
    if (!S.notifRead.includes(id)) S.notifRead.push(id);
    save(); paint(screenNotifications()); wireNotifications();
  }));
  const ra = $("#readAll");
  if (ra) ra.addEventListener("click", () => { S.notifRead = DB.notifications.map((n) => n.id); save(); toast("تم تعليم الكل كمقروء"); paint(screenNotifications()); wireNotifications(); });
}

function screenWallet() {
  const tx = S.walletTx || DB.walletTx;
  return `
  <div class="view">
    <div class="hero" style="background:linear-gradient(145deg,var(--accent),var(--accent-2))">
      <p style="opacity:.85;font-size:12px;margin:0">رصيد المحفظة</p>
      <h1 style="font-size:30px;margin:4px 0 0">${money(S.wallet)}</h1>
      <div class="row" style="gap:8px;margin-top:14px">
        <button class="btn sm" id="chargeBtn" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.3)">${svg("plus")} شحن</button>
        <button class="btn sm" id="withdrawBtn" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.3)">تحويل</button>
      </div>
    </div>
    <div class="sec"><h2>الحركات</h2><span class="note">آخر ٤ حركات</span></div>
    <div class="stack">
      ${tx.map((t) => `<div class="lrow">
        <div class="ic" style="${t.amount > 0 ? "background:var(--ok-soft)" : ""}">${svg(t.ic)}</div>
        <div class="t"><b>${esc(t.t)}</b><span>${esc(t.time)}</span></div>
        <b style="font-size:13px;color:${t.amount > 0 ? "var(--ok)" : "var(--ink)"}">${t.amount > 0 ? "+" : ""}${t.amount} ج.م</b></div>`).join("")}
    </div>
    <div class="pill-note" style="margin-top:14px">${svg("info")}<span>المحفظة تجريبية: الشحن والدفع وهمي ومش متصل بأي بوابة دفع حقيقية.</span></div>
  </div>`;
}
function wireWallet() {
  const c = $("#chargeBtn");
  if (c) c.addEventListener("click", () => {
    const sh = sheet("شحن المحفظة", `<p class="hint">اختار المبلغ (تجريبي — مفيش دفع حقيقي).</p>
      <div class="row" style="gap:8px">${[100, 300, 500].map((v) => `<button class="btn grow" data-amt="${v}">${v} ج.م</button>`).join("")}</div>`);
    $$("[data-amt]", sh).forEach((b) => b.addEventListener("click", () => {
      const v = +b.dataset.amt; S.wallet += v;
      S.walletTx = [{ id: "w" + Date.now(), t: "شحن المحفظة", amount: v, time: "النهاردة", ic: "plus" }].concat(S.walletTx || DB.walletTx);
      save(); closeSheet(); toast("تم شحن " + v + " ج.م"); paint(screenWallet()); wireWallet();
    }));
  });
  const w = $("#withdrawBtn");
  if (w) w.addEventListener("click", () => toast("التحويل قريبًا"));
}

const ACCENTS = [
  ["#2f6bd8", "كوبالت"], ["#0f9d76", "أخضر"], ["#7b5cf0", "بنفسجي"], ["#e0567a", "وردي"],
  ["#f0932b", "برتقالي"], ["#16a3b8", "تركواز"], ["#475569", "جرافيت"], ["#b8892b", "ذهبي"]
];
function screenSettings() {
  return `
  <div class="view">
    <div class="card">
      <b style="font-size:13px">لون الأكسنت</b>
      <p class="note" style="margin:4px 0 12px">بيتغير في كل المنصة فورًا.</p>
      <div class="swatches">
        ${ACCENTS.map(([hex, nm]) => `<button class="sw ${S.accent === hex ? "on" : ""}" data-accent="${hex}" style="background:linear-gradient(140deg,${hex},${shade(hex, 40)})" aria-label="${nm}"></button>`).join("")}
      </div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="row between"><div><b style="font-size:13px">الوضع الليلي</b><p class="note" style="margin:3px 0 0">دارك مود بزجاج خفيف</p></div>
        <button class="switch ${S.theme === "dark" ? "on" : ""}" id="themeSw"><i></i></button></div>
      <div class="divider"></div>
      <div class="row between"><div><b style="font-size:13px">اللغة</b><p class="note" style="margin:3px 0 0">${S.lang === "ar" ? "العربية (RTL)" : "English (LTR)"}</p></div>
        <div class="seg" style="width:126px">
          <button class="${S.lang === "ar" ? "on" : ""}" data-lang="ar">عربي</button>
          <button class="${S.lang === "en" ? "on" : ""}" data-lang="en">EN</button>
        </div></div>
      <div class="divider"></div>
      <div class="row between"><div><b style="font-size:13px">العملة</b><p class="note" style="margin:3px 0 0">الجنيه المصري — ج.م</p></div>
        <span class="chip">ج.م</span></div>
    </div>

    <div class="card" style="margin-top:12px">
      <b style="font-size:13px">عن النسخة</b>
      <p class="note" style="margin:6px 0 0;line-height:1.7">اتجاه التصميم الثالث (زجاجي حديث) — نسخة تجريبية ببيانات وهمية، من غير باك اند ولا دفع.</p>
      <div class="divider"></div>
      <button class="btn ghost block" id="resetBtn">${svg("refresh")} إعادة ضبط البيانات</button>
    </div>
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}
function wireSettings() {
  $$("[data-accent]").forEach((b) => b.addEventListener("click", () => {
    S.accent = b.dataset.accent; save(); applyTheme(); paint(screenSettings()); wireSettings(); toast("اتغير لون المنصة");
  }));
  $("#themeSw").addEventListener("click", () => {
    S.theme = S.theme === "dark" ? "light" : "dark"; save(); applyTheme(); paint(screenSettings()); wireSettings();
  });
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.lang === "en") {
      sheet("الواجهة الإنجليزية", `<p class="hint">الترجمة الكاملة للواجهة لسه مش جاهزة في النسخة التجريبية دي — المحتوى كله عربي دلوقتي. هنضيف الإنجليزية مع أول إصدار كامل.</p>
        <button class="btn primary block" id="okEn">تمام</button>`);
      const ok = $("#okEn"); if (ok) ok.addEventListener("click", closeSheet);
      return;
    }
    S.lang = "ar"; save(); applyTheme(); paint(screenSettings()); wireSettings();
    toast("الواجهة بالعربي");
  }));
  $("#resetBtn").addEventListener("click", () => {
    const sh = sheet("إعادة الضبط", `<p class="hint">هيتمسح كل حاجة محفوظة على الجهاز (الاشتراكات، الملاحظات، التقييمات).</p>
      <button class="btn primary block" id="okReset">تأكيد</button><button class="btn ghost block" style="margin-top:8px" id="noReset">إلغاء</button>`);
    $("#noReset", sh).addEventListener("click", closeSheet);
    $("#okReset", sh).addEventListener("click", () => { localStorage.removeItem(LS); S = Object.assign({}, DEFAULT_STATE); save(); applyTheme(); closeSheet(); location.hash = "#/auth"; location.reload(); });
  });
}

function screenSupport() {
  const faqs = [
    ["إزاي أشترك في كورس؟", "افتح صفحة الكورس ودوس «اشترك في الكورس»، وبعد التأكيد بتفتح كل الفصول."],
    ["الدرس مش بيفتح معايا", "اتأكد إنك مشترك في الكورس، وجرّب تحدّث الصفحة. لو لسه، ابعت تذكرة."],
    ["المحفظة بتشتغل إزاي؟", "رصيد تجريبي في النسخة دي — الشحن والدفع وهمي مش حقيقي."],
    ["في شهادة بعد الكورس؟", "شهادة الإتمام بتظهر بعد ١٠٠٪ من دروس الكورس — قريبًا."]
  ];
  return `
  <div class="view">
    <div class="hero" style="background:linear-gradient(145deg,var(--accent),var(--accent-2))">
      <h1>إحنا معاك</h1><p>الدعم بيرد في أقل من ساعة من ٩ص لـ ١١م.</p>
      <div class="row" style="gap:8px;margin-top:12px">
        <button class="btn sm" id="waBtn" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.3)">واتساب الدعم</button>
        <button class="btn sm" id="callBtn" style="background:rgba(255,255,255,.2);color:#fff;border-color:rgba(255,255,255,.3)">اتصال</button>
      </div>
    </div>

    <div class="sec"><h2>أسئلة متكررة</h2></div>
    <div class="stack">
      ${faqs.map(([q, a], i) => `<div class="card">
        <button class="row between" data-faq="${i}" style="width:100%"><b style="font-size:13px;text-align:start">${esc(q)}</b><span class="chev">${svg("chev")}</span></button>
        <p class="note" data-fa="${i}" style="display:none;margin:9px 0 0;line-height:1.7">${esc(a)}</p></div>`).join("")}
    </div>

    <div class="sec"><h2>ابعت تذكرة</h2></div>
    <div class="card">
      <div class="stack">
        <div class="field"><label>الموضوع</label><input id="tkSubject" placeholder="مثال: مشكلة في فيديو"></div>
        <div class="field"><label>التفاصيل</label><textarea id="tkBody" placeholder="اكتب المشكلة بالتفصيل…"></textarea></div>
      </div>
      <button class="btn primary block" style="margin-top:12px" id="sendTicket">إرسال التذكرة</button>
    </div>
  </div>`;
}
function wireSupport() {
  $$("[data-faq]").forEach((b) => b.addEventListener("click", () => {
    const p = $(`[data-fa="${b.dataset.faq}"]`);
    p.style.display = p.style.display === "none" ? "block" : "none";
  }));
  $("#waBtn").addEventListener("click", () => toast("رقم الدعم قريبًا"));
  $("#callBtn").addEventListener("click", () => toast("رقم الدعم قريبًا"));
  $("#sendTicket").addEventListener("click", () => {
    const s = $("#tkSubject").value.trim();
    if (!s) { toast("اكتب موضوع التذكرة الأول"); return; }
    S.tickets = (S.tickets || []).concat([{ s, at: Date.now() }]); save();
    $("#tkSubject").value = ""; $("#tkBody").value = "";
    toast("تم إرسال التذكرة ✓ رقم #" + (1000 + S.tickets.length));
  });
}

function screenAdmin() {
  const bars = [38, 54, 42, 68, 60, 78, 66];
  return `
  <div class="view">
    <div class="row between" style="margin-bottom:12px">
      <div><h1 class="large" style="font-size:20px;margin:0">لوحة تحكم خفيفة</h1><p class="note">بيانات وهمية للعرض</p></div>
      <span class="chip accent">أدمن</span>
    </div>
    <div class="kpi">
      <div class="k"><span>الطلاب النشطين</span><b class="mono-num">1,248</b><i>+ ٦٪ هذا الشهر</i></div>
      <div class="k"><span>الاشتراكات</span><b class="mono-num">312</b><i>+ ١٨ اليوم</i></div>
      <div class="k"><span>الإيرادات</span><b class="mono-num">86,400</b><i>ج.م · ديسمبر</i></div>
      <div class="k"><span>نسبة الإكمال</span><b class="mono-num">72٪</b><i>+ ٤٪</i></div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="row between"><b style="font-size:13px">إيرادات آخر ٧ أيام</b><span class="chip ok">+ ١٢٪</span></div>
      <div class="bars">${bars.map((h, i) => `<div style="height:${h}%" title="يوم ${i + 1}"></div>`).join("")}</div>
      <div class="row between" style="margin-top:6px">${["س", "ح", "ن", "ث", "ر", "خ", "ج"].map((d) => `<span class="note" style="flex:1;text-align:center">${d}</span>`).join("")}</div>
    </div>

    <div class="card" style="margin-top:12px">
      <div class="row between" style="margin-bottom:6px"><b style="font-size:13px">أحدث الطلاب</b><button class="chip" id="admAll">الكل</button></div>
      <table class="tbl">
        <thead><tr><th>الطالب</th><th>الكورس</th><th>الحالة</th></tr></thead>
        <tbody>
          ${[["منة عادل", "التشريح", "مشترك"], ["يوسف سامي", "الفيزياء", "مشترك"], ["سارة خالد", "بايثون", "تجربة"], ["عمر حسن", "الكيمياء", "مشترك"], ["نور محمود", "التمريض", "تجربة"]]
            .map(([n, c, st]) => `<tr><td>${n}</td><td>${c}</td><td><span class="chip ${st === "مشترك" ? "ok" : ""}">${st}</span></td></tr>`).join("")}
        </tbody>
      </table>
    </div>

    <div class="stack" style="margin-top:12px">
      ${[["أضف كورس", "book"], ["أضف محاضر", "user"], ["أرسل إشعار", "bell"]].map(([t, ic]) => `<button class="lrow" data-adm="${t}" style="width:100%;text-align:start">
        <div class="ic">${svg(ic)}</div><div class="t"><b>${t}</b><span>إجراء تجريبي</span></div><span class="go">${svg("next")}</span></button>`).join("")}
    </div>
  </div>`;
}
function wireAdmin() {
  $$("[data-adm]").forEach((b) => b.addEventListener("click", () => toast("الإجراء ده في النسخة الكاملة — قريبًا")));
  const a = $("#admAll");
  if (a) a.addEventListener("click", () => toast("قائمة الطلاب الكاملة قريبًا"));
}

/* ---------- مساعد خطوة (AI وهمي) ---------- */
let askMsgs = [{ me: false, t: "أهلاً! أنا مساعد خطوة. اسألني عن أي درس أو كورس وأنا ألخّصه ليك." }];
function screenAsk() {
  return `
  <div class="view" style="display:flex;flex-direction:column;min-height:calc(100vh - 150px)">
    <div class="card solid" style="display:flex;align-items:center;gap:10px">
      <div class="av sm" style="background:linear-gradient(140deg,var(--accent),var(--accent-2))">${svg("spark")}</div>
      <div class="grow"><b style="font-size:13px">مساعد خطوة</b><div class="note">نسخة تجريبية · ردود جاهزة</div></div>
      <span class="chip ok">متصل</span>
    </div>
    <div class="stack" id="chat" style="margin-top:12px">
      ${askMsgs.map((m) => `<div class="card ${m.me ? "" : "solid"}" style="align-self:${m.me ? "flex-end" : "flex-start"};max-width:86%;background:${m.me ? "var(--accent)" : "var(--glass-2)"};color:${m.me ? "#fff" : "var(--ink)"};border-color:${m.me ? "transparent" : "var(--stroke)"}">
        <p style="margin:0;font-size:12.5px;line-height:1.7">${esc(m.t)}</p></div>`).join("")}
    </div>
    <div class="row" style="gap:8px;margin-top:auto;padding-top:14px">
      <div class="searchbox grow" style="flex:1">${svg("spark")}<input id="askIn" placeholder="اسأل عن درس، كورس، أو خطة مذاكرة…"></div>
      <button class="btn primary" id="askSend" style="width:54px;padding:0">${svg("arrow")}</button>
    </div>
    <div class="row wrap" style="gap:6px;margin-top:8px">
      ${["لخّصلي درس الجهاز الدوري", "اعملي خطة مذاكرة أسبوع", "إيه الفرق بين الشريان والوريد؟"].map((s) => `<button class="chip" data-ask="${esc(s)}">${esc(s)}</button>`).join("")}
    </div>
  </div>`;
}
function wireAsk() {
  const send = (txt) => {
    if (!txt.trim()) return;
    askMsgs.push({ me: true, t: txt });
    const replies = [
      "خلاصة سريعة: الدرس بيتكلم عن تركيب القلب ووظايفه، وأهم ٣ نقاط هي الغشاء المحيط، الحجرات الأربعة، واتجاه سريان الدم. تحب أعملك كويز قصير؟",
      "خطة مقترحة: ٤ أيام × ٤٥ دقيقة — يوم للتشريح، يوم للفيزياء، يوم كويزات، ويوم مراجعة. أقدر أحفظها في ملاحظاتك.",
      "الفرق ببساطة: الشريان بيخرج من القلب بجدار سميك وضغط عالي، والوريد بيرجع للقلب بصمامات وجدار أرق."
    ];
    const r = replies[Math.floor(Math.random() * replies.length)];
    askMsgs.push({ me: false, t: r });
    paint(screenAsk()); wireAsk();
    setTimeout(() => { const c = $("#chat"); if (c) c.lastElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 60);
  };
  const inp = $("#askIn");
  $("#askSend").addEventListener("click", () => send(inp.value));
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") send(inp.value); });
  $$("[data-ask]").forEach((b) => b.addEventListener("click", () => send(b.dataset.ask)));
}

/* ---------- ربط الشاشات ---------- */
const WIRE = {
  auth: wireAuth,
  courses: wireCourses,
  course: wireCourse,
  lesson: wireLesson,
  quiz: wireQuiz,
  teachers: wireTeachers,
  teacher: wireTeacher,
  packages: wirePackages,
  store: wireStore,
  account: wireAccount,
  notifications: wireNotifications,
  wallet: wireWallet,
  settings: wireSettings,
  support: wireSupport,
  admin: wireAdmin,
  ask: wireAsk,
  "my-courses": () => wireSave(),
  saved: () => wireSave()
};
