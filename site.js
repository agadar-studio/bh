/* BH בנייה ויזמות · concept site */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var ease = function (t) { return 1 - Math.pow(1 - t, 3); };
  var root = document.documentElement;
  function stopped() {
    return root.getAttribute("data-stop-animations") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  var WA = "972526935556";

  /* ---------- data ---------- */
  // [id, title, place, town, spec, photos, quoteIndex]
  var P = [
    ["tavor", "בית פרטי ברחוב תבור", "נופית", "נופית", "200 מ״ר על מגרש של 450 מ״ר · מודרני · בריכה ומטבח חוץ", 10, 6],
    ["leifer", "בית משפחת לייפר", "נופית", "נופית", "בית בודד · 240 מ״ר על מגרש של 650 מ״ר · כפרי־מודרני · דק עץ, ג׳קוזי ופרגולה", 10, -1],
    ["kkl21b", "בית פרטי ברחוב קק״ל 21", "קריית טבעון", "טבעון", "200 מ״ר על חצי דונם · מודרני · פטיו זכוכית פנימי ובריכה", 7, 4],
    ["kkl21a", "בית פרטי ברחוב קק״ל", "קריית טבעון", "טבעון", "מטבח בגווני שחור ועץ עם נגיעות צהובות, ובריכה מול הנוף", 8, 3],
    ["golan", "בית פרטי ברחוב הגולן", "נופית", "נופית", "מטבח שחור, גינה פנימית מתחת למדרגות, קמין וחדר משחקים", 10, -1],
    ["shkedim", "בית פרטי ברחוב שקדים", "קריית טבעון", "טבעון", "תקרות עץ, קמין אבן, מטבח כפרי ומרפסת מול נוף הררי", 8, -1],
    ["kkl23", "בית פרטי ברחוב קק״ל 23", "קריית טבעון", "טבעון", "סגנון כפרי · רצפת עץ ומטבח לבן", 9, 0],
    ["alonim", "דו־משפחתי ברחוב אלונים", "קריית טבעון", "טבעון", "238 מ״ר על חצי דונם · מודרני · בריכה, חדר קולנוע ומרפסת לנוף", 8, -1],
    ["rapoport", "בית משפחת רפפורט", "קריית טבעון", "טבעון", "דו־משפחתי תחתון · 200 מ״ר על מגרש של 600 מ״ר · כפרי־מודרני", 6, 7],
    ["bentov", "בית משפחת בנטוב", "נהלל", "נהלל", "בית בודד · 200 מ״ר בשתי קומות על מגרש של 500 מ״ר · כפרי־מודרני", 7, -1],
    ["atzmon", "בית פרטי ברחוב עצמון", "נופית", "נופית", "מטבח כפרי בהיר, גרם מדרגות מעץ ומתכת וחצר מקורה", 8, -1],
    ["afek", "בית משפחת אפק", "קריית טבעון", "טבעון", "דו־משפחתי · 160 מ״ר על מגרש של 450 מ״ר · כפרי־מודרני", 6, 5],
    ["reshef", "בית משפחת רשף", "קריית טבעון", "טבעון", "בית בודד · 190 מ״ר בשתי קומות על מגרש של 500 מ״ר · כפרי־מודרני", 5, -1]
  ];
  var Q = [
    ["אפשר היה לישון בשקט כי ידענו שאנחנו בידיים הכי טובות שיש. נכנסנו לפני כחודש לביתנו החדש, אחרי הרבה עבודה קשה וציפייה, והבית יצא פשוט מ-ד-ה-י-ם!!!", "אוהד ומרינה גיל", "kkl23-0"],
    ["אתחיל מהסוף, יש לי את הבית הכי יפה ומושלם בעולם! … זה הבית הראשון שבנינו והתכוננו להרבה ״כאב ראש״. בפועל, הכל הרגיש טוב ונכון וכלל ליווי שלא נראה כדוגמתו.", "משפחת שטרית", ""],
    ["כבר בשלב של התכנון והעיצוב ראינו את האכפתיות והיצירתיות, תוך כדי שימת דגש על אסטטיות ואיכות חומרים בלתי מתפשרת! שלבי הביצוע ותהליך הבנייה עבר במהרה וללא שום עיכובים.", "משפחת אסייג", ""],
    ["התכנון, התקצוב, ההצעות שלכם, הכל לעניין, בחן ובנועם. נעניתם לכל השגעונות שלנו מבלי להתקטנן. כל מי שראה את השלד, הוריקו מקינאה ואנחנו הסמקנו מהמחמאות.", "יוסי ויעל וייס", "kkl21a-0"],
    ["לבנות בית מאפס זו משימה לא פשוטה בכלל, ואתם דאגתם שהראש שלנו יהיה שקט כל התקופה. … מחכים כבר להזדקן בבית הזה במשך שנים רבות.", "משפחת נגלר", "kkl21b-0"],
    ["עם חתימת החוזה הם הבטיחו שתוך כ־3 חודשים תתחיל הבנייה. כבר בתחילה עמדו בלו״ז כפי שנחתם, וכך לאורך כל תהליך הבנייה. שום שלב לא ״נסחב״ ולא נדחה.", "משפחת אפק", "afek-0"],
    ["זכינו לעבוד עם צוות מיומן, מקצועי, יעיל, קשוב לצרכי הלקוח, והכי חשוב: שמוצא פתרונות תוך כדי תנועה, והכל מפוקח ומסודר. תודה לכם על חוויה מתקנת של בניית בית.", "משפחת מזרחי", "tavor-0"],
    ["צוות לעניין, שעבר איתנו דרך ארוכה בכל שלבי התכנון, הבנייה והאישורים … וליווה אותנו לכל אורך הדרך, וגם הרבה אחרי שהבית נמסר. ממליצים בחום!", "משפחת רפפורט", "rapoport-0"],
    ["בנייה בסטנדרט גבוה, ובשילוב הידע העיצובי והמקצועי של דודי הדברים נעשים ברמה גבוהה מאוד. זמינים אלינו בכל שאלה ובקשה, בכל שעה ביום!", "משפחת חברון", ""],
    ["בזכותו תהליך הבנייה היווה עבורנו תהליך חיובי וחוויתי. גם לאחר הכניסה לבית, דודי עמד לשירותינו בכל בעיה!", "אבי וענת ברון", ""]
  ];
  function img(id, k, sm) { return "media/p/" + id + "-" + k + (sm ? "-sm" : "") + ".webp"; }

  /* ---------- header ---------- */
  var top = $(".top"), hero = $("#hero");
  var darkSecs = $$(".roof, .sale, .biz, .contact, .foot");
  function headerState() {
    var y = window.scrollY, h = top.offsetHeight;
    var past = y > hero.offsetHeight - h - 10;
    var dark = false;
    if (past) darkSecs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= h / 2 && r.bottom > h / 2) dark = true; });
    top.classList.toggle("solid", past && !dark);
    top.classList.toggle("dark", past && dark);
    var dock = $(".dock"); if (dock) dock.classList.toggle("on", y > hero.offsetHeight * .6);
  }

  /* ---------- drawer ---------- */
  var burger = $(".burger"), drawer = $("#drawer");
  function setDrawer(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    top.classList.toggle("dark", open || top.classList.contains("dark"));
  }
  burger.addEventListener("click", function () { setDrawer(burger.getAttribute("aria-expanded") !== "true"); });
  $$("#drawer a").forEach(function (a) { a.addEventListener("click", function () { setDrawer(false); }); });

  /* ---------- nav scrollspy ---------- */
  var navLinks = $$(".nav a");
  function spy() {
    var mid = window.innerHeight * .35, cur = null;
    navLinks.forEach(function (a) {
      var s = $(a.getAttribute("href")); if (!s) return;
      var r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) cur = a;
    });
    navLinks.forEach(function (a) { if (a === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }

  /* ---------- hero slideshow ---------- */
  var slides = $$(".hero-media .slide"), si = 0, held = false, slideT;
  var pauseBtn = $("#heroPause");
  function nextSlide() {
    if (held || stopped()) return;
    slides[si].classList.remove("on");
    si = (si + 1) % slides.length;
    slides[si].classList.add("on");
    $("#slideNo").textContent = "0" + (si + 1);
  }
  slideT = setInterval(nextSlide, 6500);
  pauseBtn.addEventListener("click", function () {
    held = !held;
    pauseBtn.setAttribute("aria-pressed", held ? "true" : "false");
    pauseBtn.textContent = held ? "המשך תמונות" : "השהיית תמונות";
  });

  /* ---------- count up ---------- */
  var counted = false;
  function countUp() {
    if (counted) return; counted = true;
    $$("[data-count]").forEach(function (el) {
      var to = +el.getAttribute("data-count"), plain = el.hasAttribute("data-plain");
      var from = plain ? to - 26 : 0, t0 = null;
      if (stopped()) { el.textContent = to; return; }
      function step(t) {
        if (!t0) t0 = t;
        var k = clamp((t - t0) / 1600, 0, 1);
        el.textContent = Math.round(from + (to - from) * ease(k));
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  var strip = $(".strip");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { countUp(); o.disconnect(); } }, { threshold: .4 }).observe(strip);
  } else countUp();

  /* ---------- scene 1: the house builds as you scroll ---------- */
  var build = $("#build"), canvas = $("#seq"), ctx = canvas.getContext("2d");
  var N = 138, frames = new Array(N), loaded = 0, lastDrawn = -1, want = 0;
  var steps = $$("#bSteps li"), pct = $("#seqPct"), rulerFill = $("#rulerFill"), loadBar = $("#seqLoad");
  var DONE_AT = 40;   // the frame where the house stands complete
  function src(i) { return "media/seq/" + ("00" + i).slice(-3) + ".webp"; }
  function nearest(i) {
    for (var d = 0; d < N; d++) {
      if (i - d >= 0 && frames[i - d] && frames[i - d].ok) return i - d;
      if (i + d < N && frames[i + d] && frames[i + d].ok) return i + d;
    }
    return -1;
  }
  function draw(i) {
    var k = nearest(i); if (k < 0 || k === lastDrawn) return;
    ctx.drawImage(frames[k], 0, 0, canvas.width, canvas.height);
    lastDrawn = k;
  }
  function loadFrame(i) {
    if (frames[i]) return;
    var im = new Image(); frames[i] = im;
    im.decoding = "async";
    im.onload = function () {
      im.ok = true; loaded++;
      loadBar.firstElementChild.style.width = (loaded / N * 100) + "%";
      if (loaded === N) loadBar.classList.add("done");
      if (Math.abs(i - want) < Math.abs(lastDrawn - want) || lastDrawn < 0) { lastDrawn = -1; draw(want); }
    };
    im.src = src(i);
  }
  // first frame now, then a coarse pass, then everything
  loadFrame(0);
  var started = false;
  function startLoading() {
    if (started) return; started = true;
    for (var s = 8; s >= 1; s = s / 2) for (var i = 0; i < N; i += s) loadFrame(i);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { startLoading(); o.disconnect(); } }, { rootMargin: "1500px 0px" }).observe(build);
  } else startLoading();

  function buildScene() {
    var r = build.getBoundingClientRect(), vh = window.innerHeight;
    var p = clamp(-r.top / (build.offsetHeight - vh), 0, 1);
    var q = clamp((p - .03) / .92, 0, 1);
    want = Math.round(q * (N - 1));
    draw(want);
    var a = 0;
    steps.forEach(function (li, i) { if (q >= +li.getAttribute("data-from")) a = i; });
    steps.forEach(function (li, i) { li.classList.toggle("on", i === a); li.classList.toggle("done", i < a); });
    var built = Math.min(100, Math.round(want / DONE_AT * 100));
    pct.parentNode.innerHTML = want < DONE_AT ? '<span id="seqPct">' + built + "%</span> בנוי" : '<span id="seqPct">✓</span> בית עד המפתח';
    pct = $("#seqPct");
    rulerFill.style.height = (q * 100) + "%";
  }

  /* ---------- scene 2: everyone under one roof ---------- */
  var roof = $("#roof"), chips = $$("#chips li"), roofPaths = $$(".roof-line path"), promise = $(".roof-promise");
  roofPaths.forEach(function (p) { p.setAttribute("pathLength", "1"); });
  var scatter = chips.map(function (c, i) {
    var a = (i / chips.length) * Math.PI * 2 + Math.random() * .6;
    var R = 0.55 + Math.random() * .5;
    return { x: Math.cos(a) * R, y: Math.sin(a) * R * .9 + .35, r: (Math.random() - .5) * 50 };
  });
  function roofScene() {
    var r = roof.getBoundingClientRect(), vh = window.innerHeight;
    var p = clamp(-r.top / (roof.offsetHeight - vh), 0, 1);
    if (stopped()) p = 1;
    var e = ease(clamp((p - .02) / .6, 0, 1));
    var line = clamp((p - .45) / .3, 0, 1);
    roofPaths.forEach(function (path) { path.style.strokeDashoffset = (1 - line).toFixed(3); });
    var W = Math.min(window.innerWidth, 1000), H = vh * .45;
    chips.forEach(function (c, i) {
      var s = scatter[i], k = 1 - e;
      c.style.transform = "translate(" + (s.x * W * .6 * k).toFixed(1) + "px," + (s.y * H * k).toFixed(1) + "px) rotate(" + (s.r * k).toFixed(1) + "deg)";
      c.style.opacity = (.35 + .65 * e).toFixed(2);
      c.style.borderColor = line > .9 ? "rgba(217,180,110,.55)" : "";
    });
    promise.style.opacity = clamp((p - .72) / .2, 0, 1).toFixed(2);
    promise.style.transform = "translateY(" + (20 * (1 - clamp((p - .72) / .2, 0, 1))).toFixed(1) + "px)";
  }

  /* ---------- scene 3: the drawing sheet ---------- */
  var layers = $$("#house .L"), sheetNo = $("#sheetNo"), sheetName = $("#sheetName");
  $$("#house .d").forEach(function (el) {
    try { var L = Math.ceil(el.getTotalLength()) + 2; el.style.setProperty("--len", L); if (!el.classList.contains("dash")) el.style.strokeDasharray = L; } catch (e) {}
  });
  var NAMES = ["פגישת היכרות", "פגישה בשטח", "סקיצות", "תכנון אדריכלי", "היתר בנייה", "בנייה", "טופס 4"];
  function sheet(n) {
    layers.forEach(function (g, i) { g.classList.toggle("on", i < n); });
    layers[2].classList.toggle("past", n >= 4);
    sheetNo.textContent = n; sheetName.textContent = NAMES[n - 1];
  }
  var pSteps = $$("#procSteps li");
  function procScene() {
    var mid = window.innerHeight * .55, n = 1;
    pSteps.forEach(function (li, i) { if (li.getBoundingClientRect().top < mid) n = i + 1; });
    pSteps.forEach(function (li, i) { li.classList.toggle("on", i === n - 1); });
    if (sheetNo.textContent !== String(n)) sheet(n);
  }
  sheet(1);

  /* ---------- projects ---------- */
  var grid = $("#pGrid");
  P.forEach(function (p, i) {
    var li = document.createElement("li");
    li.setAttribute("data-town", p[3]);
    li.innerHTML = '<button type="button" class="card" data-p="' + i + '">' +
      '<span class="ph rv"><img src="' + img(p[0], 0, true) + '" alt="' + p[1] + ", " + p[2] + '" loading="lazy" width="820" height="547"></span>' +
      '<span class="meta"><span class="t">' + p[1] + '</span><span class="pl">' + p[2] + "</span></span>" +
      '<span class="sp">' + p[4] + "</span></button>";
    grid.appendChild(li);
  });
  var LAYOUT = ["big", "", "", "", "", "wide", "wide"];
  function layout() {
    var k = 0;
    $$("#pGrid li").forEach(function (li) {
      li.classList.remove("big", "wide");
      if (li.hidden) return;
      var c = LAYOUT[k % LAYOUT.length]; if (c) li.classList.add(c);
      li.querySelector("img").src = img(P[+li.querySelector(".card").getAttribute("data-p")][0], 0, c !== "big");
      k++;
    });
  }
  layout();
  $$(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      $$(".filters button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      $$("#pGrid li").forEach(function (li) { li.hidden = f !== "all" && li.getAttribute("data-town") !== f; });
      layout();
      $$("#pGrid .rv").forEach(function (el) { el.classList.add("in"); });
    });
  });

  /* ---------- viewer (projects, renders, plans, film) ---------- */
  var pv = $("#pv"), pvIn = $(".pv-in"), pvImg = $("#pvImg"), pvVid = $("#pvVid"), pvThumbs = $("#pvThumbs");
  var book = [], bi = 0, lastFocus = null;
  function show(i) {
    bi = (i + book.length) % book.length;
    var it = book[bi];
    if (it.video) {
      pvImg.hidden = true; pvVid.hidden = false;
      if (pvVid.getAttribute("src") !== it.video) { pvVid.setAttribute("poster", it.poster); pvVid.src = it.video; }
      pvVid.play().catch(function () {});
    } else {
      pvVid.hidden = true; pvVid.pause(); pvImg.hidden = false;
      pvImg.src = it.src; pvImg.alt = it.alt || "";
    }
    $("#pvCount").textContent = book.length > 1 ? (bi + 1) + " / " + book.length : "";
    $("#pvPrev").hidden = $("#pvNext").hidden = book.length < 2;
    $$("button", pvThumbs).forEach(function (b, k) { b.classList.toggle("on", k === bi); });
  }
  function open(items, i, info) {
    book = items; lastFocus = document.activeElement;
    pvIn.classList.toggle("media-only", !info);
    pvThumbs.innerHTML = "";
    if (info) {
      $("#pvPlace").textContent = info.place;
      $("#pvTitle").textContent = info.title;
      $("#pvSpec").textContent = info.spec;
      var bq = $("#pvQuote");
      if (info.quote) { bq.hidden = false; bq.querySelector("p").textContent = info.quote[0]; bq.querySelector("cite").textContent = info.quote[1]; }
      else bq.hidden = true;
      items.forEach(function (it, k) {
        var b = document.createElement("button"); b.type = "button";
        b.setAttribute("aria-label", "תמונה " + (k + 1));
        b.innerHTML = '<img src="' + it.thumb + '" alt="" loading="lazy">';
        b.addEventListener("click", function () { show(k); });
        pvThumbs.appendChild(b);
      });
    } else $("#pvTitle").textContent = "תצוגה מוגדלת";
    pv.hidden = false; document.body.style.overflow = "hidden";
    show(i || 0);
    $("#pvClose").focus();
  }
  function close() {
    pv.hidden = true; pvVid.pause(); document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("#pvClose").addEventListener("click", close);
  $("#pvPrev").addEventListener("click", function () { show(bi - 1); });
  $("#pvNext").addEventListener("click", function () { show(bi + 1); });
  $("#pvCta").addEventListener("click", close);
  pv.addEventListener("click", function (e) { if (e.target === pv) close(); });
  document.addEventListener("keydown", function (e) {
    if (pv.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(bi + 1);
    if (e.key === "ArrowRight") show(bi - 1);
    if (e.key === "Tab") {   // keep focus inside the dialog
      var f = $$("button:not([hidden]), a[href], video:not([hidden])", pv).filter(function (x) { return x.offsetParent; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  var tx = null;
  $(".pv-media").addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  $(".pv-media").addEventListener("touchend", function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) show(bi + (dx > 0 ? 1 : -1));
  });

  grid.addEventListener("click", function (e) {
    var c = e.target.closest(".card"); if (!c) return;
    var p = P[+c.getAttribute("data-p")], items = [];
    for (var k = 0; k < p[5]; k++) items.push({ src: img(p[0], k), thumb: img(p[0], k, true), alt: p[1] + " · תמונה " + (k + 1) });
    open(items, 0, { place: p[2], title: p[1], spec: p[4], quote: p[6] >= 0 ? Q[p[6]] : null });
  });

  /* ---------- for sale ---------- */
  var saleImg = $("#saleImg"), saleIdx = 1;
  var SALE_ALT = ["", "החזית הראשית", "מבט מהצד", "מבט נוסף", "מבט על הכניסה"];
  $$(".sale-thumbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      saleIdx = +b.getAttribute("data-s");
      $$(".sale-thumbs button").forEach(function (x) { x.classList.toggle("on", x === b); });
      saleImg.style.opacity = 0;
      setTimeout(function () { saleImg.src = "media/sale-" + saleIdx + ".webp"; saleImg.alt = "הדמיה: " + SALE_ALT[saleIdx]; saleImg.style.opacity = 1; }, 200);
    });
  });
  $(".sale-main .zoom").addEventListener("click", function () {
    open([1, 2, 3, 4].map(function (k) { return { src: "media/sale-" + k + ".webp", alt: "הדמיה: " + SALE_ALT[k] }; }), saleIdx - 1);
  });
  var planIdx = 5;
  $$(".plan-tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      planIdx = +b.getAttribute("data-plan");
      $$(".plan-tabs button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      $("#planImg").src = "media/sale-" + planIdx + "-sm.webp";
      $("#planImg").alt = "הדמיית תוכנית: " + b.textContent;
    });
  });
  $(".plan-img").addEventListener("click", function () {
    open([{ src: "media/sale-5.webp", alt: "תוכנית קומת הכניסה" }, { src: "media/sale-6.webp", alt: "תוכנית הקומה העליונה" }], planIdx - 5);
  });
  $("#playFilm").addEventListener("click", function () {
    open([{ video: "media/alonim37.mp4", poster: "media/alonim37.jpg" }], 0);
  });
  $("#saleWa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("שלום, אשמח לקבל פרטים ותוכניות על הבית באלונים 37 בקריית טבעון.");

  /* ---------- testimonials ---------- */
  var track = $("#qTrack"), dots = $("#qDots"), qi = 0, qT;
  Q.forEach(function (q, i) {
    var d = document.createElement("div");
    d.className = "q" + (i === 0 ? " on" : "");
    if (!q[2]) d.style.gridTemplateColumns = "1fr";
    d.innerHTML = (q[2] ? '<div class="q-ph"><img src="media/p/' + q[2] + '-sm.webp" alt="הבית של ' + q[1] + '" loading="lazy"></div>' : "") +
      "<div><blockquote>" + q[0] + "</blockquote><cite>" + q[1] + "</cite></div>";
    track.appendChild(d);
    var b = document.createElement("button"); b.type = "button";
    b.setAttribute("aria-label", "המלצה " + (i + 1) + ": " + q[1]);
    if (i === 0) b.setAttribute("aria-current", "true");
    b.addEventListener("click", function () { goQ(i, true); });
    dots.appendChild(b);
  });
  function goQ(i, user) {
    qi = (i + Q.length) % Q.length;
    $$(".q", track).forEach(function (el, k) { el.classList.toggle("on", k === qi); });
    $$("button", dots).forEach(function (el, k) { if (k === qi) el.setAttribute("aria-current", "true"); else el.removeAttribute("aria-current"); });
    if (user) { clearInterval(qT); qT = null; }
  }
  $("#qPrev").addEventListener("click", function () { goQ(qi - 1, true); });
  $("#qNext").addEventListener("click", function () { goQ(qi + 1, true); });
  qT = setInterval(function () { if (!stopped()) goQ(qi + 1); }, 9000);

  /* ---------- commercial rail ---------- */
  var row = $("#bizRow"), biz = $("#commercial");
  for (var r = 0; r < 2; r++) for (var k = 0; k < 6; k++) {
    var im = document.createElement("img");
    im.src = "media/p/commercial-" + k + "-sm.webp"; im.alt = ""; im.loading = "lazy"; im.width = 820; im.height = 545;
    row.appendChild(im);
  }
  function bizScene() {
    var rr = biz.getBoundingClientRect(), vh = window.innerHeight;
    if (rr.bottom < 0 || rr.top > vh) return;
    var p = clamp((vh - rr.top) / (vh + rr.height), 0, 1);
    row.style.transform = "translateX(" + (p * 40 - 10).toFixed(2) + "%)";
  }

  /* ---------- reveal ---------- */
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (el) { ro.observe(el); });
  } else $$(".rv").forEach(function (el) { el.classList.add("in"); });

  /* ---------- contact → WhatsApp ---------- */
  $("#cForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, miss = [];
    var name = f.name.value.trim(), phone = f.phone.value.trim();
    if (!name) miss.push("שם מלא");
    if (!/^[\d\s+\-()]{9,}$/.test(phone)) miss.push("טלפון תקין");
    var err = $("#fErr");
    if (miss.length) { err.textContent = "חסר: " + miss.join(", "); (name ? f.phone : f.name).focus(); return; }
    err.textContent = "";
    var kind = (f.querySelector("input[name=kind]:checked") || {}).value || "";
    var t = "שלום BH, הגעתי דרך האתר.\nשם: " + name + "\nטלפון: " + phone + "\nמחפש/ת: " + kind +
      (f.place.value.trim() ? "\nמיקום: " + f.place.value.trim() : "") + (f.msg.value.trim() ? "\n" + f.msg.value.trim() : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(t), "_blank", "noopener");
  });

  /* ---------- loop ---------- */
  var ticking = false;
  function frame() {
    ticking = false;
    headerState(); spy(); buildScene(); roofScene(); procScene(); bizScene();
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  frame();
})();
