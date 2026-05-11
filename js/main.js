(function () {
  var grid = document.getElementById("portfolio-grid");
  var header = document.querySelector(".site-header");
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCap = document.getElementById("lightbox-caption");
  var closeBtn = document.getElementById("lightbox-close");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var lightboxOk = !!(lightbox && lightboxImg && lightboxCap && closeBtn);

  var tweaksToggle = document.getElementById("tweaks-toggle");
  var tweaksSheet = document.getElementById("tweaks-sheet");
  var tweaksDensity = document.getElementById("tweaks-density");
  var tweaksMotion = document.getElementById("tweaks-motion");

  function setHeaderElevated() {
    if (!header) return;
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    header.setAttribute("data-elevated", y > 8 ? "true" : "false");
  }

  setHeaderElevated();
  window.addEventListener(
    "scroll",
    function () {
      setHeaderElevated();
    },
    { passive: true }
  );

  function setActiveFilter(btn) {
    filterButtons.forEach(function (b) {
      b.classList.toggle("is-active", b === btn);
    });
  }

  function applyFilter(cat) {
    if (!grid) return;
    var items = grid.querySelectorAll(".portfolio-card");
    items.forEach(function (el) {
      var show = cat === "all" || el.getAttribute("data-category") === cat;
      el.setAttribute("data-hidden", show ? "false" : "true");
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setActiveFilter(btn);
      applyFilter(btn.getAttribute("data-filter") || "all");
    });
  });

  function openLightbox(src, caption, alt) {
    if (!lightboxOk) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxCap.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxOk) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("hidden", "hidden");
    lightboxImg.removeAttribute("src");
    lightboxImg.alt = "";
    document.body.style.overflow = "";
  }

  if (grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".portfolio-card");
      if (!card || !grid.contains(card)) return;
      var src = card.getAttribute("data-src");
      var cap = card.getAttribute("data-caption");
      var img = card.querySelector("img");
      var alt = img ? img.getAttribute("alt") : "";
      if (src) openLightbox(src, cap, alt);
    });
  }

  if (lightboxOk) {
    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    });
  }

  var placeholderSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">' +
    '<rect fill="#eceae4" width="1200" height="900"/>' +
    '<text x="600" y="430" text-anchor="middle" fill="#3d4556" font-family="Plus Jakarta Sans,Microsoft YaHei,sans-serif" font-size="28" font-weight="700">' +
    "图片未找到" +
    "</text>" +
    '<text x="600" y="475" text-anchor="middle" fill="#5c6478" font-family="Plus Jakarta Sans,Microsoft YaHei,sans-serif" font-size="18">' +
    "请将文件放入 images/ 并与 index.html 中文件名一致" +
    "</text></svg>";

  if (grid) {
    grid.querySelectorAll(".portfolio-card img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(placeholderSvg);
        img.alt = "占位：请放入作品图片文件";
      });
    });
  }

  /* In-page anchors: avoid scrollIntoView (per web-design-engineer skill) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.pushState(null, "", "#" + id);
    });
  });

  /* Tweaks */
  var LS_D = "portfolio-tweaks-density";
  var LS_M = "portfolio-tweaks-motion";

  function applyDensity(v) {
    document.body.classList.remove("density-compact", "density-comfortable");
    document.body.classList.add(v === "compact" ? "density-compact" : "density-comfortable");
    if (tweaksDensity) tweaksDensity.value = v === "compact" ? "compact" : "comfortable";
  }

  function applyMotionReduce(on) {
    document.body.classList.toggle("tweaks-force-reduce", !!on);
    if (tweaksMotion) tweaksMotion.checked = !!on;
  }

  if (tweaksDensity) {
    tweaksDensity.addEventListener("change", function () {
      var v = tweaksDensity.value === "compact" ? "compact" : "comfortable";
      try {
        localStorage.setItem(LS_D, v);
      } catch (err) {}
      applyDensity(v);
    });
  }

  if (tweaksMotion) {
    tweaksMotion.addEventListener("change", function () {
      var on = tweaksMotion.checked;
      try {
        localStorage.setItem(LS_M, on ? "1" : "0");
      } catch (err) {}
      applyMotionReduce(on);
    });
  }

  if (tweaksToggle && tweaksSheet) {
    tweaksToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = tweaksSheet.hasAttribute("hidden");
      if (open) {
        tweaksSheet.removeAttribute("hidden");
        tweaksToggle.setAttribute("aria-expanded", "true");
      } else {
        tweaksSheet.setAttribute("hidden", "hidden");
        tweaksToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("click", function (e) {
    if (!tweaksSheet || !tweaksToggle) return;
    var panel = document.getElementById("tweaks-panel");
    if (!panel || panel.contains(e.target)) return;
    tweaksSheet.setAttribute("hidden", "hidden");
    tweaksToggle.setAttribute("aria-expanded", "false");
  });

  try {
    var d = localStorage.getItem(LS_D);
    if (d === "compact" || d === "comfortable") applyDensity(d);
    var m = localStorage.getItem(LS_M);
    if (m === "1") applyMotionReduce(true);
  } catch (err) {}

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyMotionReduce(true);
  }
})();
