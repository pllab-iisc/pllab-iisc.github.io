# Programming Languages Lab, IISc Bangalore
Website of the Programming Languages Lab, Department of Computer Science and Automation, IISc Bangalore.

It has plain HTML, CSS and JavaScript with no build step. GitHub Pages serves `index.html` from the `main` branch.

Most content (people, courses, publications, alumni) and the shared header and footer live in small JavaScript data files under `js/`. To add or change an entry, you usually edit one line in one file; the HTML pages do not need to change.

## Files
```
index.html            Home page: hero, Photos, News, Research, Joining the lab
courses.html          All courses with past offerings
publications.html     All publications, or one topic at a time
people.html           Faculty, current members and alumni
css/
  base.css            Shared by every page: colours, fonts, header, hero, headings, name lists, footer
  home.css            Home page only: the hero's cursor, page buttons and lattice, news, research, joining
  courses.css         Course cards
  people.css          People page: faculty cards, member photos, alumni list
  publications.css    Year / topic tabs and the paper list
  event.css           Shared by every event page: event details, programme, participant list
  photos.css          Photo strip and full-screen photo viewer (home page and event pages)
events/               One page per event, each with its own programme file:
  iiitb-iisc-meetup-2026.html   IIITB - IISc Meetup, 28 November 2026
  iiitb-iisc-meetup-2026.js     Programme and photo list for the above
  open-day-2024.html / .js      IISc Open Day, 24 February 2024
  open-day-2025.html / .js      IISc Open Day, 1 March 2025
  open-day-2026.html / .js      IISc Open Day, 7 March 2026
js/
  layout.js           Header (nav) and footer for every page, and the el() helper the other scripts use
  event.js            Shared by every event page: draws the programme
  photos.js           Shared by the home page and every event page: draws the photo strip and viewer
  home-photos.js      Photos on the home page
  people.js           Faculty and current members
  courses.js          Courses and their offerings
  pubs.js             Publications
  alumni.js           Former students
images/
  favicon.ico, favicon-32.png, favicon-48.png, apple-touch-icon.png   Tab and home-screen icons
  logo-mark-light.png Single-colour logo mark for the header and footer (darkened in the light theme)
  logo.png            Full logo, used as the link-preview image
  people/             Photos of current members (see "Photos of current members")
  home/               Photos used only on the home page
  events/<event>/     Photos of each event
  csa-logo.png, iisc-logo.png   Logos in the footer
.nojekyll             Tells GitHub Pages to serve the files as they are
```

## How to add or change content
### Photos on the home page (`js/home-photos.js`)
They appear in one row just below the hero, newest first. Add a line at the top of `PHOTOS`:
```js
{ file: "home/workshop-2027.jpg", alt: "What the photo shows",
  caption: "Workshop 2027", link: "events/workshop-2027.html" },
```
`file` is relative to `images/`, so a photo already on an event page can be used as it is (`"events/open-day-2024/photo-1.jpg"`). `caption` is shown under the photo and in the viewer; with `link` it becomes a link. Both are optional. Resize photos as for event pages (below).

### News
In `index.html`, add a new `<li>` at the top of the list under `<!-- News -->`:
```html
<li><time datetime="2026-11">Nov 2026</time><p>What happened, with <a href="...">links</a> if needed.</p></li>
```

### Current students and staff (`js/people.js`)
Add a line to the right group in `MEMBERS`. Keep each list in order of joining.
```js
["Name", "https://personal-site.example", "Optional note, e.g. co-advisor", "photo.jpg"],
```
Groups are PhD, M.Tech (Research), M.Tech, B.Tech (ISP / project students) and Research Assistant; the `title` of each group is shown under every member's name. Faculty are in `FACULTY` at the top of the same file.

### Photos of current members
Put the photo in `images/people/` and write its file name as the last item of the person's line in `js/people.js` (or in `photo` for faculty):
```js
["Alan Jojo", "https://alanjojo.gitlab.io/", "", "alan-jojo.jpg"],
```
Photos are shown 4:5 and other shapes are trimmed to fit. About 480 x 600 px is enough; larger files only slow the page down. People without a photo show their initials instead.

### When a student graduates
Remove them from `js/people.js` and add them to `ALUMNI` in `js/alumni.js`:
```js
["Name", "https://personal-site.example", "PhD", 2026, "Current affiliation"],
```
The degree must be one of `PhD`, `M.Sc (Engg)`, `M.Tech (Research)`, `M.Tech` or `M.E.`. The order doesn't matter: each group is sorted by graduation year, newest first. Use `null` if the year is unknown; those entries go last.

### Courses (`js/courses.js`)
When a new offering starts:
- Point the course's `url` at the new course page (the card links there).
- Add the new year at the top of its `offerings`: `["2027", "https://..."]`.

If an old offering has no page any more, keep the year with an empty link, `["2019", ""]`. It is still shown, but not as a link.

To add a new course, copy an existing `{ ... }` block and edit it. Keep `desc` to two or three sentences: what the course is about, then its main topics.

### Publications (`js/pubs.js`)
Add a line to `PUBS`, at the top of its year:
```js
[2026, "VER", "Paper Title", "Author One, Author Two", "Venue 2026", "https://link-to-pdf-or-doi"],
```
The second field is the topic: each topic has its own tab next to "All", and `publications.html#topic-ver` (the key in lower case) opens that tab directly. It must be one of the keys in `TOPICS` (`SA`, `VER`, `SYN`, `LOG`, `SEC`, `SE`, `OTH`). Links ending in `.pdf` show as "PDF", others as "Link".

### Event pages (`events/`)
Each event has two files in `events/` with the same name: the page (`.html`) and its programme and photo list (`.js`). They share `css/event.css`, `css/photos.css`, `js/event.js` and `js/photos.js`, so a new event needs no new CSS or JavaScript.

To add an event:
- Copy an existing event's `.html` and `.js` into `events/` and rename both, for example `workshop-2027.html` and `workshop-2027.js`.
- In the new `.html`, point the programme script at the new file: `<script src="workshop-2027.js" defer></script>` (keep it before `../js/event.js` and `../js/photos.js`).
- Edit the `<title>` and description, the event name in the header and hero, the Local info details and the participant list.
- Replace the entries in `PROGRAMME` in the new `.js`.
- Add a News item on the home page linking to `events/workshop-2027.html`.

`PROGRAMME` is read top to bottom. Each entry is one of:
```js
{ session: "Theme", chair: "Name" },                 // starts a session
{ time: "10:00-10:20", kind: "Short talk",           // a talk
  title: "...", speakers: "Name, Name", abstract: "..." },
{ time: "11:05-11:15", pause: "Break" },             // a break, lunch, tea
```
Leave out `time` when it isn't known (as on the Open Day 2024 page); the time column is then dropped for that entry. Leave `chair` as `""` if not decided (it shows "to be announced"), or leave it out for a session without a chair, `title` as `""` to show "Title to be announced", and `abstract` as `""` if there is none.

On the day, add `actual: "10:05-10:40"` to a talk or break to show the time it really took (in grey, under the scheduled time), and `cancelled: true` to show "Talk cancelled" in its place (the title and speakers are then hidden).

While `PROGRAMME` is empty, the Programme section and its header link stay hidden. To show them, add entries.

To add photos, put them in `images/events/<event-name>/` and list them in `PHOTOS` at the end of the event's `.js` file, in the order they should appear: `{ file: "photo-5.jpg", alt: "What the photo shows" }`. `caption` and `link` work as on the home page. Resize photos to about 1600 px on the long side first; the same file is used for the thumbnail and the full-screen view. They appear in one row just below the hero (scrollable sideways when there are more than fit); with no photos listed, the Photos section and its header link stay hidden.

### Header, nav and footer (`js/layout.js`)
Edit the nav links in `NAV`, and the address and footer links in `FOOTER`. The change applies to every page.

## Adding a new page
- Copy an existing HTML page (for example `courses.html`) and rename it.
- Change the `<title>`, the `data-page` value on `<body>`, and the content inside `<main>`.
- Keep `data-root=""` on `<body>`, and keep the `site-header`, `layout.js` and `site-footer` lines as they are.
- Pages in `events/` are one folder down: they use `data-root="../"` and refer to other folders with `../` (for example `../css/base.css`).
- To show it in the nav, add a line to `NAV` in `js/layout.js`, using the same key as `data-page`:
  ```js
  ["newpage", "New page", root + "newpage.html"],
  ```
- If the page needs its own styles, add `css/newpage.css` and link it after `base.css`.

## Previewing

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

The lists, header and footer are filled in by JavaScript, so a blank section usually means a typo in one of the `js/` data files (often a missing comma or quote). The browser's developer console (F12) shows the line with the error.

## Setup for IISc CSA server deployment
Run this after logging in to the IISc CSA server
```bash
git init --bare ~/pllab-site.git

cat > ~/pllab-site.git/hooks/post-receive <<'EOF'
#!/bin/bash
while read old new ref; do
  if [ "$ref" = "refs/heads/main" ]; then
    git --work-tree=/var/www/pllab checkout -f main
  fi
done
EOF

chmod +x ~/pllab-site.git/hooks/post-receive
```

Add a host entry in `~/.ssh/config` on your local machine named `csacloud`. Add the  details for this entry from the mail shared by the CSA system administrator.

On the local machine, add the server as a remote
```bash
git remote set-url --add --push origin git@github.com:pllab-iisc/pllab-iisc.github.io.git
git remote set-url --add --push origin csacloud:pllab-site.git
```

After this, any `git push` from the local machine will update both the GitHub Pages and the IISc CSA server.