(function () {
  "use strict";

  const GROUPS = [
    { title: "PhD", degrees: ["PhD"] },
    { title: "M.Sc (Engg) / M.Tech (Research)", degrees: ["M.Sc (Engg)", "M.Tech (Research)"] },
    { title: "M.Tech / M.E.", degrees: ["M.Tech", "M.E."], wide: true }
  ];

  const ALUMNI = [
    // PhD
    ["Anshuman Dhuliya (IIT Bombay)", "", "PhD", 2026, "Nvidia"],
    ["Stanly Samuel", "http://stanlysamuel.com", "PhD", 2025, "Collins Aerospace"],
    ["Snigdha Athaiya", "https://in.linkedin.com/in/snigdha-athaiya", "PhD", 2020, "Siemens Research"],
    ["Girish M. Rama", "https://scholar.google.co.in/citations?user=Y5SM8fwAAAAJ", "PhD", 2018, "Siemens Research"],
    ["K. Vasanta Lakshmi", "https://web.cs.dartmouth.edu/people/vasanta-lakshmi-kommineni", "PhD", 2018, "Senior Lecturer, Dartmouth College"],
    ["M. Raveendra Kumar", "https://dblp.org/pid/161/1016.html", "PhD", 2018, "TCS Research"],
    ["Arnab De", "https://scholar.google.com/citations?user=BT4ElwoAAAAJ", "PhD", null, ""],
    ["Inzemamul Haque", "https://krea.edu.in/about/faculty/sias/inzemamul-haque/", "PhD", null, "Senior Lecturer, Krea University"],
    ["K. R. Raghavendra", "", "PhD", null, ""],
    ["Madhu Gopinathan", "https://www.linkedin.com/in/madhugopinathan/", "PhD", null, "Amazon"],
    ["P. Ezudheen", "https://www.linkedin.com/in/ezudheen-p-85a09a14/", "PhD", null, "Assistant Professor, Government Engineering College, Thrissur"],
    ["P. Habeeb", "https://scholar.google.com/citations?user=wuuwwVAAAAAJ", "PhD", null, ""],
    ["Raj Mohan M.", "", "PhD", null, ""],
    ["Sumanth Prabhu", "https://sumanthsprabhu.github.io/", "PhD", null, "TCS Research"],
    ["Sumesh Divakaran", "https://cse.cet.ac.in/?p=1724", "PhD", null, "Professor, College of Engineering Trivandrum"],
    ["Suvam Mukherjee", "https://www.microsoft.com/en-us/research/people/sumukherjee/", "PhD", null, "Microsoft"],

    // M.Sc (Engg) / M.Tech (Research)
    ["Kuchi Sai Teja", "", "M.Tech (Research)", 2025, "Fujitsu"],
    ["Geetam Chawla", "https://geetam.github.io/", "M.Tech (Research)", 2021, "Microsoft"],
    ["Himanshu Arora", "", "M.Sc (Engg)", 2018, "PhD student, Bar-Ilan University"],
    ["Pallavi Chugh", "", "M.Sc (Engg)", 2016, "Nolimit City"],
    ["Tejas Patil", "", "M.Sc (Engg)", 2015, "PayPal"],
    ["Aravind Acharya", "", "M.Sc (Engg)", 2014, "Nvidia"],
    ["Amogh Margoor", "https://github.com/amoghmargoor", "M.Sc (Engg)", 2013, "Apple"],
    ["Deepak Bhardwaj", "", "M.Sc (Engg)", null, ""],
    ["Joy Chakraborty", "", "M.Sc (Engg)", null, ""],
    ["Nikita Chopra", "", "M.Sc (Engg)", null, ""],
    ["Pavithra Prabhakar", "https://cs.unm.edu/directory/faculty-profiles/pavithra-prabhakar.html", "M.Sc (Engg)", null, "Professor, University of New Mexico"],
    ["Sampath Jayaram", "", "M.Sc (Engg)", null, "Dell EMC"],

    // M.Tech / M.E.
    ["Annu", "", "M.Tech", 2026, "Chevron"],
    ["Archie Gaur", "", "M.Tech", 2026, "Capital One"],
    ["Ikshita Pathak", "", "M.Tech", 2026, "Capital One"],
    ["Karishma Kuriya", "", "M.Tech", 2026, ""],
    ["Paul Khai Lun Hao Lhungdim", "", "M.Tech", 2026, ""],
    ["R. Sreechand", "", "M.Tech", 2025, "Wells Fargo"],
    ["Anurag Kumar", "https://www.linkedin.com/in/anuragkumar0101/", "M.Tech", 2024, "Cognizant"],
    ["Rahul Singh", "", "M.Tech", 2024, "Qualcomm"],
    ["Rajanya Dasgupta", "", "M.Tech", 2024, "MathWorks"],
    ["Akash Mondal", "", "M.Tech", 2023, ""],
    ["Jayesh Malviya", "https://www.linkedin.com/in/thatsjm4u/", "M.Tech", 2023, "Hero FinCorp"],
    ["Ashish Bokil", "https://www.linkedin.com/in/ashish-bokil-94677814a/", "M.Tech", 2022, "SustLabs"],
    ["Ashish Kankal", "", "M.Tech", 2022, "Jovian"],
    ["Nilesh Kharat", "", "M.Tech", 2022, "Jupiter Money"],
    ["Navneet Aman", "", "M.Tech", 2021, ""],
    ["Abhishek Uppar", "https://www.linkedin.com/in/abhishek-u-34159535/", "M.Tech", 2019, "PhD, IISc Bangalore"],
    ["Shubham Waghmare", "", "M.Tech", 2019, "SAP Labs"],
    ["Parixit Prasad", "", "M.E.", 2015, "Nvidia"],
    ["Suvita Phulia", "", "M.E.", 2015, "Citrix R&D"],
    ["Dilesh Verma", "", "M.E.", 2014, "Amazon"],
    ["S. Narendran", "", "M.E.", 2013, "Groupon"],
    ["Gurpreet Kaur", "", "M.E.", 2012, "Microsoft"],
    ["Srimanta Singh", "", "M.E.", 2012, "Accolite"],
    ["Sachin P. Kale", "", "M.E.", 2011, "Nvidia"],
    ["Arshad Naveed", "", "M.E.", 2010, "School teacher"],
    ["Hari S. Gupta", "", "M.E.", 2010, "Co-founder and CTO, Cogmac Technologies"],
    ["K. M. Ravichandhran", "", "M.E.", 2010, "Apple"],
    ["Sudha Balodia", "", "M.E.", 2010, "Brocade"],
    ["Aastha Garg", "https://www.linkedin.com/in/aasthag4/", "M.E.", null, "Amazon"],
    ["Anirudh Kushwah", "https://www.linkedin.com/in/anirudh-kushwah/", "M.E.", null, ""],
    ["Deepak Lukose", "", "M.E.", null, "Google"],
    ["Deepak Vankadaru", "https://www.linkedin.com/in/deepakvankadaru/", "M.E.", null, "Uber"],
    ["Rakesh Kumar", "", "M.E.", null, ""],
    ["Raveendra Holla", "", "M.E.", null, ""],
    ["Ravi Raja", "", "M.Tech", null, ""],
    ["Remish Minz", "", "M.E.", null, "Hitachi India"],
    ["Satadru Pan", "https://scholar.google.com/citations?user=bs7HMycAAAAJ", "M.E.", null, "Meta"],
    ["Subhasree M.", "", "M.E.", null, ""],
    ["Sumesh Divakaran", "https://cse.cet.ac.in/?p=1724", "M.E.", null, "Professor, College of Engineering Trivandrum"]
  ];

  function byYear(a, b) {
    const ya = a[3] || 0, yb = b[3] || 0;
    if (ya !== yb) return yb - ya;
    return a[0].localeCompare(b[0]);
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  const box = document.getElementById("alumni-list");
  if (!box) return;

  GROUPS.forEach(function (g) {
    const people = ALUMNI.filter(function (p) { return g.degrees.indexOf(p[2]) !== -1; }).sort(byYear);
    if (!people.length) return;

    const div = el("div", g.wide ? "wide" : null);
    div.appendChild(el("h3", "sub", g.title));
    const ul = el("ul", g.wide ? "roster cols" : "roster");

    people.forEach(function (p) {
      const li = el("li");
      if (p[1]) {
        const a = el("a", null, p[0]);
        a.href = p[1];
        li.appendChild(a);
      } else {
        li.appendChild(document.createTextNode(p[0]));
      }
      const details = [p[2], p[3], p[4]].filter(Boolean).join(" · ");
      li.appendChild(el("small", null, details));
      ul.appendChild(li);
    });

    div.appendChild(ul);
    box.appendChild(div);
  });
})();
