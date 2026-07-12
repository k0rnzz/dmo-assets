/* ===== สื่อการสอนการยิงปืนเบื้องต้น — สคริปต์ (ทำงานแบบออฟไลน์/โลคัล) ===== */
(function () {
  "use strict";

  /* ---------- เมนูข้างสำหรับมือถือ ---------- */
  var sidebar = document.getElementById("sidebar");
  var toggle = document.getElementById("navToggle");
  var scrim = document.getElementById("scrim");

  function openNav() {
    sidebar.classList.add("open");
    scrim.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }
  function closeNav() {
    sidebar.classList.remove("open");
    scrim.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    sidebar.classList.contains("open") ? closeNav() : openNav();
  });
  scrim.addEventListener("click", closeNav);
  sidebar.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeNav();
  });

  /* ---------- สลับโหมดสว่าง/มืด ---------- */
  var themeBtn = document.getElementById("themeToggle");
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("fa-theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);

  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function syncThemeLabel() {
    themeBtn.textContent = currentTheme() === "dark" ? "โหมดสว่าง" : "โหมดมืด";
  }
  syncThemeLabel();
  themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("fa-theme", next); } catch (e) {}
    syncThemeLabel();
  });

  /* ---------- ไฮไลต์หัวข้อที่กำลังอ่าน (scrollspy) ---------- */
  var links = Array.prototype.slice.call(sidebar.querySelectorAll(".toc a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.id;
          links.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ---------- ปุ่มกลับขึ้นบน ---------- */
  var toTop = document.getElementById("toTop");
  window.addEventListener("scroll", function () {
    toTop.hidden = window.scrollY < 500;
  }, { passive: true });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- แบบทดสอบ ---------- */
  var QUIZ = [
    {
      q: "ขณะถือปืน แม้เพิ่งตรวจว่าไม่มีกระสุน เราควรปฏิบัติต่อปืนอย่างไร?",
      opts: [
        "ถือเสมือนว่ามีกระสุนบรรจุอยู่เสมอ",
        "วางใจได้ เพราะตรวจแล้วว่าว่าง",
        "เล็งเล่นไปที่เพื่อนได้ เพราะไม่มีลูก",
        "เอานิ้วเข้าโกร่งไกไว้ตลอด"
      ],
      a: 0,
      exp: "กฎข้อ 1: ถือเสมือนมีกระสุนอยู่เสมอ ไม่มีคำว่า “ปืนไม่มีลูก” ต้องมีวินัยและตรวจด้วยตนเองทุกครั้ง"
    },
    {
      q: "นิ้วชี้ควรอยู่ตรงไหน จนกว่าจะตัดสินใจยิง?",
      opts: [
        "แตะเบา ๆ บนหน้าไกเตรียมพร้อม",
        "อยู่นอกโกร่งไก แนบข้างโครงปืน",
        "งอค้างไว้เหนือไก",
        "อยู่ที่ห้ามไก"
      ],
      a: 1,
      exp: "กฎข้อ 3: นิ้วอยู่นอกโกร่งไกเสมอ จนกว่าจะเล็งเป้าและพร้อมยิง เป็นการป้องกันการลั่นโดยไม่ตั้งใจที่ได้ผลที่สุด"
    },
    {
      q: "“กฎทองของการเล็ง” คือข้อใด?",
      opts: [
        "เพ่งที่เป้าให้คมชัดที่สุด",
        "หลับตาข้างหนึ่งแล้วเดา",
        "เพ่งที่ศูนย์หน้าให้คมชัด ปล่อยเป้าและศูนย์หลังพร่าได้",
        "มองศูนย์หลังอย่างเดียว"
      ],
      a: 2,
      exp: "ตาโฟกัสได้ทีละระยะ จึงต้องเพ่งที่ “ศูนย์หน้า” ให้คมชัดที่สุด ส่วนเป้าและศูนย์หลังจะพร่ามัวเล็กน้อยเป็นเรื่องปกติ"
    },
    {
      q: "ควรลั่นไก (บีบไก) อย่างไรจึงถูกต้อง?",
      opts: [
        "กระชากไกเร็ว ๆ ให้จบ ๆ",
        "บีบตรงไปด้านหลังอย่างนุ่มนวลต่อเนื่อง จนลั่นแบบไม่ทันรู้ตัว",
        "เกร็งไหล่แล้วกระตุก",
        "ใช้ปลายนิ้วเกี่ยวเฉียง ๆ"
      ],
      a: 1,
      exp: "บีบไกตรงไปด้านหลังอย่างนุ่มนวลและต่อเนื่อง ให้กระสุนลั่น “แบบไม่ทันรู้ตัว” (surprise break) และค้างไกหลังยิง (follow‑through) จะช่วยให้ปืนไม่สะบัดออกจากเป้า"
    },
    {
      q: "ควรลั่นไกในจังหวะการหายใจช่วงใด?",
      opts: [
        "ขณะหายใจเข้าเต็มปอด",
        "ขณะกลั้นหายใจให้นานที่สุด",
        "ช่วงหยุดหายใจตามธรรมชาติ หลังผ่อนลมออกบางส่วน",
        "ไม่เกี่ยวกับการหายใจ"
      ],
      a: 2,
      exp: "ยิงในช่วงหยุดหายใจตามธรรมชาติ (หลังผ่อนลมออก ~70%) เพราะปืนจะนิ่งที่สุด อย่ากลั้นนานจนกล้ามเนื้อสั่น"
    },
    {
      q: "เมื่อได้ยินคำสั่ง “หยุดยิง!” ต้องทำอย่างไร?",
      opts: [
        "ยิงนัดสุดท้ายให้จบก่อน",
        "หยุดยิงทันที เอานิ้วออกจากไก ตั้งห้ามไก คงปากกระบอกในทิศปลอดภัย",
        "หันไปถามครูฝึกว่าเกิดอะไร",
        "ถอดซองกระสุนทิ้งทันที"
      ],
      a: 1,
      exp: "“หยุดยิง!” เป็นคำสั่งด้านความปลอดภัยที่สำคัญที่สุด ทุกคนต้องหยุดทันทีโดยไม่มีเงื่อนไข เพราะอาจมีคนหรือสิ่งของอยู่ในแนวเป้า"
    },
    {
      q: "ปืนแบบใดจึงเรียกว่า “ปลอดภัย” อย่างแท้จริง?",
      opts: [
        "ตั้งห้ามไกไว้ก็พอ",
        "มีคนบอกว่าว่างแล้ว",
        "ถอดซองออก + รังเพลิงว่าง + ตรวจยืนยันด้วยตาและนิ้วแล้ว",
        "วางไว้เฉย ๆ ไม่แตะ"
      ],
      a: 2,
      exp: "ปืนปลอดภัย = ไม่มีซองกระสุน + รังเพลิงว่าง + ตรวจยืนยันแล้วเท่านั้น อย่าเชื่อคำบอกเล่า ต้องตรวจเองทุกครั้งที่รับปืนต่อ"
    },
    {
      q: "หากลั่นไกแล้วปืนไม่ยิง (ติดขัด) ควรทำอย่างไรเป็นอันดับแรก?",
      opts: [
        "หันปืนมาส่องดูปากกระบอกว่าติดตรงไหน",
        "คงปากกระบอกไปที่เป้า รอสักครู่ แล้วแจ้งครูฝึก จากนั้นแก้ตาม SPORTS",
        "เขย่าปืนแรง ๆ",
        "ถอดชิ้นส่วนออกมาดูเอง"
      ],
      a: 1,
      exp: "อย่าหันปืน ให้คงปากกระบอกไปที่เป้า รอ 3–5 วินาที (เผื่อกระสุนด้าน) แจ้งครูฝึก แล้วแก้ตามขั้นตอน SPORTS ห้ามส่องปากกระบอกหรือแกะเองเด็ดขาด"
    }
  ];

  var quizBox = document.getElementById("quizBox");
  var scoreEl = document.getElementById("quizScore");
  var resetBtn = document.getElementById("quizReset");
  var answered, correctCount;

  function buildQuiz() {
    answered = 0;
    correctCount = 0;
    scoreEl.textContent = "";
    scoreEl.className = "quiz-score";
    quizBox.innerHTML = "";

    QUIZ.forEach(function (item, i) {
      var card = document.createElement("div");
      card.className = "q-card";

      var q = document.createElement("p");
      q.className = "q-q";
      q.innerHTML = '<span class="q-n">ข้อ ' + (i + 1) + ".</span>" + escapeHtml(item.q);
      card.appendChild(q);

      var opts = document.createElement("div");
      opts.className = "q-opts";
      var letters = ["ก", "ข", "ค", "ง", "จ"];

      item.opts.forEach(function (text, j) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "q-opt";
        btn.innerHTML = '<span class="mk">' + letters[j] + "</span><span>" + escapeHtml(text) + "</span>";
        btn.addEventListener("click", function () {
          handleAnswer(card, opts, item, j, btn);
        });
        opts.appendChild(btn);
      });
      card.appendChild(opts);

      var exp = document.createElement("p");
      exp.className = "q-exp";
      exp.innerHTML = "<b>เฉลย:</b> " + escapeHtml(item.exp);
      card.appendChild(exp);

      quizBox.appendChild(card);
    });
  }

  function handleAnswer(card, opts, item, chosen, btn) {
    if (card.dataset.done) return;
    card.dataset.done = "1";
    answered++;

    var buttons = opts.querySelectorAll(".q-opt");
    buttons.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === item.a) b.classList.add("correct");
    });
    if (chosen === item.a) {
      correctCount++;
    } else {
      btn.classList.add("wrong");
    }
    card.querySelector(".q-exp").classList.add("show");
    updateScore();
  }

  function updateScore() {
    if (answered < QUIZ.length) {
      scoreEl.textContent = "ตอบแล้ว " + answered + "/" + QUIZ.length + " ข้อ";
      scoreEl.className = "quiz-score";
      return;
    }
    var pct = Math.round((correctCount / QUIZ.length) * 100);
    scoreEl.textContent = "คะแนน: " + correctCount + "/" + QUIZ.length + " (" + pct + "%) — " +
      (pct >= 80 ? "ผ่าน! พร้อมเข้าฝึกภาคปฏิบัติกับครูฝึก"
        : pct >= 50 ? "พอใช้ ทบทวนหัวข้อที่ตอบผิดอีกครั้ง"
        : "ควรทบทวนบทเรียนใหม่ โดยเฉพาะกฎความปลอดภัย");
    scoreEl.className = "quiz-score " + (pct >= 80 ? "pass" : pct >= 50 ? "mid" : "");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  resetBtn.addEventListener("click", function () {
    buildQuiz();
    document.getElementById("quiz").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  buildQuiz();
})();
