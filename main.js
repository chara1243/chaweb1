/* ==========================================================================
   main.js — site-wide behaviour
   Theme toggle · mobile nav · scroll reveal · back-to-top ·
   publication filters · contact form · footer year
   No dependencies. Works on GitHub Pages as a static file.
   ========================================================================== */

/* ---------------------------------------------------------------
   SITE CONFIGURATION — edit these two lines only
   --------------------------------------------------------------- */
const SITE_CONFIG = {
  /**
   * Contact form endpoint.
   * 1. Create a free form at https://formspree.io (sign up with your email).
   * 2. Create a new form and copy its endpoint, e.g. "https://formspree.io/f/abcdwxyz".
   * 3. Paste it below, between the quotes. Commit & push — the form works.
   * Until you do this, the form opens a pre-filled email in the visitor's
   * mail app instead (a graceful fallback that always works).
   */
  contactEndpoint: "",

  /** Email used by the mailto fallback of the contact form. */
  contactEmail: "cbhattarai54@gmail.com"
};

(function () {
  "use strict";

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. THEME (light / dark) ---------- */
  var THEME_KEY = "cb-portfolio-theme";

  function appliedTheme() {
    return doc.getAttribute("data-theme") || "light";
  }

  function setTheme(theme, persist) {
    doc.setAttribute("data-theme", theme);
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) {} }
    // update toggle buttons anywhere on the page
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-pressed", theme === "dark");
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
    // update meta theme-color for mobile browser chrome
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#202720" : "#F6F3EC");
    // let map.js (and anything else) react
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
  }

  // The initial data-theme attribute is set inline in <head> (no flash).
  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(appliedTheme() === "dark" ? "light" : "dark", true);
    });
  });
  setTheme(appliedTheme(), false); // sync button states with current theme

  /* ---------- 2. MOBILE NAVIGATION ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");

  function closeNav() {
    if (!siteNav) return;
    siteNav.classList.remove("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    // close on link click
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    // close with Escape and return focus to the button
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
    // close when resizing up to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100) closeNav();
    });
  }

  /* ---------- 3. STICKY HEADER SHADOW + BACK-TO-TOP ---------- */
  var header = document.querySelector(".site-header");
  var backTop = document.querySelector(".back-top");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (backTop) backTop.classList.toggle("is-visible", y > 600);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      document.querySelector(".skip-link") && document.querySelector(".skip-link").focus();
    });
  }

  /* ---------- 4. SCROLL-TRIGGERED REVEAL ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in-view"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- 5. PUBLICATION FILTERING (publications.html) ---------- */
  var filterBar = document.querySelector("[data-pub-filters]");
  if (filterBar) {
    var pubItems = Array.prototype.slice.call(document.querySelectorAll(".pub-item"));
    var yearSel = document.getElementById("filter-year");
    var typeChips = Array.prototype.slice.call(filterBar.querySelectorAll('[data-filter-type] .chip'));
    var topicSel = document.getElementById("filter-topic");
    var searchInput = document.getElementById("pub-search");
    var noResults = document.querySelector(".no-results");

    // collapse "Conference participation" section titles when empty
    var sectionTitles = Array.prototype.slice.call(document.querySelectorAll("[data-pub-section]"));

    function currentFilters() {
      var activeType = "all";
      typeChips.forEach(function (c) {
        if (c.getAttribute("aria-pressed") === "true") activeType = c.dataset.type;
      });
      return {
        year: yearSel ? yearSel.value : "all",
        type: activeType,
        topic: topicSel ? topicSel.value : "all",
        q: searchInput ? searchInput.value.trim().toLowerCase() : ""
      };
    }

    function applyFilters() {
      var f = currentFilters();
      var visibleCount = 0;
      var visibleBySection = {};

      pubItems.forEach(function (item) {
        var ok = true;
        if (f.year !== "all" && item.dataset.year !== f.year) ok = false;
        if (ok && f.type !== "all" && item.dataset.type !== f.type) ok = false;
        if (ok && f.topic !== "all" && ("," + (item.dataset.topics || "") + ",").indexOf("," + f.topic + ",") === -1) ok = false;
        if (ok && f.q) {
          var hay = (item.textContent + " " + (item.dataset.search || "")).toLowerCase();
          if (hay.indexOf(f.q) === -1) ok = false;
        }
        item.classList.toggle("is-hidden", !ok);
        if (ok) {
          visibleCount++;
          var t = item.dataset.type;
          visibleBySection[t] = (visibleBySection[t] || 0) + 1;
        }
      });

      // hide section headings whose items are all filtered out
      sectionTitles.forEach(function (titleEl) {
        var t = titleEl.dataset.pubSection;
        titleEl.style.display = visibleBySection[t] ? "" : "none";
      });

      if (noResults) noResults.classList.toggle("is-visible", visibleCount === 0);
    }

    typeChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        typeChips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        applyFilters();
      });
    });
    [yearSel, topicSel].forEach(function (sel) {
      if (sel) sel.addEventListener("change", applyFilters);
    });
    if (searchInput) {
      var debounce;
      searchInput.addEventListener("input", function () {
        clearTimeout(debounce);
        debounce = setTimeout(applyFilters, 160);
      });
    }
    applyFilters();
  }

  /* ---------- 6. PROJECT STATUS FILTER (projects.html) ---------- */
  var projFilterBar = document.querySelector("[data-project-filters]");
  if (projFilterBar) {
    // exclude the filter chips themselves — they also carry data-status
    var projCards = Array.prototype.slice.call(document.querySelectorAll("[data-status]:not(.chip)"));
    var statusChips = Array.prototype.slice.call(projFilterBar.querySelectorAll(".chip"));
    statusChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        statusChips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        var v = chip.dataset.status || "all";
        projCards.forEach(function (card) {
          var show = v === "all" || card.dataset.status === v;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- 7. CONTACT FORM ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");

    function showStatus(kind, msg) {
      if (!status) return;
      status.className = "form-status is-visible " + kind;
      status.textContent = msg;
    }

    function validate() {
      var ok = true;
      ["cf-name", "cf-email", "cf-subject", "cf-message"].forEach(function (id) {
        var input = document.getElementById(id);
        var field = input ? input.closest(".form-field") : null;
        if (!input || !field) return;
        var bad = !input.value.trim() ||
          (id === "cf-email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim()));
        field.classList.toggle("has-error", bad);
        if (bad) ok = false;
      });
      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        showStatus("error", "Please complete the highlighted fields with a valid email address.");
        return;
      }
      var data = new FormData(form);

      if (SITE_CONFIG.contactEndpoint && SITE_CONFIG.contactEndpoint.indexOf("YOUR-FORM-ID") === -1) {
        // live endpoint configured — send via fetch (Formspree-compatible)
        fetch(SITE_CONFIG.contactEndpoint, {
          method: "POST",
          body: data,
          headers: { "Accept": "application/json" }
        }).then(function (res) {
          if (res.ok) {
            showStatus("success", "Thank you — your message has been sent. Charan will reply as soon as possible.");
            form.reset();
          } else {
            res.json().catch(function () {}).then(function (j) {
              showStatus("error", (j && j.errors && j.errors[0] && j.errors[0].message) ||
                "Something went wrong sending the message. Please email cbhattarai54@gmail.com directly.");
            });
          }
        }).catch(function () {
          showStatus("error", "Network error — please email cbhattarai54@gmail.com directly.");
        });
      } else {
        // graceful fallback: open the visitor's email app, pre-filled
        var subject = encodeURIComponent("[Website] " + (data.get("subject") || "Inquiry"));
        var body = encodeURIComponent(
          "Name: " + (data.get("name") || "") + "\n" +
          "Email: " + (data.get("email") || "") + "\n" +
          "Organization: " + (data.get("organization") || "") + "\n\n" +
          (data.get("message") || "")
        );
        window.location.href = "mailto:" + SITE_CONFIG.contactEmail + "?subject=" + subject + "&body=" + body;
        showStatus("info", "Your email app should now open with the message pre-filled. " +
          "To send messages directly from this page instead, see the Formspree setup step in README.md (2 minutes).");
      }
    });
  }

  /* ---------- 8. FOOTER YEAR ---------- */
  // NOTE: uses data-current-year (NOT data-year) — publication cards carry
  // data-year metadata for the filters and must never be overwritten.
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 9. EXPOSE theme setter for map.js ---------- */
  window.__setSiteTheme = setTheme;
})();
