/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE ENGINEERING & CONSTRUCTION — drafting motion engine
   ---------------------------------------------------------------------
   Sibling to liquid.js in the Zone Real Estate build, with the same
   three-job structure. The behaviour is inverted on purpose:

     Real Estate            This build
     ------------------     --------------------------------------------
     spring meniscus    →   elevation rule that reads a level and holds
     churn on velocity  →   --drift, used only for a faint grid lift
     surfacing + blur   →   reveal: rise, no blur, no overshoot
     viscous wake       →   crosshair guides, tight to the pointer

   Four jobs:
     1. REVEAL   — elements draw in as they enter the viewport.
     2. RULE     — the elevation scale tracks scroll position.
     3. GUIDES   — drafting crosshairs follow the cursor over the hero.
     4. NAV      — the current section is marked in the header.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. REVEAL
     Two kinds of target: plain .reveal elements, and composite blocks
     (.timeline, .systems) whose children stagger off one class on the
     parent so the connecting lines stay in step with the nodes.
     =================================================================== */
  var observer = null;

  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-drawn");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    observeAll();
  }

  function showAll() {
    var all = document.querySelectorAll(".reveal, .drawline, .timeline, .systems");
    for (var i = 0; i < all.length; i++) all[i].classList.add("is-drawn");
  }

  function observeAll() {
    if (!observer) {
      showAll();
      return;
    }
    var items = document.querySelectorAll(
      ".reveal:not(.is-drawn), .drawline:not(.is-drawn), " +
      ".timeline:not(.is-drawn), .systems:not(.is-drawn)"
    );
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2. THE ELEVATION RULE
     Ticks are generated rather than hard-coded so the scale stays
     even if the track height changes in CSS.
     =================================================================== */
  var progressEl, indexEl, readoutEl;
  var TICKS = 21;          // 20 divisions, major every fifth

  function buildTicks() {
    var host = document.getElementById("ruleTicks");
    if (!host) return;

    var markup = "";
    for (var i = 0; i < TICKS; i++) {
      var pct = (i / (TICKS - 1)) * 100;
      var major = i % 5 === 0;
      markup += '<span class="rule__tick ' +
        (major ? "rule__tick--major" : "rule__tick--minor") +
        '" style="top:' + pct.toFixed(2) + '%"></span>';
    }
    host.innerHTML = markup;
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function updateRule() {
    var p = progress();
    if (progressEl) progressEl.style.height = (p * 100).toFixed(2) + "%";
    if (indexEl) indexEl.style.top = "calc(" + (p * 100).toFixed(2) + "% - 5px)";
    if (readoutEl) readoutEl.textContent = pad(Math.round(p * 100));
  }

  /* ===================================================================
     3. DRIFT
     Scroll velocity, smoothed. The Real Estate build fed this into
     wave amplitude; here it barely does anything — a fractional lift
     on the background grid. Restraint is the brief.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;
  var drift = 0;
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset;
    velocity = Math.min(1, velocity + Math.abs(y - lastY) / 240);
    lastY = y;

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () {
        updateRule();
        updateNav();
        ticking = false;
      });
    }
  }

  function driftLoop() {
    velocity *= 0.9;
    drift += (velocity - drift) * 0.14;
    root.style.setProperty("--drift", drift.toFixed(3));
    requestAnimationFrame(driftLoop);
  }

  function initScroll() {
    progressEl = document.getElementById("ruleProgress");
    indexEl = document.getElementById("ruleIndex");
    readoutEl = document.getElementById("ruleReadout");

    buildTicks();
    updateRule();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { updateRule(); updateNav(); }, { passive: true });

    if (!reduced) requestAnimationFrame(driftLoop);
  }

  /* ===================================================================
     4. NAVIGATION TRACKING
     Marks the nav link whose section is currently in view.
     =================================================================== */
  var navLinks = [];
  var sections = [];

  function initNav() {
    navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
    sections = [];

    navLinks.forEach(function (link) {
      var id = link.getAttribute("href");
      if (!id || id.charAt(0) !== "#") return;
      var target = document.querySelector(id);
      if (target) sections.push({ link: link, target: target });
    });

    updateNav();
  }

  function updateNav() {
    if (!sections.length) return;

    var y = window.pageYOffset + 140;
    var current = null;

    for (var i = 0; i < sections.length; i++) {
      if (sections[i].target.offsetTop <= y) current = sections[i];
    }

    for (var k = 0; k < sections.length; k++) {
      sections[k].link.classList.toggle("is-current", current === sections[k]);
    }
  }

  /* ===================================================================
     5. DRAFTING GUIDES
     Desktop, pointer-fine only, and only while the cursor is over the
     hero. Lerp is high (0.35) so the lines stay registered to the
     pointer — the opposite of the Real Estate wake, which lagged at
     0.055 to feel viscous.
     =================================================================== */
  function initGuides() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var wrap = document.getElementById("guides");
    var v = document.getElementById("guidesV");
    var h = document.getElementById("guidesH");
    var hero = document.querySelector(".hero");
    if (!wrap || !v || !h || !hero) return;

    var tx = 0, ty = 0, cx = 0, cy = 0, live = false;

    window.addEventListener("mousemove", function (e) {
      var box = hero.getBoundingClientRect();
      var inside = e.clientY >= box.top && e.clientY <= box.bottom;

      if (inside !== live) {
        live = inside;
        wrap.classList.toggle("is-live", live);
      }
      if (!live) return;

      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });

    (function follow() {
      cx += (tx - cx) * 0.35;
      cy += (ty - cy) * 0.35;
      v.style.transform = "translate3d(" + cx.toFixed(1) + "px,0,0)";
      h.style.transform = "translate3d(0," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initScroll();
    initNav();
    initGuides();

    // Sections built by script.js arrive after this file runs, so give
    // the observer a second pass once the DOM has settled.
    setTimeout(function () { observeAll(); initNav(); }, 60);
  });

  // Lets script.js re-register cards after a filter change.
  window.ZoneDrafting = { observe: observeAll, refreshNav: initNav };
})();
