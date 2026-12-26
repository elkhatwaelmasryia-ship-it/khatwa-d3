/* بيانات وهمية — منصة الخطوة أكاديمي (نسخة تجريبية) */
const DB = {
  user: {
    name: "أحمد محمود",
    role: "student",
    phone: "01012345678",
    stage: "الثالث الثانوي · مدارس لغات",
    wallet: 640,
    points: 275
  },
  categories: ["الكل", "صحة وتمريض", "ثانوي", "برمجة", "لغات", "تطوير ذاتي"],
  teachers: [
    { id: "t1", name: "د. منى السيد", subject: "التشريح والفسيولوجيا", tag: "تمريض", courses: 6, students: 2140, rating: 4.9, bio: "دكتوراه فسيولوجيا، 12 سنة تدريس بكليات التمريض والعلوم الصحية.", grades: ["الفرقة الأولى", "الفرقة الثانية"] },
    { id: "t2", name: "د. أحمد فتحي", subject: "أساسيات التمريض", tag: "تمريض", courses: 4, students: 1680, rating: 4.8, bio: "ماجستير تمريض إكلينيكي، مدرّب معتمد في المهارات العملية.", grades: ["الفرقة الأولى"] },
    { id: "t3", name: "مستر كريم عبد الله", subject: "الفيزياء", tag: "ثانوي", courses: 5, students: 3120, rating: 4.7, bio: "مدرّس فيزياء للثانوية العامة، 9 سنوات خبرة وشرح مبسّط بالرسومات.", grades: ["الثاني الثانوي", "الثالث الثانوي"] },
    { id: "t4", name: "م. سلمى حسن", subject: "البرمجة", tag: "برمجة", courses: 3, students: 940, rating: 4.9, bio: "مهندسة برمجيات، بتشرح بايثون وتطبيقات الويب من الصفر.", grades: ["مبتدئ", "متوسط"] },
    { id: "t5", name: "مستر طارق منير", subject: "الكيمياء", tag: "ثانوي", courses: 4, students: 1870, rating: 4.6, bio: "كيمياء عضوية وغير عضوية، تجارب مصوّرة ومراجعات نهائية.", grades: ["الثالث الثانوي"] }
  ],
  courses: [
    { id: "c1", title: "التشريح والفسيولوجيا — الفرقة الأولى", teacher: "t1", cat: "صحة وتمريض", price: 320, old: 420, lessons: 24, hours: 13, rating: 4.8, students: 1240, level: "مبتدئ", color: ["#7ea8f0", "#c3d7fb"], icon: "heart", tag: "تمريض", free: false, chapters: 4 },
    { id: "c2", title: "أساسيات التمريض الإكلينيكي", teacher: "t2", cat: "صحة وتمريض", price: 450, old: 0, lessons: 32, hours: 18, rating: 4.9, students: 980, level: "متوسط", color: ["#6fd3bd", "#bff0e6"], icon: "stethoscope", tag: "تمريض", free: false, chapters: 5 },
    { id: "c3", title: "الفيزياء — الثالث الثانوي", teacher: "t3", cat: "ثانوي", price: 280, old: 350, lessons: 28, hours: 16, rating: 4.7, students: 2410, level: "الثالث الثانوي", color: ["#8f9df5", "#cfd6fb"], icon: "atom", tag: "ثانوي", free: false, chapters: 5 },
    { id: "c4", title: "الكيمياء العضوية — الثالث الثانوي", teacher: "t5", cat: "ثانوي", price: 260, old: 0, lessons: 22, hours: 12, rating: 4.6, students: 1580, level: "الثالث الثانوي", color: ["#f0a2b8", "#fbd3de"], icon: "flask", tag: "ثانوي", free: false, chapters: 4 },
    { id: "c5", title: "Python من الصفر — مشاريع عملية", teacher: "t4", cat: "برمجة", price: 199, old: 299, lessons: 30, hours: 15, rating: 4.9, students: 760, level: "مبتدئ", color: ["#7fc8e8", "#c6ecf8"], icon: "code", tag: "برمجة", free: false, chapters: 5 },
    { id: "c6", title: "محادثة إنجليزي للمبتدئين", teacher: "t4", cat: "لغات", price: 180, old: 0, lessons: 18, hours: 9, rating: 4.5, students: 540, level: "مبتدئ", color: ["#f6c987", "#fbe6c4"], icon: "globe", tag: "لغات", free: false, chapters: 3 },
    { id: "c7", title: "مهارات المذاكرة والتركيز", teacher: "t1", cat: "تطوير ذاتي", price: 0, old: 0, lessons: 12, hours: 5, rating: 4.8, students: 3120, level: "كل المراحل", color: ["#a7d7a0", "#d9f0d5"], icon: "spark", tag: "مجاني", free: true, chapters: 3 },
    { id: "c8", title: "الأحياء — الحمض النووي والوراثة", teacher: "t5", cat: "ثانوي", price: 300, old: 0, lessons: 20, hours: 11, rating: 4.7, students: 1310, level: "الثالث الثانوي", color: ["#9ad5c4", "#cff0e6"], icon: "dna", tag: "ثانوي", free: false, chapters: 4 }
  ],
  packages: [
    { id: "p1", title: "باقة الثانوية العامة", tag: "باقة", price: 950, old: 1240, courses: 4, note: "فيزياء + كيمياء + أحياء + مراجعات", feats: ["٤ كورسات كاملة", "مراجعات ليلة الامتحان", "بنك أسئلة وامتحانات", "متابعة واجبات"], color: ["#8f9df5", "#cfd6fb"], icon: "atom" },
    { id: "p2", title: "باقة التمريض", tag: "باقة", price: 1200, old: 1500, courses: 6, note: "تشريح + أساسيات + مهارات إكلينيكية", feats: ["٦ كورسات كاملة", "لابات ومحاكاة", "مذكرات مطبوعة بخصم", "شهادة إتمام"], color: ["#6fd3bd", "#bff0e6"], icon: "stethoscope" },
    { id: "p3", title: "باقة البرمجة", tag: "باقة", price: 450, old: 560, courses: 3, note: "بايثون + ويب + مشاريع", feats: ["٣ كورسات كاملة", "مشاريع عملية", "مراجعة كود فردية"], color: ["#7fc8e8", "#c6ecf8"], icon: "code" }
  ],
  store: [
    { id: "s1", title: "مذكرة التشريح المطبوعة", price: 120, type: "buy", color: ["#8fb4f7", "#cfd9fb"], icon: "book" },
    { id: "s2", title: "كتاب الفيزياء — ملخص شامل", price: 180, type: "buy", color: ["#8f9df5", "#cfd6fb"], icon: "book" },
    { id: "s3", title: "تيشيرت الخطوة أكاديمي", price: 350, type: "buy", color: ["#9aa4b8", "#dfe4ee"], icon: "shirt" },
    { id: "s4", title: "حقيبة ظهر الأكاديمية", price: 550, type: "buy", color: ["#c2a98f", "#eee2d4"], icon: "bag" },
    { id: "s5", title: "أدوات تشريح تعليمية", price: 400, type: "book", color: ["#6fd3bd", "#c9f0e7"], icon: "tool" },
    { id: "s6", title: "ملزمة كيمياء — بنك أسئلة", price: 90, type: "buy", color: ["#f0a2b8", "#fbd3de"], icon: "book" }
  ],
  notifications: [
    { id: "n1", t: "تم إضافة الدرس الجديد", b: "«التنفس الخلوي» في كورس الأحياء متاح دلوقتي.", time: "منذ ساعتين", read: false, ic: "play" },
    { id: "n2", t: "خصم ٢٠٪ على باقة التمريض", b: "العرض ساري لآخر الأسبوع.", time: "منذ ٦ ساعات", read: false, ic: "gift" },
    { id: "n3", t: "تصحيح الكويز", b: "نتيجتك في كويز الفصل الثاني: ٤/٥.", time: "أمس", read: true, ic: "check" },
    { id: "n4", t: "تذكير حصة مباشرة", b: "حصة مراجعة الفيزياء النهاردة ٨ مساءً.", time: "أمس", read: true, ic: "bell" },
    { id: "n5", t: "تم شحن المحفظة", b: "أضفت ٣٠٠ ج.م للمحفظة.", time: "منذ ٣ أيام", read: true, ic: "wallet" }
  ],
  walletTx: [
    { id: "w1", t: "اشتراك كورس التشريح", amount: -320, time: "١٥ ديسمبر", ic: "book" },
    { id: "w2", t: "شحن المحفظة", amount: 300, time: "١٢ ديسمبر", ic: "plus" },
    { id: "w3", t: "شراء مذكرة مطبوعة", amount: -120, time: "٨ ديسمبر", ic: "bag" },
    { id: "w4", t: "مكافأة الخطوات (٢٥٠ خطوة)", amount: 60, time: "١ ديسمبر", ic: "star" }
  ],
  quiz: {
    id: "q1", title: "كويز — الجهاز الدوري", course: "c1",
    questions: [
      { q: "إيه اسم الغشاء اللي بيحيط بالقلب؟", opts: ["التامور", "البلورا", "البريتون", "السحايا"], a: 0, why: "التامور (Pericardium) هو الكيس اللي بيحيط بالقلب ويحميه." },
      { q: "كام حجرة في القلب البشري؟", opts: ["٢", "٣", "٤", "٥"], a: 2, why: "أذينان وبطينان = ٤ حجرات." },
      { q: "الشريان الرئوي بينقل دم…", opts: ["مؤكسج للجسم", "غير مؤكسج للرئة", "مؤكسج للرئة", "غير مؤكسج للجسم"], a: 1, why: "الشريان الرئوي شاذ: بيحمل دم غير مؤكسج من البطين الأيمن للرئتين." },
      { q: "الصمام المترالي بين أي حجرتين؟", opts: ["الأيمن", "الأيسر", "بين الأذين والبطين الأيسر", "بين البطينين"], a: 2, why: "المترالي (الميترال) بين الأذين الأيسر والبطين الأيسر." },
      { q: "أعلى سرعة لتدفق الدم بتكون في…", opts: ["الشعيرات", "الأوردة", "الشريان الأورطي", "الأوردة الرئوية"], a: 2, why: "أعلى سرعة في الشريان الأورطي بسبب مرونة جداره." }
    ]
  }
};

/* فصول وهمية لكل كورس */
function chaptersFor(course) {
  const names = ["مقدمة وأساسيات", "الفصل الأول", "الفصل الثاني", "الفصل الثالث", "الفصل الرابع", "مراجعة نهائية"];
  const out = [];
  let n = 1;
  for (let c = 0; c < course.chapters; c++) {
    const lessons = [];
    const count = c === 0 ? 3 : 4;
    for (let l = 0; l < count; l++) {
      lessons.push({
        id: `${course.id}-${c + 1}-${l + 1}`,
        title: c === 0 && l === 0 ? "مقدمة الكورس" : `الدرس ${n}`,
        min: 8 + ((n * 7) % 22)
      });
      n++;
    }
    out.push({ id: `${course.id}-ch${c + 1}`, title: names[c] || `الفصل ${c + 1}`, lessons });
  }
  return out;
}
