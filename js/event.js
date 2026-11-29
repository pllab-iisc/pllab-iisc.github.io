// Shared by every event page in events/: draws the programme. Photos are drawn by js/photos.js.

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
    // a talk with no time (and no actual time) drops the time column
    const timed = t.time || t.actual;
    return '<li class="slot' + (timed ? "" : " untimed") + '">' + (timed ? when(t) : "") +
      "<div>" + title + (meta.length ? '<p class="talk-meta">' + meta.join("") + "</p>" : "") + abstract + "</div></li>";
  }

  function render() {
    const out = document.getElementById("programme-list");
    if (!out) return;
    const has = typeof PROGRAMME !== "undefined" && PROGRAMME.length > 0;
    const section = document.getElementById("programme");
    if (section) section.hidden = !has;
    const link = document.querySelector('a[href="#programme"]');
    if (link) link.hidden = !has;
    if (!has) return;
    let html = "";
    let open = false;
    PROGRAMME.forEach(function (item) {
      if (item.session !== undefined) {
        if (open) html += "</ol></section>";
        // no chair key: no chair line; chair: "" shows "to be announced"
        const chair = item.chair === undefined ? "" :
          '<p class="chair">Session Chair: ' + (item.chair ? esc(item.chair) : "to be announced") + "</p>";
        html += '<section class="session"><header class="session-head"><h3>' + esc(item.session) + "</h3>" +
          chair + "</header><ol>";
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
