/* ==========================================================================
   gallery.js — fieldwork gallery: category filter + accessible lightbox
   Used on fieldwork.html. Lightbox reads metadata from the clicked
   figure's data attributes, so adding a photo needs no JS changes.
   Keyboard: Enter/Space opens, ← → navigate, Esc closes, focus is kept.
   ========================================================================== */

(function () {
  "use strict";

  var gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;

  var items = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-item"));
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-filters] .chip"));

  /* ---------- category filter ---------- */
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      var cat = chip.dataset.filter || "all";
      items.forEach(function (item) {
        var show = cat === "all" || item.dataset.category === cat;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  var backdrop = lightbox.querySelector(".lightbox-backdrop");
  var panel = lightbox.querySelector(".lightbox-panel");
  var lbImg = lightbox.querySelector(".lb-image");
  var lbTitle = lightbox.querySelector(".lb-title");
  var lbDesc = lightbox.querySelector(".lb-desc");
  var lbLocation = lightbox.querySelector(".lb-location");
  var lbDate = lightbox.querySelector(".lb-date");
  var lbActivity = lightbox.querySelector(".lb-activity");
  var closeBtn = lightbox.querySelector(".lb-close");
  var prevBtn = lightbox.querySelector(".lb-prev");
  var nextBtn = lightbox.querySelector(".lb-next");

  var visibleList = [];
  var currentIndex = -1;
  var lastFocused = null;

  function visibleItems() {
    return items.filter(function (i) { return !i.classList.contains("is-hidden"); });
  }

  function render(item) {
    var img = item.querySelector("img");
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.getAttribute("alt") || "";
    lbTitle.textContent = item.dataset.title || "";
    lbDesc.textContent = item.dataset.description || "";
    lbLocation.textContent = item.dataset.location || "";
    lbDate.textContent = item.dataset.date || "";
    lbActivity.textContent = item.dataset.activity || "";
    var cap = item.querySelector(".gi-placeholder-tag");
    lightbox.querySelector(".lb-placeholder-note").style.display = cap ? "" : "none";
  }

  function open(item) {
    lastFocused = document.activeElement;
    visibleList = visibleItems();
    currentIndex = visibleList.indexOf(item);
    render(item);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function close() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKeydown);
    if (lastFocused) lastFocused.focus();
  }

  function step(delta) {
    if (!visibleList.length) return;
    currentIndex = (currentIndex + delta + visibleList.length) % visibleList.length;
    render(visibleList[currentIndex]);
  }

  function onKeydown(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      // simple focus trap inside the lightbox
      var focusables = [closeBtn, prevBtn, nextBtn];
      var idx = focusables.indexOf(document.activeElement);
      if (e.shiftKey && (idx === 0 || idx === -1)) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
      else if (!e.shiftKey && idx === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
    }
  }

  items.forEach(function (item) {
    item.addEventListener("click", function () { open(item); });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(item); }
    });
  });

  closeBtn.addEventListener("click", close);
  backdrop.addEventListener("click", close);
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });
})();
