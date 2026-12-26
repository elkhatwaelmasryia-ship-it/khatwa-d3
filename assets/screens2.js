/* ============ الشاشات (٢): الكويز، المحاضرين، الباقات، المتجر ============ */

let quizState = null;
function screenQuiz(cid) {
  const c = courseOf(cid) || DB.courses[0];
  if (!quizState || quizState.course !== c.id) quizState = { course: c.id, i: 0, answers: {}, done: false, score: 0 };
  const qs = DB.quiz.questions;
  if (quizState.done) return quizResult(c, qs);
  const q = qs[quizState.i];
  const chosen = quizState.answers[quizState.i];
  return `
  <div class="view">
    <div class="row between" style="margin-bottom:10px">
      <div><h1 class="large" style="font-size:19px;margin:0">${esc(DB.quiz.title)}</h1>
        <p class="note" style="margin-top:3px">${esc(c.title)}</p></div>
      <span class="chip accent">السؤال ${quizState.i + 1} من ${qs.length}</span>
    </div>
    <div class="cw" style="padding:0;background:none;border:0;box-shadow:none">
      <div class="bar" style="width:100%"><i style="width:${((quizState.i) / qs.length) * 100}%"></i></div>
    </div>
    <div class="card" style="margin-top:12px">
      <b style="font-size:14.5px;line-height:1.6;display:block">${esc(q.q)}</b>
      <div style="margin-top:12px">
        ${q.opts.map((o, i) => `<button class="qopt ${chosen === i ? "sel" : ""}" data-opt="${i}">
          <span class="k">${"أبجد".charAt(i) || i + 1}</span><span>${esc(o)}</span></button>`).join("")}
      </div>
    </div>
    <div class="row" style="margin-top:14px;gap:10px">
      ${quizState.i > 0 ? `<button class="btn ghost" id="prevQ" style="flex:0 0 96px">السابق</button>` : ""}
      <button class="btn primary grow" id="nextQ" ${chosen === undefined ? "disabled" : ""}>${quizState.i === qs.length - 1 ? "إظهار النتيجة" : "التالي"}</button>
    </div>
    <p class="note" style="text-align:center;margin-top:10px">الكويز تجريبي — النتيجة بتتحفظ على جهازك.</p>
  </div>`;
}
function wireQuiz(cid) {
  const qs = DB.quiz.questions;
  $$("[data-opt]").forEach((b) => b.addEventListener("click", () => {
    quizState.answers[quizState.i] = +b.dataset.opt;
    paint(screenQuiz(cid)); wireQuiz(cid);
  }));
  const nb = $("#nextQ");
  if (nb) nb.addEventListener("click", () => {
    if (quizState.i === qs.length - 1) {
      quizState.score = qs.reduce((a, q, i) => a + (quizState.answers[i] === q.a ? 1 : 0), 0);
      quizState.done = true;
      S.quiz = { score: quizState.score, total: qs.length, at: Date.now() };
      S.points = (S.points || 0) + quizState.score * 10; save();
      paint(screenQuiz(cid)); wireQuiz(cid);
    } else { quizState.i++; paint(screenQuiz(cid)); wireQuiz(cid); }
  });
  const pb = $("#prevQ");
  if (pb) pb.addEventListener("click", () => { quizState.i--; paint(screenQuiz(cid)); wireQuiz(cid); });
  const rb = $("#retryQ");
  if (rb) rb.addEventListener("click", () => { quizState = { course: cid, i: 0, answers: {}, done: false, score: 0 }; paint(screenQuiz(cid)); wireQuiz(cid); });
}
function quizResult(c, qs) {
  const pct = Math.round((quizState.score / qs.length) * 100);
  return `
  <div class="view">
    <div class="card" style="text-align:center;padding:22px 16px">
      <div class="score-ring" style="--p:${pct}%"><div class="v"><b>${quizState.score}/${qs.length}</b><span>${pct}٪ صح</span></div></div>
      <h1 class="large" style="font-size:19px;margin-top:14px">${pct >= 80 ? "أداء ممتاز" : pct >= 50 ? "أداء كويس، كمّل" : "محتاج مراجعة"}</h1>
      <p class="sub">${esc(c.title)} · +${quizState.score * 10} خطوة</p>
      <div class="row" style="gap:8px;margin-top:14px">
        <button class="btn ghost grow" id="retryQ">إعادة</button>
        <a class="btn primary grow" href="#/lesson/${c.id}/${chaptersFor(c)[0].lessons[0].id}">رجوع للدرس</a>
      </div>
    </div>
    <div class="sec"><h2>مراجعة الإجابات</h2><span class="note">${qs.length} أسئلة</span></div>
    <div class="stack">
      ${qs.map((q, i) => {
        const ok = quizState.answers[i] === q.a;
        return `<div class="card">
          <div class="row between"><b style="font-size:13px;line-height:1.5">${i + 1}. ${esc(q.q)}</b>
            <span class="chip ${ok ? "ok" : "lock"}">${ok ? "صح" : "خطأ"}</span></div>
          <div style="margin-top:10px">
            <div class="qopt ${ok ? "right" : "wrong"}" style="pointer-events:none">
              <span class="k">${ok ? "✓" : "✕"}</span><span>${esc(q.opts[quizState.answers[i]] || "—")}</span></div>
            ${ok ? "" : `<div class="qopt right" style="pointer-events:none;margin-top:6px"><span class="k">✓</span><span>${esc(q.opts[q.a])}</span></div>`}
          </div>
          <p class="note" style="margin-top:9px">${esc(q.why)}</p>
        </div>`;
      }).join("")}
    </div>
  </div>`;
}

/* ---------- المحاضرين ---------- */
let teacherView = "list";
function screenTeachers() {
  const t = DB.teachers;
  return `
  <div class="view">
    <div class="row between" style="margin-bottom:12px">
      <p class="sub" style="max-width:60%">${t.length} محاضر معتمد في الأكاديمية.</p>
      <div class="seg" style="width:130px">
        <button class="${teacherView === "list" ? "on" : ""}" data-tv="list">${svg("layers")}</button>
        <button class="${teacherView === "grid" ? "on" : ""}" data-tv="grid">${svg("grid")}</button>
      </div>
    </div>
    ${teacherView === "grid"
      ? `<div class="tgrid">${t.map((x) => `<article class="tcard" data-href="#/teacher/${x.id}">
          <div class="av lg">${esc(x.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
          <b>${esc(x.name)}</b><span>${esc(x.subject)}</span>
          <span class="chip accent">${svg("star")} ${x.rating} · ${x.courses} كورس</span></article>`).join("")}</div>`
      : `<div class="stack">${t.map((x) => `<div class="lrow" data-href="#/teacher/${x.id}">
          <div class="av md">${esc(x.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
          <div class="t"><b>${esc(x.name)}</b><span>${esc(x.subject)} · ${x.courses} كورسات · ${x.students} طالب</span></div>
          <span class="chip accent">${svg("star")} ${x.rating}</span></div>`).join("")}</div>`}
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}
function wireTeachers() {
  $$("[data-tv]").forEach((b) => b.addEventListener("click", () => { teacherView = b.dataset.tv; paint(screenTeachers()); wireTeachers(); }));
}

function screenTeacher(id) {
  const t = teacherOf(id);
  const cs = DB.courses.filter((c) => c.teacher === t.id);
  const groups = {};
  cs.forEach((c) => { (groups[c.level] = groups[c.level] || []).push(c); });
  return `
  <div class="view">
    <div class="card" style="text-align:center;padding:20px 16px">
      <div class="av lg" style="margin:0 auto 10px">${esc(t.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
      <h1 class="large" style="font-size:19px;margin:0">${esc(t.name)}</h1>
      <p class="sub" style="margin-top:3px">${esc(t.subject)}</p>
      <div class="row" style="justify-content:center;gap:6px;margin-top:10px">
        <span class="chip accent">${svg("star")} ${t.rating}</span>
        <span class="chip">${t.students} طالب</span>
        <span class="chip">${t.courses} كورسات</span>
      </div>
      <p class="note" style="margin-top:10px;line-height:1.7">${esc(t.bio)}</p>
      <button class="btn soft block" style="margin-top:12px" id="followBtn">متابعة المحاضر</button>
    </div>

    ${Object.keys(groups).map((g) => `
      <div class="sec"><h2>${esc(g)}</h2><span class="note">${groups[g].length} كورس</span></div>
      <div class="hscroll">${groups[g].map(courseCard).join("")}</div>`).join("")}

    <div class="sec"><h2>باقات المحاضر</h2></div>
    <div class="stack">${DB.packages.slice(0, 2).map((p) => `<div class="lrow" data-href="#/packages">
      <div class="ic">${svg("layers")}</div><div class="t"><b>${esc(p.title)}</b><span>${p.courses} كورسات · ${p.price} ج.م</span></div>
      <span class="go">${svg("next")}</span></div>`).join("")}</div>
  </div>`;
}
function wireTeacher() {
  const f = $("#followBtn");
  if (f) f.addEventListener("click", () => { f.textContent = "بتتابعه ✓"; f.classList.remove("soft"); f.classList.add("primary"); toast("تمت المتابعة"); });
}

/* ---------- الباقات ---------- */
function screenPackages() {
  return `
  <div class="view">
    <h1 class="large">وفّر أكتر مع الباقات</h1>
    <p class="sub" style="margin-bottom:14px">باقة واحدة تفتح كل كورسات التخصص + مراجعات وبنك أسئلة.</p>
    <div class="stack">
      ${DB.packages.map((p) => `<article class="pkg">
        <div class="art" style="--art-grad:linear-gradient(135deg,${p.color[0]},${p.color[1]})">
          <span class="tag"><span class="chip">باقة</span></span>
          <div class="ico">${svg(p.icon)}</div>
        </div>
        <div class="in">
          <h3>${esc(p.title)}</h3>
          <p class="note">${esc(p.note)}</p>
          <div class="feats">${p.feats.map((f) => `<div>${svg("check")} ${esc(f)}</div>`).join("")}</div>
          <div class="foot">
            <div><div class="amt">${money(p.price)}</div>
              ${p.old ? `<span class="note" style="text-decoration:line-through">${p.old} ج.م</span>` : ""}</div>
            <button class="btn primary" data-pkg="${p.id}" style="min-width:150px">اشترك في الباقة</button>
          </div>
        </div>
      </article>`).join("")}
    </div>
    <div class="pill-note" style="margin-top:14px">${svg("info")}<span>الاشتراك في الباقة تجريبي في النسخة دي — مفيش دفع حقيقي.</span></div>
  </div>`;
}
function wirePackages() {
  $$("[data-pkg]").forEach((b) => b.addEventListener("click", () => {
    const p = pkgOf(b.dataset.pkg);
    const sh = sheet("اشترك في " + p.title, `<div class="card solid" style="margin-bottom:12px">
      <div class="row between"><span>${p.courses} كورسات</span><b>${money(p.price)}</b></div>
      <div class="divider"></div>${p.feats.map((f) => `<div class="row" style="gap:7px;margin-top:6px"><span class="chip ok">${svg("check")}</span><span class="note">${esc(f)}</span></div>`).join("")}
      </div>
      <button class="btn primary block" id="okPkg">تأكيد الاشتراك (تجريبي)</button>
      <button class="btn ghost block" style="margin-top:8px" id="noPkg">إلغاء</button>`);
    $("#noPkg", sh).addEventListener("click", closeSheet);
    $("#okPkg", sh).addEventListener("click", () => {
      DB.courses.filter((c) => p.feats.length && (p.id === "p1" ? ["c3", "c4", "c8"].includes(c.id) : p.id === "p2" ? ["c1", "c2"].includes(c.id) : ["c5"].includes(c.id)))
        .forEach((c) => { if (!S.enrolled.includes(c.id)) S.enrolled.push(c.id); });
      save(); closeSheet(); toast("تم تفعيل الباقة ✓"); location.hash = "#/my-courses";
    });
  }));
}

/* ---------- المتجر ---------- */
function screenStore() {
  return `
  <div class="view">
    <h1 class="large">متجر الخطوة</h1>
    <p class="sub" style="margin-bottom:14px">كتب، مذكرات، ومستلزمات — توصيل للأكاديمية أو البيت.</p>
    <div class="stack">
      ${DB.store.map((s) => `<div class="scard">
        <div class="art" style="--art-grad:linear-gradient(135deg,${s.color[0]},${s.color[1]})"><div class="ico">${svg(s.icon)}</div></div>
        <div class="grow" style="display:flex;flex-direction:column">
          <h3>${esc(s.title)}</h3>
          <span class="price" style="margin-bottom:8px">${money(s.price)}</span>
          <div class="btns">
            <button class="btn sm ${s.type === "book" ? "ghost" : "primary"}" data-buy="${s.id}" style="flex:1">${s.type === "book" ? "احجز" : "اشتري"}</button>
            <button class="btn sm ghost" data-info="${s.id}">تفاصيل</button>
          </div>
        </div>
      </div>`).join("")}
    </div>
    <div class="sec"><h2>عروض المتجر</h2></div>
    <div class="card solid"><div class="row between"><div><b style="font-size:13.5px">خصم ١٥٪ على المذكرات</b>
      <p class="note" style="margin-top:3px">كود: KHOTWA15 — ساري لآخر ديسمبر</p></div><span class="chip accent">عرض</span></div></div>
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}
function wireStore() {
  $$("[data-info]").forEach((b) => b.addEventListener("click", () => {
    const s = DB.store.find((x) => x.id === b.dataset.info);
    sheet(s.title, `<p class="hint">منتج داخل متجر الأكاديمية. الأسعار نهائية بالجنيه المصري، والتوصيل بيتحدد حسب المنطقة.</p>
      <div class="card solid"><div class="row between"><span class="note">السعر</span><b>${money(s.price)}</b></div>
      <div class="divider"></div><div class="row between"><span class="note">التوفر</span><span class="chip ok">متاح</span></div></div>`);
  }));
  $$("[data-buy]").forEach((b) => b.addEventListener("click", () => {
    const s = DB.store.find((x) => x.id === b.dataset.buy);
    if (s.type === "book") {
      sheet("حجز " + s.title, `<p class="hint">الحجز بيحفظ نسخة ليك في الأكاديمية، والدفع عند الاستلام.</p>
        <button class="btn primary block" id="okBook">تأكيد الحجز</button>`);
      $("#okBook").addEventListener("click", () => { closeSheet(); toast("تم الحجز ✓ هيتم التواصل معاك"); });
      return;
    }
    sheet("تأكيد الشراء", `<div class="card solid" style="margin-bottom:12px">
        <div class="row between"><span>${esc(s.title)}</span><b>${money(s.price)}</b></div>
        <div class="divider"></div><div class="row between"><span class="note">رصيد المحفظة</span><span class="note">${money(S.wallet)}</span></div></div>
      <p class="hint">نسخة تجريبية: الخصم من المحفظة وهمي ومش بيتم دفع حقيقي.</p>
      <button class="btn primary block" id="okBuy">ادفع من المحفظة</button>
      <button class="btn ghost block" style="margin-top:8px" id="noBuy">إلغاء</button>`);
    $("#noBuy").addEventListener("click", closeSheet);
    $("#okBuy").addEventListener("click", () => {
      if (S.wallet < s.price) { toast("الرصيد مش كافي — اشحن المحفظة"); closeSheet(); return; }
      S.wallet -= s.price; save(); closeSheet(); toast("تم الشراء ✓ رصيدك " + S.wallet + " ج.م");
      paint(screenStore()); wireStore();
    });
  }));
}
