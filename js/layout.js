// Small DOM helper, global so the page scripts (people.js, alumni.js, courses.js, pubs.js) can use it.
// Those scripts load with "defer", so they always run after this file.
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

(function () {
  "use strict";

  const body = document.body;
  const root = body.dataset.root || "";
  const page = body.dataset.page || "";
  const onHome = page === "home";
  const home = onHome ? "" : root + "index.html";

  const docEl = document.documentElement;
  const KEY = "theme";
  const systemLight = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;

  function savedTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveTheme(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode: the choice lasts for this page only */ }
  }
  function currentTheme() {
    return docEl.dataset.theme || (systemLight && systemLight.matches ? "light" : "dark");
  }

  // Apply a saved choice straight away, before the page is drawn
  const saved = savedTheme();
  if (saved === "light" || saved === "dark") docEl.dataset.theme = saved;

  const ICON_SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const ICON_MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.4A8.5 8.5 0 1 1 10.6 3.5a6.6 6.6 0 0 0 9.9 9.9z"/></svg>';

  // The button shows the theme it switches to
  function syncToggle() {
    const light = currentTheme() === "light";
    const label = light ? "Switch to dark theme" : "Switch to light theme";
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.innerHTML = light ? ICON_MOON : ICON_SUN;
      btn.setAttribute("aria-label", label);
      btn.title = label;
    });
  }

  // Browser bar colour on phones
  function syncThemeColor() {
    if (!docEl.dataset.theme) return; // the media-specific <meta> tags handle the system setting
    const colour = docEl.dataset.theme === "light" ? "#ffffff" : "#000000";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.content = colour; });
  }

  function toggleTheme() {
    const next = currentTheme() === "light" ? "dark" : "light";
    docEl.dataset.theme = next;
    saveTheme(next);
    syncToggle();
    syncThemeColor();
  }

  if (systemLight) {
    if (systemLight.addEventListener) systemLight.addEventListener("change", syncToggle);
    else if (systemLight.addListener) systemLight.addListener(syncToggle);
  }

  function addToggle(container) {
    if (!container || container.querySelector(".theme-toggle")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    btn.addEventListener("click", toggleTheme);
    container.appendChild(btn);
  }

  /* ---------- Header and footer ---------- */
  const NAV = [
    ["home",         "Home",         root + "index.html"],
    ["people",       "People",       root + "people.html"],
    ["publications", "Publications", root + "publications.html"],
    ["courses",      "Courses",      root + "courses.html"]
  ];

  const nav = NAV.map(function (n) {
    const current = n[0] === page ? ' aria-current="page"' : "";
    return '<a href="' + n[2] + '"' + current + ">" + n[1] + "</a>";
  }).join("\n      ");

  // Single-colour logo mark; the light theme darkens it (see --logo-filter in css/base.css)
  function logo(size) {
    return '<img class="logo-mark" src="' + root + 'images/logo-mark-light.png" alt="" width="' + size + '" height="' + size + '">';
  }

  const HEADER =
    '<div class="wrap topbar-inner">' +
    '  <a class="brand" href="' + (onHome ? "#top" : home) + '">' +
    '    ' + logo(34) +
    '    <span class="brand-name">PL Lab</span><span class="brand-inst">IISc</span>' +
    "  </a>" +
    '  <div class="topbar-end">' +
    '    <nav aria-label="Sections">' + nav + "</nav>" +
    "  </div>" +
    "</div>";

  const FOOTER =
    '<div class="wrap footer-inner">' +
    '  <div class="footer-brand">' +
    '    <a class="footer-home" href="' + (onHome ? "#top" : home) + '" aria-label="Programming Languages Lab home">' + logo(44) + "</a>" +
    "    <address>" +
    "      Programming Languages Lab<br>" +
    "      Department of Computer Science and Automation<br>" +
    "      Indian Institute of Science, Bangalore 560 012" +
    "    </address>" +
    "  </div>" +
    '  <div class="footer-links">' +
    '    <a href="https://www.csa.iisc.ac.in/"><img src="' + root + 'images/csa-logo.png" alt="" height="40">CSA</a>' +
    '    <a href="https://iisc.ac.in/"><img src="' + root + 'images/iisc-logo.png" alt="" height="40">IISc</a>' +
    "  </div>" +
    "</div>";

  // Pages with their own header (such as event pages) keep it; the others get the lab header
  const header = document.getElementById("site-header");
  if (header) {
    if (!header.children.length) header.innerHTML = HEADER;
    addToggle(header.querySelector(".topbar-end") || header.querySelector(".topbar-inner") || header);
  }
  syncToggle();
  syncThemeColor();

  function fillFooter() {
    const footer = document.getElementById("site-footer");
    if (footer) footer.innerHTML = FOOTER;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fillFooter);
  } else {
    fillFooter();
  }
})();
