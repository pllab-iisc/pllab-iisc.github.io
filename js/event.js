// Shared by every event page in events/

(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function when(t) {
    return '<span class="when"><span class="time">' + esc(t.time) + "</span>" +
      (t.actual ? '<span class="actual" title="Actual time">' + esc(t.actual) + "</span>" : "") + "</span>";
  }

  function talk(t) {
    if (t.cancelled) {
      return '<li class="slot cancelled">' + when(t) + '<p class="cancelled-note">Talk cancelled</p></li>';
    }
    const title = t.title
      ? '<h4 class="talk-title">' + esc(t.title) + "</h4>"
      : '<h4 class="talk-title tba">Title to be announced</h4>';
    const meta = [];
    if (t.speakers) meta.push('<span class="speakers">' + esc(t.speakers) + "</span>");
    if (t.kind) meta.push('<span class="kind">' + esc(t.kind) + "</span>");
    const abstract = t.abstract
      ? "<details><summary>Abstract</summary><p>" + esc(t.abstract) + "</p></details>"
      : "";
    return '<li class="slot">' + when(t) +
      "<div>" + title + (meta.length ? '<p class="talk-meta">' + meta.join("") + "</p>" : "") + abstract + "</div></li>";
  }

  function render() {
    const out = document.getElementById("programme-list");
    if (!out || typeof PROGRAMME === "undefined") return;
    let html = "";
    let open = false;
    PROGRAMME.forEach(function (item) {
      if (item.session !== undefined) {
        if (open) html += "</ol></section>";
        html += '<section class="session"><header class="session-head"><h3>' + esc(item.session) + "</h3>" +
          '<p class="chair">Session Chair: ' + (item.chair ? esc(item.chair) : "to be announced") + "</p></header><ol>";
        open = true;
      } else if (item.pause) {
        if (open) { html += "</ol></section>"; open = false; }
        html += '<p class="pause">' + when(item) + "<span>" + esc(item.pause) + "</span></p>";
      } else {
        if (!open) { html += '<section class="session"><ol>'; open = true; }
        html += talk(item);
      }
    });
    if (open) html += "</ol></section>";
    out.innerHTML = html;
  }

  // Photos: a grid of thumbnails; a click opens a full-screen viewer that scrolls sideways through them
  function photos() {
    const grid = document.getElementById("photo-grid");
    if (!grid || typeof PHOTOS === "undefined" || !PHOTOS.length) return;
    const dir = typeof PHOTO_DIR === "undefined" ? "" : PHOTO_DIR;

    const section = document.getElementById("photos");
    if (section) section.hidden = false;
    const link = document.querySelector('a[href="#photos"]');
    if (link) link.hidden = false;

    grid.innerHTML = PHOTOS.map(function (ph, i) {
      return '<li><button type="button" data-index="' + i + '" aria-label="View photo ' + (i + 1) + ' of ' + PHOTOS.length + '">' +
        '<img src="' + esc(dir + ph.file) + '" alt="' + esc(ph.alt || "") + '" loading="lazy" decoding="async"></button></li>';
    }).join("");

    const viewer = document.createElement("dialog");
    viewer.className = "photo-viewer";
    viewer.setAttribute("aria-label", "Photos");
    viewer.innerHTML =
      '<ul class="viewer-strip">' + PHOTOS.map(function (ph) {
        return '<li><img src="' + esc(dir + ph.file) + '" alt="' + esc(ph.alt || "") + '" loading="lazy" decoding="async"></li>';
      }).join("") + "</ul>" +
      '<button type="button" class="viewer-btn viewer-close" aria-label="Close">&times;</button>' +
      '<button type="button" class="viewer-btn viewer-prev" aria-label="Previous photo">&lsaquo;</button>' +
      '<button type="button" class="viewer-btn viewer-next" aria-label="Next photo">&rsaquo;</button>' +
      '<p class="viewer-count" aria-live="polite"></p>';
    document.body.appendChild(viewer);

    const strip = viewer.querySelector(".viewer-strip");
    const prev = viewer.querySelector(".viewer-prev");
    const next = viewer.querySelector(".viewer-next");
    const count = viewer.querySelector(".viewer-count");
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function current() { return Math.round(strip.scrollLeft / strip.clientWidth) || 0; }
    function update() {
      const i = current();
      count.textContent = (i + 1) + " / " + PHOTOS.length;
      prev.disabled = i === 0;
      next.disabled = i === PHOTOS.length - 1;
    }
    function go(i, animate) {
      i = Math.max(0, Math.min(PHOTOS.length - 1, i));
      strip.scrollTo({ left: i * strip.clientWidth, behavior: animate && smooth ? "smooth" : "auto" });
    }

    grid.addEventListener("click", function (e) {
      const b = e.target.closest("button[data-index]");
      if (!b) return;
      document.documentElement.classList.add("viewer-open");
      viewer.showModal();
      go(parseInt(b.dataset.index, 10), false);
      update();
    });
    viewer.addEventListener("close", function () {
      document.documentElement.classList.remove("viewer-open");
    });
    // clicking anywhere except a photo or a button closes the viewer
    viewer.addEventListener("click", function (e) {
      if (!e.target.closest("img, button")) viewer.close();
    });
    viewer.querySelector(".viewer-close").addEventListener("click", function () { viewer.close(); });
    prev.addEventListener("click", function () { go(current() - 1, true); });
    next.addEventListener("click", function () { go(current() + 1, true); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(current() - 1, true); e.preventDefault(); }
      if (e.key === "ArrowRight") { go(current() + 1, true); e.preventDefault(); }
    });
    let t;
    strip.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(update, 60); });
    window.addEventListener("resize", function () { if (viewer.open) go(current(), false); });
  }

  function init() { render(); photos(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
