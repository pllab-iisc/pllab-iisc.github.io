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
      ["Raseek C", "https://gecskp.ac.in/faculty/20/raseek-c", "", "raseek_c.jpg"],
      ["Alvin George", "", "", ""],
      ["Abhishek Uppar", "https://www.linkedin.com/in/abhishek-u-34159535/", "", "abhishek_uppar.jpeg"],
      ["Alan Jojo", "https://alanjojo.gitlab.io/", "", "alan_jojo.jpg"]
    ]},
    { key: "mtr", title: "M.Tech (Research)", people: [
      ["Vikrant Singh Jaryal", "https://www.csa.iisc.ac.in/people/vikrant-singh-jaryal/", "", "vikrant_jaryal.jpg"]
    ]},
    { key: "mtech", title: "M.Tech", people: [
      ["Rahul Jose", "https://www.csa.iisc.ac.in/people/rahul-jose/", "", "rahul_jose.jpeg"],
      ["Melchizedek T.P.", "https://melchizedektp.github.io/", "", "melchizedek_tp.jpg"],
      ["T Namratha", "https://www.csa.iisc.ac.in/people/t-namratha/", "", "t_namratha.jpg"],
      ["Ancita Lewis", "https://www.csa.iisc.ac.in/people/ancita-lewis/", "", "ancita_lewis.jpeg"],
      ["Vivek Kumar", "https://www.csa.iisc.ac.in/people/vivek-kumar-2/", "", "vivek_kumar.jpg"],
      ["Aditya Namdev Dhodade", "https://www.csa.iisc.ac.in/people/aditya-namdev-dhodade/", "", "aditya_dhodade.jpeg"],
      ["Adityakumar Panchal", "https://www.csa.iisc.ac.in/people/adityakumar-panchal/", "", "adityakumar_panchal.jpg"]
    ]},
    { key: "btech", title: "B.Tech", people: [
      ["Naman Mishra", "", "", ""],
      ["Omar Muhammad", "https://www.linkedin.com/in/omar-muhammad-72631b231/", "", "omar_muhammad.jpg"],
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
      a.appendChild(avatar("photo", f.photo, f.initials || initialsOf(f.name)));
      const d = el("div");
      d.appendChild(el("h3", null, f.name));
      if (f.role) d.appendChild(el("p", "role", f.role));
      d.appendChild(el("p", "area", f.area));
      a.appendChild(d);
      fac.appendChild(a);
    });
  }

  // One tile per member: photo, name, then the group they belong to
  const mem = document.getElementById("members");
  if (mem) {
    MEMBERS.forEach(function (g) {
      g.people.forEach(function (p) {
        const li = el("li", "member");
        const top = el(p[1] ? "a" : "div", "member-top");
        if (p[1]) top.href = p[1];
        top.appendChild(avatar("photo", p[3], initialsOf(p[0])));
        top.appendChild(el("span", "name", p[0]));
        li.appendChild(top);
        li.appendChild(el("span", "group", g.title));
        if (p[2]) li.appendChild(el("small", null, p[2]));
        mem.appendChild(li);
      });
    });
  }
})();
