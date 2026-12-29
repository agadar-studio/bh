/* intro: "you opened the usual site…" → glitch → tile wave → the real new site */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var stage = $("#stage"), oldShot = $("#oldShot"), glitch = $("#glitch"), grid = $("#grid"),
      beam = $("#beam"), flash = $("#flash"), toast = $("#toast"), toastText = $("#toastText"),
      label = $("#label"), ctrl = $("#ctrl"), site = $("#site");

  var SEEN = "bh_intro_seen";
  // pitch period: the show plays on every new visit (once per browser session) until this date
  var INTRO_UNTIL = new Date("2027-06-30T00:00:00+03:00");
  var timers = [];
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function clearAll() { timers.forEach(clearTimeout); timers = []; }

  // screenshots were taken at these sizes (CSS px)
  var SHOTS = {
    desk:  { w: 1600, h: 900, old: "media/intro-old-desk.webp" },
    phone: { w: 390,  h: 844, old: "media/intro-old-phone.webp" }
  };
  function pick() { return window.innerWidth <= 700 ? SHOTS.phone : SHOTS.desk; }

  // "cover", but pinned to the top: a website's header must stay where it is
  function geom(s) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var k = Math.max(vw / s.w, vh / s.h);
    var W = s.w * k, H = s.h * k;
    return { vw: vw, vh: vh, W: W, H: H, ox: (vw - W) / 2, oy: 0 };
  }
  function paint(el, url, g, x, y) {
    el.style.backgroundImage = "url('" + url + "')";
    el.style.backgroundSize = W(g.W) + " " + W(g.H);
    el.style.backgroundPosition = W(g.ox - x) + " " + W(g.oy - y);
  }
  function W(n) { return n.toFixed(2) + "px"; }

  var WAVE = 1900;          // ms for the wave to cross the screen
  var FLIP = 1100;          // ms per tile (matches intro.css)

  function buildGrid(s, g) {
    var cols = Math.max(6, Math.min(16, Math.round(g.vw / 105)));
    var rows = Math.max(6, Math.min(14, Math.round(g.vh / 105)));
    var tw = g.vw / cols, th = g.vh / rows;
    grid.innerHTML = "";
    grid.className = "grid";
    grid.style.gridTemplateColumns = "repeat(" + cols + ", 1fr)";
    grid.style.gridTemplateRows = "repeat(" + rows + ", 1fr)";
    var frag = document.createDocumentFragment();
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        // grid is RTL: column 0 is on the right, so the wave runs right → left
        var x = g.vw - (c + 1) * tw, y = r * th;
        var t = document.createElement("div");
        t.className = "tile";
        var wob = Math.sin(r * 0.9 + c * 0.35) * 0.06;  // a soft diagonal ripple
        var d = (c / (cols - 1)) * WAVE * (0.88 + wob) + r * 18 + Math.random() * 70;
        t.style.setProperty("--d", Math.round(d) + "ms");
        var f = document.createElement("div"); f.className = "f";
        paint(f, s.old, g, x, y);
        t.appendChild(f);   // no back face: as a tile turns away, the live site shows through
        frag.appendChild(t);
      }
    }
    grid.appendChild(frag);
  }

  // dust off the turning edge
  function sparks(g) {
    var box = document.getElementById("sparks"); if (!box) return;
    box.innerHTML = "";
    var n = g.vw < 700 ? 40 : 90, f = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var s = document.createElement("i");
      var k = i / n;                                   // follows the wave, right to left
      s.style.right = (k * 100 + (Math.random() * 8 - 4)).toFixed(1) + "%";
      s.style.top = (Math.random() * 100).toFixed(1) + "%";
      s.style.setProperty("--d", Math.round(k * WAVE * .95 + Math.random() * 160) + "ms");
      s.style.setProperty("--x", Math.round((Math.random() - .3) * 140) + "px");
      s.style.setProperty("--y", Math.round(-80 - Math.random() * 220) + "px");
      s.style.setProperty("--s", (2 + Math.random() * 5).toFixed(1) + "px");
      f.appendChild(s);
    }
    box.appendChild(f);
    box.className = "sparks go";
  }

  function preload(urls, cb) {
    var left = urls.length;
    urls.forEach(function (u) {
      var im = new Image();
      im.onload = im.onerror = function () { if (--left === 0) cb(); };
      im.src = u;
    });
  }

  function reset() {
    clearAll();
    stage.className = "stage";
    oldShot.className = "shot";
    glitch.className = "glitch";
    beam.className = "beam";
    flash.className = "flash";
    toast.className = "toast";
    label.className = "label";
    ctrl.className = "ctrl";
    grid.innerHTML = "";
    var sp = document.getElementById("sparks"); if (sp) { sp.className = "sparks"; sp.innerHTML = ""; }
  }

  // replay the new site's headline entrance, so it lands as the tiles turn
  function replayHero() {
    try {
      var d = site.contentDocument;
      d.defaultView.scrollTo(0, 0);
      d.querySelectorAll(".hero-title span").forEach(function (el) {
        el.getAnimations().forEach(function (a) { a.cancel(); a.currentTime = -600; a.play(); });
      });
    } catch (e) {}
  }

  function finish() {
    clearAll();
    stage.className = "stage gone";
    toast.className = "toast";
    label.className = "label new";
    ctrl.className = "ctrl on";
    at(2600, function () { label.className = "label new bye"; });
    at(7000, function () { ctrl.className = "ctrl"; });   // don't leave a button over the site
    try { sessionStorage.setItem(SEEN, "1"); } catch (e) {}
    try { site.focus(); } catch (e) {}
  }

  // returning visitor: straight to the site, no show (intro.html or ?intro always plays)
  function quiet() {
    clearAll();
    stage.style.transition = "none";
    stage.className = "stage gone";
    label.style.display = "none";
    toast.className = "toast";
    ctrl.className = "ctrl";
  }

  function run() {
    reset();
    var s = pick(), g = geom(s);
    paint(oldShot, s.old, g, 0, 0);
    Array.prototype.forEach.call(glitch.children, function (i) { paint(i, s.old, g, 0, 0); });
    buildGrid(s, g);
    grid.style.visibility = "hidden";
    ctrl.className = "ctrl during";

    // 1. you opened the usual site
    at(1500, function () { toastText.textContent = "רגע… משהו חדש נבנה כאן"; toast.className = "toast on"; });
    // 2. it stutters
    at(2900, function () { glitch.className = "glitch on"; });
    // 3. the wall of tiles turns over, led by a beam of light
    at(3400, function () {
      glitch.className = "glitch";
      grid.style.visibility = "visible";
      oldShot.className = "shot hide";
      stage.className = "stage clear";
      replayHero();
      stage.style.setProperty("--bd", (WAVE + 300) + "ms");
      beam.className = "beam go";
      sparks(g);
      grid.className = "grid go";
      toast.className = "toast";
    });
    // 4. flash, label flips, the real site is there
    var end = 3400 + WAVE + 250 + FLIP;
    at(end - 350, function () { flash.className = "flash go"; label.className = "label new"; });
    at(end + 150, function () {
      toastText.textContent = "ברוכים הבאים הביתה · האתר החדש של BH";
      toast.className = "toast on";
      finish();
      at(2400, function () { toast.className = "toast"; });
    });
  }

  $("#replay").addEventListener("click", function () { stage.style.transition = ""; label.style.display = ""; run(); });
  $("#skip").addEventListener("click", finish);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") finish(); });

  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { if (!/gone/.test(stage.className)) run(); }, 250);
  });

  var forced = /intro\.html$/.test(location.pathname) || /[?&]intro\b/.test(location.search);
  var seen = false;
  try { seen = !!sessionStorage.getItem(SEEN); } catch (e) {}
  var launchMonth = Date.now() < INTRO_UNTIL.getTime();
  if (!forced && (seen || !launchMonth)) quiet();
  else { var s0 = pick(); preload([s0.old], run); }
})();
