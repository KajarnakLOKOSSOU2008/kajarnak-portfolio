/* ============================================================
   KAJARNAK v3.0 — interactions & motion
   Zéro dépendance. Vanilla JS seulement.
   ============================================================ */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;
  var root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  /* ---------- 1. PRÉLOADER ---------- */
  var loader = doc.getElementById("loader");
  var pct = doc.getElementById("load-pct");
  var finishLoad = function () {
    if (!loader) return;
    loader.classList.add("done");
    body.classList.add("loaded");
    window.setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 900);
  };
  if (reduce || window.location.search.indexOf("instant") > -1) {
    finishLoad();
  } else {
    var t0 = performance.now(), dur = 950;
    var step = function (t) {
      var p = Math.min(100, Math.round(((t - t0) / dur) * 100));
      if (pct) pct.textContent = ("00" + p).slice(-3);
      if (p < 100) { requestAnimationFrame(step); } else { window.setTimeout(finishLoad, 150); }
    };
    requestAnimationFrame(step);
  }

  /* ---------- 2. CURSEUR CUSTOM ---------- */
  if (fine && !reduce) {
    root.classList.add("cursor-on");
    var dot = doc.querySelector(".cursor-dot");
    var ring = doc.querySelector(".cursor-ring");
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, seen = false;
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; rx = mx; ry = my; dot.style.opacity = 1; ring.style.opacity = 1; }
    }, { passive: true });
    doc.addEventListener("mouseover", function (e) {
      if (e.target.closest("a, button")) ring.classList.add("grow");
    });
    doc.addEventListener("mouseout", function (e) {
      if (e.target.closest("a, button")) ring.classList.remove("grow");
    });
    doc.addEventListener("mouseleave", function () { dot.style.opacity = 0; ring.style.opacity = 0; });
    doc.addEventListener("mouseenter", function () { if (seen) { dot.style.opacity = 1; ring.style.opacity = 1; } });
    window.addEventListener("mousedown", function () { ring.classList.add("down"); });
    window.addEventListener("mouseup", function () { ring.classList.remove("down"); });
    (function loopCursor() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loopCursor);
    })();
  }

  /* ---------- 3. HEADER : scrolled + masqué au scroll down ---------- */
  var header = doc.getElementById("header");
  var lastY = window.scrollY, ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    if (y > 480 && y > lastY + 6 && !body.classList.contains("menu-open")) {
      header.classList.add("hidden");
    } else if (y < lastY - 6 || y < 480) {
      header.classList.remove("hidden");
    }
    lastY = y; ticking = false;
  }

  /* ---------- 4. MENU MOBILE ---------- */
  var burger = doc.getElementById("burger");
  var menu = doc.getElementById("menu");
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }
  burger.addEventListener("click", function () {
    setMenu(!body.classList.contains("menu-open"));
  });
  Array.prototype.forEach.call(menu.querySelectorAll("a"), function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("menu-open")) setMenu(false);
  });

  /* ---------- 5. REVEALS ---------- */
  var reveals = doc.querySelectorAll(".reveal");
  if (reduce) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  }

  /* ---------- 6. COMPTEURS ---------- */
  var counters = doc.querySelectorAll("[data-count]");
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      cio.unobserve(el);
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce) { el.textContent = target + suffix; return; }
      var s0 = performance.now(), cdur = 1100;
      (function tick(t) {
        var p = easeOut(Math.min(1, (t - s0) / cdur));
        el.textContent = Math.round(target * p) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(s0);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(counters, function (el) { cio.observe(el); });

  /* ---------- 7. BOUTONS MAGNÉTIQUES ---------- */
  if (fine && !reduce) {
    Array.prototype.forEach.call(doc.querySelectorAll(".magnetic"), function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) * 0.26;
        var dy = (e.clientY - r.top - r.height / 2) * 0.34;
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- 8. CANVAS HERO : constellation réactive ---------- */
  var canvas = doc.getElementById("hero-canvas");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var cw = 0, ch = 0, dots = [], running = false, raf = 0, heroVisible = true;
    var mouse = { x: -9999, y: -9999 };
    var LINK = 12100; /* 110px^2 */
    var MLINK = 27225; /* 165px^2 */

    function resize() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      cw = canvas.offsetWidth; ch = canvas.offsetHeight;
      canvas.width = cw * dpr; canvas.height = ch * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(110, Math.floor((cw * ch) / 9000));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * cw, y: Math.random() * ch,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.7
        });
      }
    }
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, cw, ch);
      var i, j, a, b, dx, dy, d2, al;
      for (i = 0; i < dots.length; i++) {
        a = dots[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < -20) a.x = cw + 20; else if (a.x > cw + 20) a.x = -20;
        if (a.y < -20) a.y = ch + 20; else if (a.y > ch + 20) a.y = -20;
      }
      for (i = 0; i < dots.length; i++) {
        a = dots[i];
        for (j = i + 1; j < dots.length; j++) {
          b = dots[j];
          dx = a.x - b.x; dy = a.y - b.y; d2 = dx * dx + dy * dy;
          if (d2 < LINK) {
            al = (1 - d2 / LINK) * 0.24;
            ctx.strokeStyle = "rgba(198,255,0," + al.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        dx = a.x - mouse.x; dy = a.y - mouse.y; d2 = dx * dx + dy * dy;
        if (d2 < MLINK) {
          al = (1 - d2 / MLINK) * 0.36;
          ctx.strokeStyle = "rgba(198,255,0," + al.toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(242,239,233,.5)";
      for (i = 0; i < dots.length; i++) {
        a = dots[i];
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    function start() { if (!running) { running = true; raf = requestAnimationFrame(draw); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    resize();
    window.addEventListener("resize", function () { resize(); });
    var hero = canvas.parentElement;
    hero.addEventListener("mousemove", function (e) {
      var r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener("mouseleave", function () { mouse.x = -9999; mouse.y = -9999; });
    var hio = new IntersectionObserver(function (en) {
      heroVisible = en[0].isIntersecting;
      (heroVisible && !doc.hidden) ? start() : stop();
    }, { threshold: 0 });
    hio.observe(canvas);
    doc.addEventListener("visibilitychange", function () {
      (heroVisible && !doc.hidden) ? start() : stop();
    });
    start();
  }

  /* ---------- 9. TITRE HERO : auto-fit ---------- */
  var heroTitle = doc.querySelector(".hero-title");
  if (heroTitle) {
    var fitT = null;
    var fitTitle = function () {
      heroTitle.style.fontSize = "";
      var lines = heroTitle.querySelectorAll(".line-inner");
      var max = 0, i;
      for (i = 0; i < lines.length; i++) {
        max = Math.max(max, lines[i].getBoundingClientRect().width);
      }
      var avail = heroTitle.parentElement.clientWidth;
      if (max > avail && max > 0) {
        var fs = parseFloat(window.getComputedStyle(heroTitle).fontSize);
        heroTitle.style.fontSize = Math.floor(fs * avail / max) + "px";
      }
    };
    if (doc.fonts && doc.fonts.ready && typeof doc.fonts.ready.then === "function") {
      doc.fonts.ready.then(fitTitle);
    } else {
      fitTitle();
    }
    window.addEventListener("load", fitTitle);
    window.addEventListener("resize", function () {
      window.clearTimeout(fitT);
      fitT = window.setTimeout(fitTitle, 150);
    });
  }

  /* ---------- 10. HORLOGE COTONOU ---------- */
  var clock = doc.getElementById("clock");
  if (clock) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("fr-FR", { timeZone: "Africa/Porto_Novo", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch (e) {
      fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    var tickClock = function () { clock.textContent = fmt.format(new Date()); };
    tickClock();
    window.setInterval(tickClock, 1000);
  }

  /* ---------- 11. ANNÉE DYNAMIQUE ---------- */
  var yearEls = doc.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(yearEls, function (el) {
    el.textContent = String(new Date().getFullYear());
  });

})();
