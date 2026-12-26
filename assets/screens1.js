/* ============ الشاشات (١): الدخول، الرئيسية، الكورسات، الكورس، الدرس ============ */

function artHTML(c, opts = {}) {
  const g = `linear-gradient(135deg,${c.color[0]},${c.color[1]})`;
  return `<div class="art" style="--art-grad:${g}">
    ${opts.tag === false ? "" : `<span class="tag"><span class="chip">${esc(c.tag || c.cat)}</span></span>`}
    ${opts.bm === false ? "" : `<button class="bm ${S.saved.includes(c.id) ? "on" : ""}" data-save="${c.id}" aria-label="حفظ">${svg("bookmark")}</button>`}
    ${opts.icon === false ? "" : `<div class="ico">${svg(c.icon)}</div>`}
    ${opts.dur ? `<span class="dur">${opts.dur}</span>` : ""}
  </div>`;
}
function courseCard(c) {
  return `<article class="ccard" data-href="#/course/${c.id}">
    ${artHTML(c, { dur: c.lessons + " درس" })}
    <div class="body">
      <h3>${esc(c.title)}</h3>
      <div class="meta"><span>${esc(teacherOf(c.teacher).name)}</span>${stars(c.rating)}</div>
      <div class="row between" style="margin-top:6px">
        ${c.free ? `<span class="chip ok">مجاني</span>` : `<span class="price">${money(c.price)}</span>`}
        ${isEnrolled(c.id) ? `<span class="chip ok">${svg("check")} مشترك</span>` : `<span class="chip">${c.lessons} درس</span>`}
      </div>
    </div>
  </article>`;
}
function gcard(c) {
  return `<article class="gcard" data-href="#/course/${c.id}">
    ${artHTML(c, { bm: false })}
    <h3>${esc(c.title)}</h3>
    <div class="row between"><span class="note">${esc(teacherOf(c.teacher).name)}</span>${stars(c.rating)}</div>
    <div class="row between">${c.free ? `<span class="chip ok">مجاني</span>` : `<span class="price">${money(c.price)}</span>`}
      ${isEnrolled(c.id) ? `<span class="chip ok">مشترك</span>` : `<span class="chip lock">${svg("lock")} مقفول</span>`}</div>
  </article>`;
}
function wireSave(root = document) {
  $$("[data-save]", root).forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation(); e.preventDefault();
    const id = b.dataset.save;
    const i = S.saved.indexOf(id);
    if (i > -1) { S.saved.splice(i, 1); b.classList.remove("on"); toast("اتشال من المحفوظات"); }
    else { S.saved.push(id); b.classList.add("on"); toast("اتحفظ في المحفوظات"); }
    save();
  }));
}

/* ---------- تسجيل الدخول ---------- */
function screenAuth() {
  const roles = [
    { id: "student", t: "طالب", d: "كورسات، درجات، ومتابعة تقدّمك", ic: "user" },
    { id: "parent", t: "ولي أمر", d: "متابعة تقدم ابنك والمصروفات", ic: "users" },
    { id: "teacher", t: "محاضر", d: "كورساتك وطلابك", ic: "layers" }
  ];
  return `
  <div class="view">
    <div style="text-align:center;padding:6px 0 14px">
      <div class="card solid" style="display:inline-block;padding:14px 20px;border-radius:26px">
        <img src="assets/logo.png" alt="الخطوة أكاديمي" style="height:58px;width:auto;object-fit:contain">
      </div>
      <h1 class="large" style="margin-top:14px">أهلاً بيك في الخطوة</h1>
      <p class="sub">اختار نوع حسابك وابدأ من حيث ما تحب.</p>
    </div>

    <div class="seg" id="modeSeg" style="margin-bottom:14px">
      <button class="on" data-mode="login">تسجيل الدخول</button>
      <button data-mode="signup">حساب جديد</button>
    </div>

    <div class="stack">
      ${roles.map((r) => `<button class="rolecard ${S.role === r.id ? "on" : ""}" data-role="${r.id}">
        <span class="ic">${svg(r.ic)}</span>
        <span class="grow"><b>${r.t}</b><span>${r.d}</span></span>
        ${S.role === r.id ? `<span class="chip accent">${svg("check")}</span>` : ""}
      </button>`).join("")}
    </div>

    <div class="card" style="margin-top:14px">
      <div class="stack">
        <div class="field"><label>الاسم</label><input id="fName" value="أحمد محمود" placeholder="اسمك بالكامل"></div>
        <div class="field"><label>رقم الموبايل</label><input id="fPhone" value="01012345678" inputmode="tel" placeholder="01xxxxxxxxx"></div>
        <div class="field" id="stageWrap"><label>المرحلة الدراسية</label>
          <select id="fStage"><option>الثالث الثانوي · مدارس لغات</option><option>الثاني الثانوي</option><option>الفرقة الأولى تمريض</option><option>خريج / أخرى</option></select>
        </div>
      </div>
      <button class="btn primary block" style="margin-top:14px" id="goBtn">دخول تجريبي</button>
      <p class="note" style="text-align:center;margin-top:10px">نسخة تجريبية: مفيش تحقق حقيقي ولا دفع.</p>
    </div>

    <div class="pill-note" style="margin-top:12px">${svg("info")}<span>البيانات بتتحفظ على جهازك بس (localStorage) وبتفضل موجودة بعد الريفريش.</span></div>
  </div>`;
}
function wireAuth() {
  $$("[data-role]").forEach((b) => b.addEventListener("click", () => { S.role = b.dataset.role; save(); paint(screenAuth()); wireAuth(); }));
  $$("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-mode]").forEach((x) => x.classList.toggle("on", x === b));
    const signup = b.dataset.mode === "signup";
    $("#stageWrap").style.display = signup ? "" : "none";
    $("#goBtn").textContent = signup ? "إنشاء الحساب" : "دخول تجريبي";
  }));
  $("#stageWrap").style.display = "none";
  $("#goBtn").addEventListener("click", () => {
    const name = ($("#fName").value || "أحمد محمود").trim();
    S.user = { name, role: S.role, phone: $("#fPhone").value };
    S.walletTx = S.walletTx || null;
    save();
    toast("أهلاً " + name);
    location.hash = "#/home";
  });
}

/* ---------- الرئيسية ---------- */
function screenHome() {
  const enrolledCourses = DB.courses.filter((c) => isEnrolled(c.id));
  const cont = enrolledCourses[0] || DB.courses[0];
  const nextLesson = chaptersFor(cont)[0].lessons[1] || chaptersFor(cont)[0].lessons[0];
  return `
  <div class="view">
    <div class="hero">
      <h1>كمّل من حيث وقفت، ${esc((S.user && S.user.name) || "أحمد")}</h1>
      <p>عندك ${enrolledCourses.length} كورس مفتوح · ${S.saved.length} محفوظ · ${S.points} خطوة</p>
      <div class="stats">
        <div class="stat"><b>${S.points}</b><span>خطوة</span></div>
        <div class="stat"><b>${money(S.wallet)}</b><span>رصيد المحفظة</span></div>
        <div class="stat"><b>${Object.keys(S.watched).length}</b><span>درس مكتمل</span></div>
      </div>
    </div>

    <div class="sec"><h2>أكمل المشاهدة</h2><a class="more" href="#/my-courses">كورساتي ${svg("next")}</a></div>
    <div class="cw" data-href="#/lesson/${cont.id}/${nextLesson.id}">
      <div class="thumb">${artHTML(cont, { tag: false, bm: false, dur: nextLesson.min + ":" + "00" })}</div>
      <div class="grow">
        <h3>${esc(nextLesson.title)}</h3>
        <p class="note" style="margin:0">${esc(cont.title)}</p>
        <div class="bar"><i style="width:42%"></i></div>
        <div class="row between" style="margin-top:6px"><span class="note">٤٢٪ اتشاف</span><span class="chip accent">${svg("play")} كمّل</span></div>
      </div>
    </div>

    <div class="sec"><h2>الباقات والعروض</h2><a class="more" href="#/packages">الكل ${svg("next")}</a></div>
    <div class="hscroll">
      ${DB.packages.map((p) => `<article class="ccard" style="width:270px" data-href="#/packages">
        <div class="art" style="--art-grad:linear-gradient(135deg,${p.color[0]},${p.color[1]})">
          <span class="tag"><span class="chip">باقة</span></span>
          <div class="ico">${svg(p.icon)}</div>
        </div>
        <div class="body"><h3 style="height:auto">${esc(p.title)}</h3>
          <div class="meta"><span>${p.courses} كورسات</span><span class="price">${money(p.price)}</span></div>
        </div>
      </article>`).join("")}
    </div>

    <div class="sec"><h2>الكورسات</h2><a class="more" href="#/courses">كل الكورسات ${svg("next")}</a></div>
    <div class="hscroll">${DB.courses.slice(0, 5).map(courseCard).join("")}</div>

    <div class="sec"><h2>المحاضرين</h2><a class="more" href="#/teachers">الكل ${svg("next")}</a></div>
    <div class="hscroll">
      ${DB.teachers.map((t) => `<article class="tcard" style="width:150px" data-href="#/teacher/${t.id}">
        <div class="av md">${esc(t.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
        <b>${esc(t.name)}</b><span>${esc(t.subject)}</span>
        <span class="chip accent">${svg("star")} ${t.rating}</span>
      </article>`).join("")}
    </div>

    <div class="sec"><h2>المتجر</h2><a class="more" href="#/store">افتح المتجر ${svg("next")}</a></div>
    <div class="stack">
      ${DB.store.slice(0, 3).map((s) => `<div class="scard" data-href="#/store">
        <div class="art" style="--art-grad:linear-gradient(135deg,${s.color[0]},${s.color[1]})"><div class="ico">${svg(s.icon)}</div></div>
        <div class="grow"><h3>${esc(s.title)}</h3><span class="price">${money(s.price)}</span></div>
        <div class="btns"><span class="chip">${s.type === "book" ? "احجز" : "اشتري"}</span></div>
      </div>`).join("")}
    </div>

    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"><span>منصة تعليمية · نسخة تجريبية</span></div>
  </div>`;
}

/* ---------- قائمة الكورسات ---------- */
let filterCat = "الكل", filterSort = "الأكثر شعبية";
function screenCourses() {
  let list = DB.courses.slice();
  if (filterCat !== "الكل") list = list.filter((c) => c.cat === filterCat);
  if (filterSort === "السعر الأقل") list.sort((a, b) => a.price - b.price);
  if (filterSort === "الأعلى تقييمًا") list.sort((a, b) => b.rating - a.rating);
  if (filterSort === "الأكثر شعبية") list.sort((a, b) => b.students - a.students);
  return `
  <div class="view">
    <div class="searchbox" id="cSearch">${svg("search")}<input placeholder="ابحث عن كورس أو محاضر…" id="cq"></div>
    <div class="filters" style="margin-top:12px">
      ${DB.categories.map((c) => `<button class="${c === filterCat ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
    </div>
    <div class="row between" style="margin:2px 0 12px">
      <span class="note">${list.length} كورس</span>
      <button class="chip" id="sortBtn">${svg("layers")} ${esc(filterSort)}</button>
    </div>
    <div class="grid2" id="cGrid">${list.map(gcard).join("") || `<div class="empty">${svg("search")}<p>مفيش كورسات في القسم ده.</p></div>`}</div>
    <div class="sec"><h2>محاضرين مقترحين</h2><a class="more" href="#/teachers">الكل ${svg("next")}</a></div>
    <div class="stack">${DB.teachers.slice(0, 3).map((t) => `<div class="lrow" data-href="#/teacher/${t.id}">
      <div class="av sm">${esc(t.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
      <div class="t"><b>${esc(t.name)}</b><span>${esc(t.subject)} · ${t.courses} كورسات</span></div>
      <span class="go">${svg("next")}</span></div>`).join("")}</div>
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}
function wireCourses() {
  $$("[data-cat]").forEach((b) => b.addEventListener("click", () => { filterCat = b.dataset.cat; paint(screenCourses()); wireCourses(); }));
  $("#sortBtn").addEventListener("click", () => {
    const opts = ["الأكثر شعبية", "الأعلى تقييمًا", "السعر الأقل"];
    const sh = sheet("ترتيب النتائج", `<div class="stack">${opts.map((o) => `<div class="lrow" data-sort="${o}"><div class="ic">${svg("layers")}</div><div class="t"><b>${o}</b></div>${o === filterSort ? `<span class="chip ok">${svg("check")}</span>` : ""}</div>`).join("")}</div>`);
    $$("[data-sort]", sh).forEach((r) => r.addEventListener("click", () => { filterSort = r.dataset.sort; closeSheet(); paint(screenCourses()); wireCourses(); }));
  });
  const q = $("#cq");
  if (q) q.addEventListener("input", () => {
    const v = q.value.trim();
    const list = DB.courses.filter((c) => (filterCat === "الكل" || c.cat === filterCat) && (c.title.includes(v) || teacherOf(c.teacher).name.includes(v)));
    $("#cGrid").innerHTML = list.map(gcard).join("") || `<div class="empty">${svg("search")}<p>مفيش نتائج.</p></div>`;
    wireSave();
    $$("[data-href]", $("#cGrid")).forEach((b) => b.addEventListener("click", () => (location.hash = b.dataset.href)));
  });
}

/* ---------- صفحة الكورس ---------- */
function screenCourse(id) {
  const c = courseOf(id) || DB.courses[0];
  const t = teacherOf(c.teacher);
  const enr = isEnrolled(c.id);
  const chs = chaptersFor(c);
  let lessonNo = 0;
  return `
  <div class="view">
    <div class="course-hero">
      ${artHTML(c, { tag: false, bm: false, icon: false })}
      <div class="over">
        <h1>${esc(c.title)}</h1>
        <div class="row">
          <span class="chip">${esc(c.level)}</span>
          <span class="chip">${svg("star")} ${c.rating}</span>
          <span class="chip">${c.students} طالب</span>
          ${enr ? `<span class="chip ok">${svg("check")} أنت مشترك</span>` : `<span class="chip lock">${svg("lock")} مقفول</span>`}
        </div>
      </div>
    </div>

    <div class="row between" style="margin:14px 0 10px">
      <div class="row" style="gap:10px">
        <div class="av md">${esc(t.name.replace("د. ", "").replace("مستر ", "").replace("م. ", "").charAt(0))}</div>
        <div><b style="font-size:13px">${esc(t.name)}</b><div class="note">${esc(t.subject)}</div></div>
      </div>
      <a class="chip accent" href="#/teacher/${t.id}">صفحة المحاضر ${svg("next")}</a>
    </div>

    <div class="card">
      <div class="row between" style="margin-bottom:8px">
        <b style="font-size:13px">محتوى الكورس</b>
        <span class="note">${chs.length} فصول · ${c.lessons} درس · ${c.hours} ساعة</span>
      </div>
      ${chs.map((ch, i) => {
        const locked = !enr && i > 0;
        return `<div class="chapter ${i === 0 ? "open" : ""} ${locked ? "locked" : ""}">
          <button class="head" data-ch="${ch.id}">
            <span class="num">${locked ? svg("lock") : i + 1}</span>
            <span class="grow"><b>${esc(ch.title)}</b><span>${ch.lessons.length} دروس · ${locked ? "مقفول" : enr ? "مفتوح" : "معاينة مجانية"}</span></span>
            ${locked ? `<span class="chip lock">مقفول</span>` : `<span class="chip ok">${svg("check")} مفتوح</span>`}
            <span class="chev">${svg("chev")}</span>
          </button>
          <div class="lessons">
            ${ch.lessons.map((l) => {
              lessonNo++;
              const isLocked = !enr && i > 0;
              const done = !!S.watched[l.id];
              return `<button class="lesson ${done ? "done" : ""} ${isLocked ? "locked" : ""}" data-lesson="${l.id}" data-locked="${isLocked ? 1 : 0}">
                <span class="st">${isLocked ? svg("lock") : done ? svg("check") : svg("play")}</span>
                <span class="nm">${esc(l.title)}</span>
                <span class="tm">${l.min}:00</span>
              </button>`;
            }).join("")}
          </div>
        </div>`;
      }).join("")}
    </div>

    <div class="card" style="margin-top:12px">
      <b style="font-size:13px">تقييمك للكورس</b>
      <div class="row" id="rateRow" style="margin-top:10px;gap:6px">
        ${[1, 2, 3, 4, 5].map((n) => `<button class="star-btn" data-star="${n}" aria-label="${n} نجوم" style="line-height:0">
          <svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:${(S.ratings[c.id] || 0) >= n ? "#f2b133" : "rgba(140,150,170,.35)"};stroke:none">${ICONS.star}</svg></button>`).join("")}
        <span class="note" style="margin-inline-start:6px">${S.ratings[c.id] ? "شكرًا لتقييمك" : "قيّم بعد ما تخلص أول درس"}</span>
      </div>
      <div class="divider"></div>
      <div class="row between"><span class="note">${c.students} طالب اشتركوا</span><span class="note">آخر تحديث: ديسمبر ٢٠٢٦</span></div>
    </div>

    <div style="height:26px"></div>
    <div class="subbar">
      <div class="p grow">
        ${c.free ? `<b>مجاني</b><span>مفتوح للكل</span>` : `<b>${money(c.price)}</b><span>${c.old ? `بدل ${c.old} ج.م` : "دفعة واحدة · وصول دائم"}</span>`}
      </div>
      ${enr ? `<button class="btn primary" id="startBtn" style="min-width:150px">${svg("play")} ابدأ المشاهدة</button>`
            : `<button class="btn primary" id="subBtn" style="min-width:150px">اشترك في الكورس</button>`}
    </div>
  </div>`;
}
function wireCourse(id) {
  const c = courseOf(id) || DB.courses[0];
  wireSave();
  $$("[data-ch]").forEach((h) => h.addEventListener("click", () => h.closest(".chapter").classList.toggle("open")));
  $$("[data-lesson]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.locked === "1") {
      sheet("المحتوى مقفول", `<p class="hint">الفصل ده بيفتح بعد الاشتراك في الكورس. تقدر تشوف الدرس الأول مجانًا.</p>
        <button class="btn primary block" id="lockSub">اشترك بـ ${c.price} ج.م</button>`, {});
      $("#lockSub").addEventListener("click", () => { closeSheet(); subscribe(c); });
      return;
    }
    location.hash = `#/lesson/${c.id}/${b.dataset.lesson}`;
  }));
  $$("[data-star]").forEach((b) => b.addEventListener("click", () => {
    S.ratings[c.id] = +b.dataset.star; save(); toast("تم تسجيل تقييمك " + b.dataset.star + "/5");
    paint(screenCourse(c.id)); wireCourse(c.id);
  }));
  const sb = $("#subBtn"); if (sb) sb.addEventListener("click", () => subscribe(c));
  const st = $("#startBtn");
  if (st) st.addEventListener("click", () => {
    const chs = chaptersFor(c);
    const next = chs[0].lessons.find((l) => !S.watched[l.id]) || chs[0].lessons[0];
    location.hash = `#/lesson/${c.id}/${next.id}`;
  });
}
function subscribe(c) {
  const sh = sheet("تأكيد الاشتراك", `<div class="card solid" style="margin-bottom:12px">
      <div class="row between"><span>${esc(c.title)}</span><b>${money(c.price)}</b></div>
      <div class="divider"></div>
      <div class="row between"><span class="note">الرصيد المتاح في المحفظة</span><span class="note">${money(S.wallet)}</span></div>
    </div>
    <p class="hint">النسخة دي تجريبية — مفيش دفع حقيقي ولا بيتخصم من محفظتك. الاشتراك بيفتح كل الفصول على جهازك.</p>
    <button class="btn primary block" id="okSub">تأكيد وفتح الكورس</button>
    <button class="btn ghost block" style="margin-top:8px" id="noSub">إلغاء</button>`);
  $("#noSub", sh).addEventListener("click", closeSheet);
  $("#okSub", sh).addEventListener("click", () => {
    if (!isEnrolled(c.id)) S.enrolled.push(c.id);
    save(); closeSheet(); toast("تم تفعيل الكورس ✓");
    paint(screenCourse(c.id)); wireCourse(c.id);
  });
}

/* ---------- مشغل الدرس ---------- */
function screenLesson(arg) {
  const [cid, lid] = (arg || "").split("/");
  const c = courseOf(cid) || DB.courses[0];
  const chs = chaptersFor(c);
  let flat = [];
  chs.forEach((ch) => ch.lessons.forEach((l) => flat.push({ ...l, ch: ch.title })));
  const idx = Math.max(0, flat.findIndex((l) => l.id === lid));
  const lesson = flat[idx] || flat[0];
  const next = flat[idx + 1];
  const enr = isEnrolled(c.id);
  const note = S.notes[lesson.id] || "";
  return `
  <div class="view">
    <div class="player" id="player">
      <div class="frame"></div>
      <span class="badge">${esc(c.title)}</span>
      <div class="center"><button class="play" id="playBtn" aria-label="تشغيل">${svg("play")}</button></div>
      <div class="bottom">
        <div class="track"><i id="track"></i></div>
        <div class="ctrls"><span dir="ltr">${S.watched[lesson.id] ? "08:12 / 14:30" : "00:00 / 14:30"}</span>
          <span class="row" style="gap:10px">${svg("refresh")}${svg("eye")}${svg("layers")}</span></div>
      </div>
    </div>

    <div class="row between" style="margin:14px 0 8px">
      <div class="grow"><h1 class="large" style="font-size:18px;margin:0">${esc(lesson.title)}</h1>
        <p class="note" style="margin-top:3px">${esc(lesson.ch)} · ${lesson.min} دقيقة</p></div>
      <button class="chip ${S.watched[lesson.id] ? "ok" : ""}" id="doneBtn">${svg("check")} ${S.watched[lesson.id] ? "مكتمل" : "خلّصت"}</button>
    </div>

    ${next ? `<button class="btn soft block" id="nextBtn">${svg("next")} التالي: ${esc(next.title)}</button>`
           : `<div class="pill-note">${svg("info")}<span>مفيش دروس تانية بعد كده — ده آخر درس في الكورس.</span></div>`}

    <div class="tabs" style="margin-top:14px" id="tabs">
      ${["مرفقات", "كويز", "ملاحظات", "تقييم", "دعم"].map((t, i) => `<button class="${i === 0 ? "on" : ""}" data-tab="${i}">${t}</button>`).join("")}
    </div>
    <div id="pane" style="margin-top:10px"></div>

    <div class="sec"><h2>دروس الكورس</h2><span class="note">${flat.length} درس</span></div>
    <div class="card" style="padding:8px">
      ${flat.map((l) => {
        const locked = !enr && l.ch !== chs[0].title;
        return `<button class="lesson ${S.watched[l.id] ? "done" : ""} ${locked ? "locked" : ""}" data-go="${l.id}" data-locked="${locked ? 1 : 0}">
          <span class="st">${locked ? svg("lock") : S.watched[l.id] ? svg("check") : svg("play")}</span>
          <span class="nm">${esc(l.title)}</span><span class="tm">${l.min}:00</span></button>`;
      }).join("")}
    </div>
    <div class="foot-brand"><img src="assets/logo.png" alt="الخطوة أكاديمي"></div>
  </div>`;
}
function wireLesson(arg) {
  const [cid, lid] = (arg || "").split("/");
  const c = courseOf(cid) || DB.courses[0];
  const chs = chaptersFor(c);
  let flat = []; chs.forEach((ch) => ch.lessons.forEach((l) => flat.push(l)));
  const lesson = flat.find((l) => l.id === lid) || flat[0];
  const next = flat[flat.findIndex((l) => l.id === lesson.id) + 1];

  $("#playBtn").addEventListener("click", () => {
    $("#track").style.width = "68%";
    $("#playBtn").innerHTML = `<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#141a28;stroke:none"><rect x="7" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2"/></svg>`;
    toast("الفيديو تجريبي — مفيش بث حقيقي في النسخة دي");
  });
  $("#doneBtn").addEventListener("click", () => {
    S.watched[lesson.id] = true; S.points = (S.points || 0) + 5; save();
    toast("تمام! +5 خطوات");
    paint(screenLesson(arg)); wireLesson(arg);
  });
  if (next) $("#nextBtn").addEventListener("click", () => (location.hash = `#/lesson/${c.id}/${next.id}`));
  $$("[data-go]").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.locked === "1") { toast("الدرس مقفول — اشترك عشان تفتحه"); return; }
    location.hash = `#/lesson/${c.id}/${b.dataset.go}`;
  }));

  const panes = [
    () => `<div class="stack">${[["مذكرة الدرس PDF", "2.4 ميجا"], ["سلايدات العرض", "1.1 ميجا"], ["ورقة تدريبات", "640 كيلو"]].map(([n, s]) => `
      <div class="lrow" data-file="${esc(n)}"><div class="ic">${svg("book")}</div><div class="t"><b>${n}</b><span>${s} · PDF</span></div><span class="go">${svg("next")}</span></div>`).join("")}</div>`,
    () => `<div class="card"><b style="font-size:13px">كويز الدرس</b><p class="note" style="margin:6px 0 12px">٥ أسئلة · ٤ دقايق · بيتحسب ضمن تقدّمك</p>
      <a class="btn primary block" href="#/quiz/${c.id}">ابدأ الكويز</a></div>`,
    () => `<div class="card"><b style="font-size:13px">ملاحظاتك على الدرس</b>
      <div class="field" style="margin-top:10px"><textarea id="noteBox" placeholder="اكتب ملاحظاتك هنا…">${esc(S.notes[lesson.id] || "")}</textarea></div>
      <div class="row between" style="margin-top:8px"><span class="note" id="noteState">${S.notes[lesson.id] ? "محفوظة" : "لسه فاضي"}</span>
      <button class="btn sm soft" id="saveNote">حفظ</button></div></div>`,
    () => `<div class="card"><b style="font-size:13px">قيّم الدرس</b>
      <div class="row" style="margin-top:10px;gap:6px">${[1, 2, 3, 4, 5].map((n) => `<button data-lstar="${n}"><svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:${(S.ratings[lesson.id] || 0) >= n ? "#f2b133" : "rgba(140,150,170,.35)"}">${ICONS.star}</svg></button>`).join("")}</div>
      <p class="note" style="margin-top:8px">التقييم بيساعدنا نرتّب الدروس.</p></div>`,
    () => `<div class="card"><b style="font-size:13px">محتاج مساعدة؟</b>
      <p class="note" style="margin:6px 0 12px">الدعم بيرد عادة في أقل من ساعة.</p>
      <a class="btn primary block" href="#/support">افتح الدعم</a></div>`
  ];
  const renderPane = (i) => {
    const pane = $("#pane");
    pane.innerHTML = panes[i]();
    $$("[data-file]", pane).forEach((f) => f.addEventListener("click", () => toast("تحميل الملفات قريبًا")));
    const sn = $("#saveNote");
    if (sn) {
      const box = $("#noteBox");
      box.addEventListener("input", () => { $("#noteState").textContent = "بيتحفظ…"; });
      sn.addEventListener("click", () => { S.notes[lesson.id] = box.value; save(); $("#noteState").textContent = "محفوظة ✓"; toast("اتحفظت الملاحظات"); });
    }
    $$("[data-lstar]", pane).forEach((b) => b.addEventListener("click", () => {
      S.ratings[lesson.id] = +b.dataset.lstar; save(); toast("شكرًا على التقييم"); renderPane(3);
    }));
  };
  $$("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-tab]").forEach((x) => x.classList.toggle("on", x === b));
    renderPane(+b.dataset.tab);
  }));
  renderPane(0);
}
