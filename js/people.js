(function () {
  "use strict";

  const PHOTO_DIR = "images/people/";

  const FACULTY = [
    {
      initials: "DD",
      name: "Prof. Deepak D'Souza",
      role: "",
      url: "https://www.csa.iisc.ac.in/~deepakd/",
      area: "Program verification, static analysis, model checking, and models and logics for real-time systems.",
      photo: "deepak_dsouza.jpg"
    },
    {
      initials: "KVR",
      name: "Prof. Komondoor V. Raghavan",
      role: "",
      url: "https://www.csa.iisc.ac.in/~raghavan/",
      area: "Distributed systems, Programming languages, program analysis and software engineering, with a focus on tools that help programmers understand, verify and transform programs.",
      photo: "raghavan_komondoor.jpg"
    }
  ];

  // Each member: [name, personal page, note, photo]
  const MEMBERS = [
    { key: "phd", title: "PhD", people: [
      ["Sajiv Kumar J. S.", "https://www.csa.iisc.ac.in/people/sajiv-kumar-j-s/", "", ""],
      ["Raseek C", "https://gecskp.ac.in/faculty/20/raseek-c", "", ""],
      ["Alvin George", "", "", ""],
      ["Abhishek Uppar", "https://www.linkedin.com/in/abhishek-u-34159535/", "", ""],
      ["Alan Jojo", "https://alanjojo.gitlab.io/", "", ""]
    ]},
    { key: "mtr", title: "M.Tech (Research)", people: [
      ["Vikrant Singh Jaryal", "https://www.csa.iisc.ac.in/people/vikrant-singh-jaryal/", "", ""]
    ]},
    { key: "mtech", title: "M.Tech", people: [
      ["Rahul Jose", "https://www.csa.iisc.ac.in/people/rahul-jose/", "", "rahul_jose.jpeg"],
      ["Melchizedek T.P.", "https://melchizedektp.github.io/", "", ""],
      ["T Namratha", "https://www.csa.iisc.ac.in/people/t-namratha/", "", ""],
      ["Ancita Lewis", "https://www.csa.iisc.ac.in/people/ancita-lewis/", "", ""],
      ["Vivek Kumar", "https://www.csa.iisc.ac.in/people/vivek-kumar-2/", "", ""],
      ["Aditya Namdev Dhodade", "https://www.csa.iisc.ac.in/people/aditya-namdev-dhodade/", "", ""],
      ["Adityakumar Panchal", "https://www.csa.iisc.ac.in/people/adityakumar-panchal/", "", ""]
    ]},
    { key: "btech", title: "B.Tech (ISP / Project)", people: [
      ["Naman Mishra", "", "", ""],
      ["Omar Muhammad", "", "", ""],
      ["Ayush Priyadarshi", "", "", ""]
    ]},
    { key: "ra", title: "Research Assistant", people: [
      ["Amrit Mahendra Joseph", "https://www.linkedin.com/in/amritmj/", "", ""]
    ]}
  ];

  const root = document.body.dataset.root || "";

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // First letters of the first and last words: "Alan Jojo" -> "AJ", "Melchizedek T.P." -> "MT"
  function initialsOf(name) {
    const words = name.replace(/^Prof\.\s+/, "").split(/\s+/).filter(function (w) { return /[A-Za-z]/.test(w); });
    if (!words.length) return "";
    const first = words[0][0], last = words.length > 1 ? words[words.length - 1].replace(/[^A-Za-z]/g, "")[0] : "";
    return (first + (last || "")).toUpperCase();
  }

  // Photo if there is one; otherwise (or if the file is missing) the initials
  function avatar(cls, photo, initials) {
    const box = el("span", cls);
    box.setAttribute("aria-hidden", "true");
    const showInitials = function () {
      box.textContent = initials;
      box.classList.add("no-photo");
    };
    if (photo) {
      const img = el("img");
      img.src = root + PHOTO_DIR + photo;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", showInitials);
      box.appendChild(img);
    } else {
      showInitials();
    }
    return box;
  }

  const fac = document.getElementById("faculty");
  if (fac) {
    FACULTY.forEach(function (f) {
      const a = el("a", "person");
      a.href = f.url;
      a.appendChild(avatar("avatar", f.photo, f.initials || initialsOf(f.name)));
      const d = el("div");
      d.appendChild(el("h4", null, f.name));
      d.appendChild(el("p", "role", f.role));
      d.appendChild(el("p", null, f.area));
      a.appendChild(d);
      fac.appendChild(a);
    });
  }

  const mem = document.getElementById("members");
  if (mem) {
    MEMBERS.forEach(function (g) {
      if (!g.people.length) return;
      const box = el("div", "group g-" + g.key);
      box.appendChild(el("h3", "sub", g.title));
      const ul = el("ul", "roster member-list");
      g.people.forEach(function (p) {
        const li = el("li", "member");
        li.appendChild(avatar("member-photo", p[3], initialsOf(p[0])));
        const text = el("span", "member-text");
        if (p[1]) {
          const a = el("a", null, p[0]);
          a.href = p[1];
          text.appendChild(a);
        } else {
          text.appendChild(document.createTextNode(p[0]));
        }
        if (p[2]) text.appendChild(el("small", null, p[2]));
        li.appendChild(text);
        ul.appendChild(li);
      });
      box.appendChild(ul);
      mem.appendChild(box);
    });
  }
})();
