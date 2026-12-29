(function () {
  "use strict";
  var Q = window.QUOTE || {}, $ = function (s) { return document.querySelector(s); };
  var fmt = function (n) { return Number(n).toLocaleString("he-IL"); };

  if (!Q.studio) { Q.studio = "עיצוב והקמת אתרים"; Q.studioSub = ""; }
  var slo = Q.slogan || [];
  if (slo.length) { document.getElementById("slo1").textContent = slo[0] || ""; document.getElementById("slo2").textContent = slo[1] || ""; }
  else document.querySelector(".slogan").remove();
  document.querySelectorAll("[data-q]").forEach(function (el) { el.textContent = Q[el.dataset.q] || ""; });
  document.title = "הצעת מחיר · " + (Q.client || "") + " · " + Q.studio + (Q.studioSub ? " " + Q.studioSub : "");
  $("#setup").textContent = fmt(Q.setup); $("#monthly").textContent = fmt(Q.monthly);
  document.querySelectorAll(".setupTxt").forEach(function (e) { e.textContent = fmt(Q.setup); });
  document.querySelectorAll(".monthlyTxt").forEach(function (e) { e.textContent = fmt(Q.monthly); });
  $("#siteLink").href = Q.siteUrl || "../";
  $("#legalLine").textContent = [Q.studio + (Q.studioSub ? " " + Q.studioSub : ""), Q.legal ? "שירות של " + Q.legal : "", Q.legalId ? "ח.פ. " + Q.legalId : ""].filter(Boolean).join(" · ");
  $("#takedown").textContent = Q.takedownDays || 7;
  (function () {
    var p = String(Q.date || "").split("."), d = new Date(+p[2], +p[1] - 1, +p[0] + (Q.validDays || 30));
    $("#valid").textContent = isNaN(d) ? "" : "עד " + d.getDate() + "." + (d.getMonth() + 1) + "." + d.getFullYear();
  })();
  var now = new Date();
  $("#fDate").value = now.getDate() + "." + (now.getMonth() + 1) + "." + now.getFullYear();

  /* signature pad */
  var pad = $("#pad"), ctx = pad.getContext("2d"), drawing = false, signed = false, last = null;
  function size() {
    var r = pad.getBoundingClientRect(), k = window.devicePixelRatio || 1, img = signed ? pad.toDataURL() : null;
    pad.width = r.width * k; pad.height = r.height * k; ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#14121a";
    if (img) { var im = new Image(); im.onload = function () { ctx.drawImage(im, 0, 0, r.width, r.height); }; im.src = img; }
  }
  function pt(e) { var r = pad.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  pad.addEventListener("pointerdown", function (e) { drawing = true; last = pt(e); pad.setPointerCapture(e.pointerId); });
  pad.addEventListener("pointermove", function (e) {
    if (!drawing) return; var p = pt(e);
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p;
    if (!signed) { signed = true; $("#padHint").hidden = true; $(".pad-wrap").classList.remove("bad"); }
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { pad.addEventListener(t, function () { drawing = false; }); });
  $("#clear").addEventListener("click", function () { signed = false; ctx.clearRect(0, 0, pad.width, pad.height); $("#padHint").hidden = false; });
  addEventListener("resize", size); size();

  /* approve */
  function check() {
    var miss = [];
    if (!$("#fName").value.trim()) miss.push("שם מלא");
    if (!$("#fBiz").value.trim()) miss.push("שם העסק");
    if (!signed) { miss.push("חתימה"); $(".pad-wrap").classList.add("bad"); }
    if (!$("#fAgree").checked) miss.push("סימון האישור");
    $("#err").textContent = miss.length ? "חסר: " + miss.join(", ") : "";
    return !miss.length;
  }
  $("#form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!check()) return;
    var msg = "שלום, אני " + $("#fName").value.trim() + " מ-" + $("#fBiz").value.trim() +
      ".\nאני מאשר/ת את הצעת מחיר מס׳ " + Q.no + " של " + Q.studio + " מתאריך " + Q.date + ":\n" +
      "הקמה ועיצוב: " + fmt(Q.setup) + " ₪, תחזוקה חודשית: " + fmt(Q.monthly) + " ₪ (" + (Q.vatNote || "") + ", לא כולל דומיין)." +
      ($("#fPhone").value.trim() ? "\nטלפון: " + $("#fPhone").value.trim() : "") +
      "\nחתמתי בטופס בתאריך " + $("#fDate").value + ".";
    window.open("https://wa.me/" + Q.waPhone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
    $("#after").hidden = false;
  });
  $("#pdf").addEventListener("click", function () { window.print(); });
})();
