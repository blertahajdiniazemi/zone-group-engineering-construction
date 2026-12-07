/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE ENGINEERING & CONSTRUCTION — page builder
   ---------------------------------------------------------------------
   Builds every section from content.js. Same role as script.js in the
   Zone Real Estate build.

   You should not need to edit this file. To change text, services,
   projects or the phone number, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var C = window.ZONE_ENG || {};
  var T = C.TEXT || {};

  /* Only published, completed projects reach the page; the sample
     entries (placeholder: true) never do. With none, the Projects
     section, its divider and every menu link to #projektet stay off
     the page (.no-projects on <html>, set here before the page is
     drawn). The first published, completed project brings them back. */
  var PROJECTS = [];
  for (var pi = 0; pi < (C.PROJECTS || []).length; pi++) {
    var pr = C.PROJECTS[pi];
    if (pr && pr.placeholder !== true && pr.published === true && pr.completed === true) PROJECTS.push(pr);
  }
  if (!PROJECTS.length) document.documentElement.className += " no-projects";
  var activeFilter = "all";
  var lastFocused = null;

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* Placeholder artwork, so a missing image never breaks a card.
     Drawn in the brand palette rather than the Real Estate one. */
  var PLACEHOLDER =
    "data:image/svg+xml;utf8," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<rect width="400" height="300" fill="#191512"/>' +
        '<g stroke="#D4C2AF" stroke-opacity="0.16" stroke-width="1">' +
          '<path d="M0 60h400M0 120h400M0 180h400M0 240h400"/>' +
          '<path d="M80 0v300M160 0v300M240 0v300M320 0v300"/>' +
        '</g>' +
        '<g fill="none" stroke="#C78157" stroke-width="1.6" opacity="0.8">' +
          '<rect x="150" y="112" width="100" height="76"/>' +
          '<path d="M150 138h100M186 138v50"/>' +
        '</g>' +
        '<text x="200" y="228" font-family="monospace" font-size="11" fill="#C78157" ' +
          'text-anchor="middle" opacity="0.7" letter-spacing="2">' +
          esc(T.addPhoto || "SHTO FOTOGRAFI") + '</text>' +
      '</svg>'
    );

  function attachImage(img, src) {
    if (!img) return;
    img.src = src || PLACEHOLDER;
    img.onerror = function () { this.onerror = null; this.src = PLACEHOLDER; };
  }

  /* ---------------------------------------------------------------
     Icons — thin-stroke technical glyphs. Stroke colour and width
     come from CSS so they inherit hover states.
     --------------------------------------------------------------- */
  var ICONS = {
    /* Drawing triangle over a sheet */
    engineering:
      '<svg viewBox="0 0 40 40"><rect x="4" y="5" width="32" height="30"/>' +
      '<path d="M10 29l9-16 9 16z"/><path d="M4 13h6M30 13h6M20 35v-6"/></svg>',
    /* Distribution tree */
    systems:
      '<svg viewBox="0 0 40 40"><rect x="15" y="4" width="10" height="8"/>' +
      '<rect x="3" y="28" width="10" height="8"/><rect x="15" y="28" width="10" height="8"/>' +
      '<rect x="27" y="28" width="10" height="8"/>' +
      '<path d="M20 12v8M8 28v-8h24v8M20 20v8"/></svg>',
    /* Duct run with a diffuser */
    hvac:
      '<svg viewBox="0 0 40 40"><rect x="4" y="8" width="22" height="11"/>' +
      '<path d="M26 13.5h10M11 8v11M18 8v11"/>' +
      '<rect x="12" y="26" width="16" height="8"/>' +
      '<path d="M15 26v8M20 26v8M25 26v8M20 19v7"/></svg>',
    /* Wall section under construction */
    construction:
      '<svg viewBox="0 0 40 40"><path d="M4 35h32"/><rect x="7" y="20" width="12" height="7"/>' +
      '<rect x="21" y="20" width="12" height="7"/><rect x="14" y="27" width="12" height="8"/>' +
      '<rect x="7" y="27" width="7" height="8"/><rect x="26" y="27" width="7" height="8"/>' +
      '<path d="M4 13h32M20 13V5"/></svg>',
    /* Braced steel frame */
    steel:
      '<svg viewBox="0 0 40 40"><path d="M6 6v28M34 6v28M6 6h28M6 34h28"/>' +
      '<path d="M6 6l28 28M34 6L6 34"/><path d="M6 20h28"/></svg>',
    /* Bolt and bracket */
    assembly:
      '<svg viewBox="0 0 40 40"><rect x="6" y="14" width="28" height="12"/>' +
      '<circle cx="13" cy="20" r="3"/><circle cx="27" cy="20" r="3"/>' +
      '<path d="M20 14v12M6 8v6M34 8v6M6 26v6M34 26v6"/></svg>',
    /* Room plan with partitions */
    fitout:
      '<svg viewBox="0 0 40 40"><rect x="5" y="6" width="30" height="28"/>' +
      '<path d="M5 22h14M19 22v12M25 6v10M35 16h-10"/>' +
      '<path d="M9 26h6M9 30h6"/></svg>',
    /* Existing building with an upgrade arrow */
    renovation:
      '<svg viewBox="0 0 40 40"><rect x="5" y="12" width="16" height="23"/>' +
      '<path d="M9 18h8M9 24h8M9 30h8"/>' +
      '<rect x="25" y="20" width="11" height="15"/>' +
      '<path d="M30.5 16V4M26 9l4.5-5 4.5 5"/></svg>'
  };

  function icon(name) { return ICONS[name] || ICONS.engineering; }

  /* ---------------------------------------------------------------
     Site-wide details: phone, email, nav
     --------------------------------------------------------------- */
  function fillSiteDetails() {
    var tels = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < tels.length; i++) {
      tels[i].setAttribute("href", "tel:" + C.CALL_PHONE);
    }
    var mails = document.querySelectorAll('a[href="mailto:EMAIL_ADDRESS"]');
    for (var j = 0; j < mails.length; j++) {
      mails[j].setAttribute("href", "mailto:" + C.EMAIL);
    }

    setText("quotePhone", C.DISPLAY_PHONE);
    setText("quoteEmail", C.EMAIL);
    setText("footerPhone", C.DISPLAY_PHONE);
    setText("footerEmail", C.EMAIL);
    setText("footerCity", C.CITY);
    setText("footerNote", C.FOOTER.note);
    setText("footerFamily", C.FOOTER.family);
    setText("footerFamilyNote", C.FOOTER.familyNote);
    setText("footerLegal",
      "© " + new Date().getFullYear() + " Zone Group Engineering & Construction. " + C.FOOTER.legal);
    setText("footerUpdated", zgT("Përditësuar: ") + C.LAST_UPDATED);
  }

  function buildNav() {
    var desktop = el("nav");
    var mobile = el("mobilenavLinks");
    var markup = "";

    for (var i = 0; i < C.NAV.length; i++) {
      if (!PROJECTS.length && C.NAV[i].href === "#projektet") continue;
      markup += '<a class="nav__link" href="' + esc(C.NAV[i].href) + '">' +
        esc(C.NAV[i].label) + "</a>";
    }

    if (desktop) desktop.innerHTML = markup;
    if (mobile) mobile.innerHTML = markup;

    var burger = el("burger");
    var panel = el("mobilenav");
    if (burger && panel) {
      burger.addEventListener("click", function () {
        var open = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
      });
      // Tapping a link closes the menu
      panel.addEventListener("click", function (e) {
        if (e.target.classList.contains("nav__link")) {
          burger.setAttribute("aria-expanded", "false");
          panel.hidden = true;
        }
      });
    }
  }

  /* ---------------------------------------------------------------
     Hero
     --------------------------------------------------------------- */
  function buildHero() {
    var H = C.HERO;
    setText("heroEyebrow", H.eyebrow);
    setText("heroLine1", H.titleLine1);
    setText("heroLine2", H.titleLine2);
    setText("heroTagline", H.tagline);

    var cta1 = el("heroCta1");
    var cta2 = el("heroCta2");
    if (cta1) { cta1.textContent = H.ctaPrimary.label; cta1.setAttribute("href", H.ctaPrimary.href); }
    if (cta2) { cta2.textContent = H.ctaSecondary.label; cta2.setAttribute("href", H.ctaSecondary.href); }

    var facts = el("heroFacts");
    if (facts) {
      var markup = "";
      for (var i = 0; i < H.facts.length; i++) {
        markup += '<div class="fact"><dt>' + esc(H.facts[i].label) + "</dt>" +
          "<dd>" + esc(H.facts[i].value) + "</dd></div>";
      }
      facts.innerHTML = markup;
    }
  }

  /* ---------------------------------------------------------------
     Services
     --------------------------------------------------------------- */
  function buildServices() {
    var grid = el("servicesGrid");
    if (!grid) return;

    for (var i = 0; i < C.SERVICES.length; i++) {
      (function (service, index) {
        var card = document.createElement("article");
        card.className = "card scard reveal";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("data-delay", String(index % 4));
        card.setAttribute("aria-label", (T.viewService || "Shiko detajet për") + " " + service.title);

        card.innerHTML =
          '<span class="scard__index">' + pad(index + 1) + "</span>" +
          '<span class="scard__icon" aria-hidden="true">' + icon(service.icon) + "</span>" +
          '<h3 class="scard__title">' + esc(service.title) + "</h3>" +
          '<p class="scard__headline">' + esc(service.headline) + "</p>" +
          '<p class="scard__text">' + esc(service.text) + "</p>" +
          '<span class="scard__more">' + esc(T.scope || "Fushëveprimi") +
            ' <span aria-hidden="true">→</span></span>';

        function open() { lastFocused = card; openService(index); }

        card.addEventListener("click", open);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        });

        grid.appendChild(card);
      })(C.SERVICES[i], i);
    }
  }

  /* ---------------------------------------------------------------
     Timeline
     --------------------------------------------------------------- */
  function buildTimeline() {
    var TL = C.TIMELINE;
    setText("tlEyebrow", TL.eyebrow);
    setText("tlTitle", TL.title);
    setText("tlText", TL.text);

    var list = el("timeline");
    if (!list) return;

    var markup = "";
    for (var i = 0; i < TL.steps.length; i++) {
      var last = i === TL.steps.length - 1;
      markup +=
        '<li class="tstep">' +
          '<span class="tstep__marker' + (last ? " tstep__marker--last" : "") + '" aria-hidden="true"></span>' +
          '<span class="tstep__num">' + pad(i + 1) + "</span>" +
          '<span class="tstep__label">' + esc(TL.steps[i].label) + "</span>" +
          '<span class="tstep__note">' + esc(TL.steps[i].note) + "</span>" +
        "</li>";
    }
    list.innerHTML = markup;
  }

  /* ---------------------------------------------------------------
     Systems diagram
     Connector geometry is generated so it stays correct if the number
     of disciplines in content.js changes.
     --------------------------------------------------------------- */
  function buildSystems() {
    var S = C.SYSTEMS;
    setText("sysEyebrow", S.eyebrow);
    setText("sysTitle", S.title);
    setText("sysText", S.text);

    var wrap = el("systems");
    if (!wrap) return;

    var nodes = "";
    for (var i = 0; i < S.nodes.length; i++) {
      nodes +=
        '<div class="snode">' +
          '<span class="snode__label">' + esc(S.nodes[i].label) + "</span>" +
          '<span class="snode__note">' + esc(S.nodes[i].note) + "</span>" +
        "</div>";
    }

    // The wire reuses the node grid, so alignment holds for any number
    // of disciplines listed in content.js.
    var count = S.nodes.length;
    var drops = "";
    for (var k = 0; k < count; k++) drops += '<span class="systems__drop"></span>';

    wrap.style.setProperty("--sys-cols", String(count));

    wrap.innerHTML =
      '<div class="systems__nodes">' + nodes + "</div>" +
      '<div class="systems__wire" aria-hidden="true" style="--sys-cols:' + count + '">' +
        drops +
        '<span class="systems__bar"></span>' +
        '<span class="systems__stem"></span>' +
      "</div>" +
      '<div class="systems__result">' +
        "<strong>" + esc(S.result) + "</strong>" +
        "<span>" + esc(S.resultNote) + "</span>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
     Feature sections
     --------------------------------------------------------------- */
  function buildFeatures() {
    var host = el("features");
    if (!host) return;

    for (var i = 0; i < C.FEATURES.length; i++) {
      var f = C.FEATURES[i];

      var points = "";
      for (var p = 0; p < f.points.length; p++) {
        points += "<li>" + esc(f.points[p]) + "</li>";
      }

      var sequence = "";
      if (f.sequence && f.sequence.length) {
        sequence = '<div class="sequence">';
        for (var s = 0; s < f.sequence.length; s++) {
          if (s) sequence += '<span class="sequence__arrow" aria-hidden="true">→</span>';
          sequence += '<span class="sequence__step">' + esc(f.sequence[s]) + "</span>";
        }
        sequence += "</div>";
      }

      var section = document.createElement("section");
      section.className = "feature" + (f.reverse ? " feature--reverse" : "");
      section.id = f.id;
      section.innerHTML =
        '<div class="feature__inner">' +
          '<div class="feature__copy">' +
            '<p class="sechead__eyebrow reveal">' + esc(f.eyebrow) + "</p>" +
            '<h2 class="sechead__title reveal" data-delay="1">' + esc(f.title) + "</h2>" +
            '<p class="sechead__text reveal" data-delay="2">' + esc(f.text) + "</p>" +
            '<ul class="feature__points reveal" data-delay="3">' + points + "</ul>" +
            (sequence ? '<div class="reveal" data-delay="4">' + sequence + "</div>" : "") +
          "</div>" +
          '<div class="feature__media reveal" data-delay="2">' +
            '<img src="' + esc(f.image) + '" alt="' + esc(f.imageAlt) + '" loading="lazy">' +
            '<span class="plate__corner plate__corner--tl" aria-hidden="true"></span>' +
            '<span class="plate__corner plate__corner--tr" aria-hidden="true"></span>' +
            '<span class="plate__corner plate__corner--bl" aria-hidden="true"></span>' +
            '<span class="plate__corner plate__corner--br" aria-hidden="true"></span>' +
          "</div>" +
        "</div>";

      host.appendChild(section);

      if (i < C.FEATURES.length - 1) {
        var line = document.createElement("span");
        line.className = "sectionline";
        line.setAttribute("aria-hidden", "true");
        host.appendChild(line);
      }
    }

    // Images are set through attachImage so a missing file falls back
    var imgs = host.querySelectorAll(".feature__media img");
    for (var m = 0; m < imgs.length; m++) {
      attachImage(imgs[m], imgs[m].getAttribute("src"));
    }
  }

  /* ---------------------------------------------------------------
     Projects
     --------------------------------------------------------------- */
  function buildProjectFilters() {
    var host = el("projectFilters");
    if (!host) return;

    var markup = "";
    for (var i = 0; i < C.PROJECT_FILTERS.length; i++) {
      var f = C.PROJECT_FILTERS[i];
      markup += '<button class="filter' + (f.value === "all" ? " is-active" : "") +
        '" type="button" data-filter="' + esc(f.value) + '"><span>' + esc(f.label) + "</span></button>";
    }
    host.innerHTML = markup;

    var buttons = host.querySelectorAll(".filter");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () {
        if (this.classList.contains("is-active")) return;
        for (var k = 0; k < buttons.length; k++) buttons[k].classList.remove("is-active");
        this.classList.add("is-active");
        activeFilter = this.getAttribute("data-filter");

        var grid = el("projectsGrid");
        var cards = grid.querySelectorAll(".card");
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-drawn");

        setTimeout(function () { renderProjects(true); }, cards.length ? 200 : 0);
      });
    }
  }

  function renderProjects(animate) {
    var grid = el("projectsGrid");
    var count = el("projectCount");
    if (!grid) return;

    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < PROJECTS.length; i++) {
      if (activeFilter === "all" || PROJECTS[i].category === activeFilter) visible.push(i);
    }

    if (count) {
      count.textContent = visible.length + " " + zgT(visible.length === 1 ? "projekt" : "projekte");
    }

    if (!visible.length) {
      grid.innerHTML = '<p class="grid__empty">' + esc(T.empty || "") + "</p>";
      return;
    }

    for (var v = 0; v < visible.length; v++) {
      (function (item, index, position) {
        var card = document.createElement("article");
        card.className = "card pcard reveal";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("data-delay", String(position % 3));
        card.setAttribute("aria-label", (T.viewService || "Shiko detajet për") + " " + item.name);

        var services = "";
        for (var s = 0; s < item.services.length; s++) {
          services += '<span class="chip">' + esc(item.services[s]) + "</span>";
        }

        card.innerHTML =
          '<figure class="pcard__figure">' +
            '<img class="pcard__photo" alt="' + esc(item.name) + '" loading="lazy">' +
            '<span class="pcard__tag">' + esc(item.category) + "</span>" +
          "</figure>" +
          '<div class="pcard__body">' +
            '<h3 class="pcard__name">' + esc(item.name) + "</h3>" +
            '<p class="pcard__meta">' +
              "<span>" + esc(item.type) + "</span>" +
              "<span>" + esc(item.location) + "</span>" +
              "<span>" + esc(item.year) + "</span>" +
            "</p>" +
            '<p class="pcard__summary">' + esc(item.summary) + "</p>" +
            '<div class="pcard__services">' + services + "</div>" +
          "</div>";

        attachImage(card.querySelector(".pcard__photo"), item.image);

        function open() { lastFocused = card; openProject(index); }
        card.addEventListener("click", open);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        });

        grid.appendChild(card);

        if (animate) {
          setTimeout(function () { card.classList.add("is-drawn"); }, 40 + position * 60);
        }
      })(PROJECTS[visible[v]], visible[v], v);
    }

    if (!animate && window.ZoneDrafting) window.ZoneDrafting.observe();
  }

  /* ---------------------------------------------------------------
     Why / sectors / process
     --------------------------------------------------------------- */
  function buildWhy() {
    setText("whyEyebrow", C.WHY.eyebrow);
    setText("whyTitle", C.WHY.title);
    setText("whyText", C.WHY.text);

    var grid = el("whyGrid");
    if (!grid) return;

    var markup = "";
    for (var i = 0; i < C.WHY.items.length; i++) {
      markup +=
        '<article class="card wcard reveal" data-delay="' + (i % 4) + '">' +
          '<span class="wcard__num">' + pad(i + 1) + "</span>" +
          '<h3 class="wcard__title">' + esc(C.WHY.items[i].title) + "</h3>" +
          '<p class="wcard__text">' + esc(C.WHY.items[i].text) + "</p>" +
        "</article>";
    }
    grid.innerHTML = markup;
  }

  function buildSectors() {
    setText("secEyebrow", C.SECTORS.eyebrow);
    setText("secTitle", C.SECTORS.title);

    var list = el("sectors");
    if (!list) return;

    var markup = "";
    for (var i = 0; i < C.SECTORS.items.length; i++) {
      markup += '<li class="reveal" data-delay="' + (i % 5) + '">' + esc(C.SECTORS.items[i]) + "</li>";
    }
    list.innerHTML = markup;
  }

  function buildProcess() {
    setText("prEyebrow", C.PROCESS.eyebrow);
    setText("prTitle", C.PROCESS.title);

    var list = el("steps");
    if (!list) return;

    var markup = "";
    for (var i = 0; i < C.PROCESS.steps.length; i++) {
      markup +=
        '<li class="step reveal" data-delay="' + (i % 4) + '">' +
          '<span class="step__num">HAPI ' + pad(i + 1) + "</span>" +
          '<h3 class="step__title">' + esc(C.PROCESS.steps[i].title) + "</h3>" +
          '<p class="step__text">' + esc(C.PROCESS.steps[i].text) + "</p>" +
        "</li>";
    }
    list.innerHTML = markup;
  }

  /* ---------------------------------------------------------------
     Quote form
     No backend: a validated submission opens the visitor's mail
     client with everything filled in. See README.
     --------------------------------------------------------------- */
  function buildQuoteForm() {
    var Q = C.QUOTE;
    setText("qEyebrow", Q.eyebrow);
    setText("qTitle", Q.title);
    setText("qText", Q.text);

    var form = el("quoteForm");
    if (!form) return;

    var chips = "";
    for (var i = 0; i < Q.serviceOptions.length; i++) {
      chips += '<button class="chiptoggle" type="button" data-service="' +
        esc(Q.serviceOptions[i]) + '" aria-pressed="false">' + esc(Q.serviceOptions[i]) + "</button>";
    }

    var options = '<option value="">—</option>';
    for (var o = 0; o < Q.objectTypes.length; o++) {
      options += '<option value="' + esc(Q.objectTypes[o]) + '">' + esc(Q.objectTypes[o]) + "</option>";
    }

    form.innerHTML =
      '<div class="form__grid">' +
        '<div><label class="form__label" for="qName">' + esc(Q.labels.name) + " <span>*</span></label>" +
          '<input class="form__input" id="qName" name="name" type="text" autocomplete="name" placeholder="' +
            esc(Q.placeholders.name) + '"><span class="form__error" data-error="name"></span></div>' +
        '<div><label class="form__label" for="qPhone">' + esc(Q.labels.phone) + "</label>" +
          '<input class="form__input" id="qPhone" name="phone" type="tel" autocomplete="tel" placeholder="' +
            esc(Q.placeholders.phone) + '"><span class="form__error" data-error="phone"></span></div>' +
      "</div>" +
      '<div class="form__grid">' +
        '<div><label class="form__label" for="qEmail">' + esc(Q.labels.email) + "</label>" +
          '<input class="form__input" id="qEmail" name="email" type="email" autocomplete="email" placeholder="' +
            esc(Q.placeholders.email) + '"><span class="form__error" data-error="email"></span></div>' +
        '<div><label class="form__label" for="qType">' + esc(Q.labels.objectType) + "</label>" +
          '<select class="form__select" id="qType" name="objectType">' + options + "</select></div>" +
      "</div>" +
      '<div class="form__row">' +
        '<span class="form__label">' + esc(Q.labels.services) + "</span>" +
        '<div class="form__chips" id="qServices">' + chips + "</div>" +
        '<span class="form__error" data-error="services"></span>' +
      "</div>" +
      '<div class="form__row">' +
        '<label class="form__label" for="qMessage">' + esc(Q.labels.message) + "</label>" +
        '<textarea class="form__textarea" id="qMessage" name="message" placeholder="' +
          esc(Q.placeholders.message) + '"></textarea>' +
        '<span class="form__error" data-error="message"></span>' +
      "</div>" +
      '<div class="form__actions">' +
        '<button class="btn btn--primary" type="submit"><span>' + esc(Q.labels.submit) + "</span></button>" +
        '<span class="form__callnote">' + esc(Q.labels.orCall) + ' <a href="tel:' +
          esc(C.CALL_PHONE) + '">' + esc(C.DISPLAY_PHONE) + "</a></span>" +
      "</div>" +
      '<div id="qSuccess"></div>';

    // Chip toggles
    var chipNodes = form.querySelectorAll(".chiptoggle");
    for (var c = 0; c < chipNodes.length; c++) {
      chipNodes[c].addEventListener("click", function () {
        var on = this.classList.toggle("is-on");
        this.setAttribute("aria-pressed", String(on));
        clearError(form, "services");
      });
    }

    // Clear an error as soon as the visitor starts fixing it
    var inputs = form.querySelectorAll("input, textarea, select");
    for (var n = 0; n < inputs.length; n++) {
      inputs[n].addEventListener("input", function () {
        clearError(form, this.getAttribute("name"));
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submitQuote(form);
    });
  }

  function setError(form, field, message) {
    var node = form.querySelector('[data-error="' + field + '"]');
    if (node) node.textContent = message;
  }

  function clearError(form, field) {
    if (!field) return;
    setError(form, field, "");
    var input = form.querySelector('[name="' + field + '"]');
    if (input && input.classList) input.classList.remove("is-invalid");
  }

  function selectedServices(form) {
    var out = [];
    var on = form.querySelectorAll(".chiptoggle.is-on");
    for (var i = 0; i < on.length; i++) out.push(on[i].getAttribute("data-service"));
    return out;
  }

  function submitQuote(form) {
    var Q = C.QUOTE;
    var V = Q.validation;

    var name = form.querySelector("#qName").value.trim();
    var phone = form.querySelector("#qPhone").value.trim();
    var email = form.querySelector("#qEmail").value.trim();
    var type = form.querySelector("#qType").value;
    var message = form.querySelector("#qMessage").value.trim();
    var services = selectedServices(form);

    var ok = true;
    var firstBad = null;

    function fail(field, msg, node) {
      setError(form, field, msg);
      if (node && node.classList) node.classList.add("is-invalid");
      ok = false;
      if (!firstBad) firstBad = node;
    }

    ["name", "phone", "email", "services", "message"].forEach(function (f) {
      clearError(form, f);
    });

    if (!name) fail("name", V.name, form.querySelector("#qName"));

    if (!phone) {
      fail("phone", V.phone, form.querySelector("#qPhone"));
    } else if (phone.replace(/\D/g, "").length < 8) {
      fail("phone", V.phoneFormat, form.querySelector("#qPhone"));
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      fail("email", V.email, form.querySelector("#qEmail"));
    }

    if (!services.length) fail("services", V.services, form.querySelector("#qServices"));
    if (message.length < 10) fail("message", V.message, form.querySelector("#qMessage"));

    if (!ok) {
      if (firstBad && firstBad.focus) firstBad.focus();
      return;
    }

    // Compose the email body in Albanian
    var body =
      zgT("Emri: ") + name + "\n" +
      zgT("Telefoni: ") + phone + "\n" +
      (email ? zgT("Email: ") + email + "\n" : "") +
      (type ? zgT("Lloji i objektit: ") + type + "\n" : "") +
      zgT("Shërbimet: ") + services.join(", ") + "\n\n" +
      zgT("Përshkrimi:\n") + message + "\n";

    var href = "mailto:" + C.EMAIL +
      "?subject=" + encodeURIComponent(zgT("Kërkesë për ofertë — ") + name) +
      "&body=" + encodeURIComponent(body);

    var success = el("qSuccess");
    if (success) {
      success.innerHTML =
        '<div class="form__success">' +
          "<strong>" + esc(Q.successTitle) + "</strong>" +
          "<span>" + esc(Q.successText) + "</span>" +
        "</div>";
    }

    window.location.href = href;
  }

  /* ---------------------------------------------------------------
     Detail panel
     --------------------------------------------------------------- */
  function openService(index) {
    var s = C.SERVICES[index];
    if (!s) return;

    var items = "";
    for (var i = 0; i < s.items.length; i++) items += "<li>" + esc(s.items[i]) + "</li>";

    showDetail(
      '<div class="detail__body">' +
        '<p class="detail__eyebrow">' + esc(T.services || "Shërbimet") + "</p>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(s.title) + "</h2>" +
        '<p class="detail__headline">' + esc(s.headline) + "</p>" +
        '<p class="detail__text">' + esc(s.text) + "</p>" +
        '<p class="detail__subhead">' + esc(T.scope || "Fushëveprimi") + "</p>" +
        '<ul class="detail__list">' + items + "</ul>" +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#oferta" data-close><span>' +
            esc(T.requestQuote || "Kërko ofertë") + "</span></a>" +
          '<a class="btn btn--ghost" href="tel:' + esc(C.CALL_PHONE) + '">' +
            esc(C.DISPLAY_PHONE) + "</a>" +
        "</div>" +
      "</div>"
    );
  }

  function spec(label, value) {
    return '<div class="detail__spec">' +
      '<span class="detail__spec-label">' + esc(label) + "</span>" +
      '<span class="detail__spec-value">' + esc(value == null ? "—" : value) + "</span>" +
    "</div>";
  }

  function openProject(index) {
    var p = PROJECTS[index];
    if (!p) return;

    var services = "";
    for (var i = 0; i < p.services.length; i++) services += "<li>" + esc(p.services[i]) + "</li>";

    showDetail(
      '<img class="detail__photo" alt="' + esc(p.name) + '">' +
      '<div class="detail__body">' +
        '<p class="detail__eyebrow">' + esc(p.category) + "</p>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(p.name) + "</h2>" +
        '<div class="detail__specs">' +
          spec(T.projectType || "Lloji i objektit", p.type) +
          spec(T.projectLocation || "Lokacioni", p.location) +
          spec(T.projectYear || "Viti", p.year) +
        "</div>" +
        '<p class="detail__text">' + esc(p.summary) + "</p>" +
        '<p class="detail__subhead">' + esc(T.projectServices || "Shërbimet e realizuara") + "</p>" +
        '<ul class="detail__list">' + services + "</ul>" +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#oferta" data-close><span>' +
            esc(T.requestQuote || "Kërko ofertë") + "</span></a>" +
        "</div>" +
      "</div>",
      p.image, p.name
    );
  }

  function showDetail(markup, image, alt) {
    var panel = el("detail");
    var body = el("detailBody");
    if (!panel || !body) return;

    body.innerHTML = markup;

    if (image) {
      var img = body.querySelector(".detail__photo");
      if (img) { img.alt = alt || ""; attachImage(img, image); }
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var close = panel.querySelector(".detail__close");
    if (close) close.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;

    panel.addEventListener("click", function (e) {
      var closer = e.target.closest("[data-close]");
      if (closer) {
        // A CTA inside the panel closes it and then jumps to the anchor
        if (closer.tagName === "A" && closer.getAttribute("href")) {
          closeDetail();
          return;
        }
        closeDetail();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDetail();
    });
  }

  /* --------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    buildNav();
    buildHero();
    buildServices();
    buildTimeline();
    buildSystems();
    buildFeatures();
    buildProjectFilters();
    renderProjects(false);
    buildWhy();
    buildSectors();
    buildProcess();
    buildQuoteForm();
    initDetail();

    if (window.ZoneDrafting) window.ZoneDrafting.observe();
  });
})();
