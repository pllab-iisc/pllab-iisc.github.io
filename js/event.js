// Shared by every event page in events/

(function () {
  "use strict";

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function talk(t) {
    const title = t.title
      ? '<h4 class="talk-title">' + esc(t.title) + "</h4>"
      : '<h4 class="talk-title tba">Title to be announced</h4>';
    const meta = [];
    if (t.speakers) meta.push('<span class="speakers">' + esc(t.speakers) + "</span>");
    if (t.kind) meta.push('<span class="kind">' + esc(t.kind) + "</span>");
    const abstract = t.abstract
      ? "<details><summary>Abstract</summary><p>" + esc(t.abstract) + "</p></details>"
      : "";
    return '<li class="slot"><span class="time">' + esc(t.time) + "</span>" +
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
        html += '<p class="pause"><span class="time">' + esc(item.time) + "</span><span>" + esc(item.pause) + "</span></p>";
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
