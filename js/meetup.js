/* Programme for the IIITB–IISc meetup, 28 November 2026 (html/iiitb-iisc-meetup-2026.html).
 *
 * The list is read top to bottom. Each line is one of:
 *   { session: "Theme", chair: "Name" }       starts a new session; leave chair "" if not decided
 *   { time: "10:00–10:20", title: "...", speakers: "Name, Name", kind: "Short talk", abstract: "..." }
 *   { time: "11:05–11:15", pause: "Break" }   breaks and lunch
 * Leave title "" if it is not known yet, and abstract "" if there is none.
 */
(function () {
  "use strict";

  const PROGRAMME = [
    { session: "Temporal logic and verification", chair: "" },
    { time: "10:00–10:20", kind: "Short talk",
      title: "LLM-Assisted Conversion of Natural Language Specifications to LTL using Learning Methods",
      speakers: "Amrit Mahendra Joseph, Melchizedek T.P.",
      abstract: "" },
    { time: "10:20–10:50", kind: "Regular talk",
      title: "RecCEGAR: Verifying Temporal Properties of Infinite-State Systems",
      speakers: "Alvin George",
      abstract: "We present a CEGAR based method for verifying temporal properties of infinite state systems, using a novel validation and refinement algorithms based on the notion of recurrent sets." },
    { time: "10:50–11:05", kind: "Short talk",
      title: "Verification of Substation Controller",
      speakers: "Abhishek Uppar",
      abstract: "" },
    { time: "11:05–11:15", pause: "Break" },

    { session: "Pointer and static analysis", chair: "Abhishek Uppar" },
    { time: "11:15–11:30", kind: "Short talk",
      title: "Survey of Pointer Analysis Techniques",
      speakers: "Naman Mishra",
      abstract: "Overview of Andersen's algorithm and its reframing as a CFL-reachability problem. Depending on the duration allotted, brief mention of Späth, Ali and Bodden's Synchronized Pushdown Systems." },
    { time: "11:30–11:45", kind: "Short talk",
      title: "APEX: Demand-Driven Points-To Analysis",
      speakers: "Alan Jojo",
      abstract: "Most points-to analyses work forward over the whole program, and compute aliasing facts for every variable even when a client needs only a few. APEX takes the opposite route. Given a query \"which allocation sites can variable z point to at program point p?\"" },
    { time: "11:45–12:00", kind: "Short talk",
      title: "",
      speakers: "Adityakumar Panchal",
      abstract: "" },

    { session: "User interface analysis", chair: "" },
    { time: "12:00–12:15", kind: "Short talk",
      title: "Usability Analysis of User Interfaces Through Keyboard Navigation",
      speakers: "Pratheek P",
      abstract: "" },
    { time: "12:15–12:35", kind: "Short talk",
      title: "Static Analysis and Safety Verification of HMI Screens",
      speakers: "Rahul Jose, Vikrant Singh Jaryal",
      abstract: "We present an end-to-end static analysis pipeline that bridges proprietary SCADA scripts with mature Java program analysis frameworks. First, we introduce a custom C++ transpiler built with ANTLR4 that parses SCIL syntax—including control flow structures, loops, conditional branching, and complex data types like vectors and lists—and translates it into semantically equivalent Java code. Next, we convert the Java code into an Intermediate Representation (IR) tailored for static analysis and then use for verification of the HMI screens." },
    { time: "12:35–12:50", kind: "Short talk",
      title: "Recovering Entry Points for Static Analysis of Industrial Scripts from Undocumented Dialog Files",
      speakers: "Ancita Lewis",
      abstract: "This talk presents early work on recovering executable scripts from proprietary SCADA dialog files when vendor tooling is unavailable, as the front end of a larger static analysis pipeline. First, we introduce a byte-level extractor that locates UTF-16 scripts among undocumented binary records and groups them by position into script bodies. Next, we address the harder problem of linking each recovered script to the invocation that triggers it, such as a button press or an initialisation event, using only evidence found in the files themselves. The recovered and linked scripts then feed a transpiler that translates them to Java and an intermediate representation for static analysis. Because the target systems are air-gapped, a self-hosted LLM provides short plain-language summaries of each script. We close with the open problems of validating script contents and invocation links without ground truth." },
    { time: "12:50–13:45", pause: "Lunch" },

    { session: "Invited talk or open discussion", chair: "" },
    { time: "13:45–14:15", kind: "",
      title: "To be confirmed",
      speakers: "",
      abstract: "" },

    { session: "Cloud-native systems", chair: "" },
    { time: "14:15–14:45", kind: "Regular talk",
      title: "A Metric-Driven Framework for Estimating Software Carbon Intensity of Cloud-Hosted Applications",
      speakers: "Mahima B",
      abstract: "Sustainability in software is an emerging discipline that focuses on designing, developing and maintaining software systems in a way that minimizes their long-term environmental impact. Quantifying the carbon footprint of software during both active execution and idle periods is an important step towards achieving this goal. Existing approaches either rely on machine learning models or operate at a customer-level granularity limiting their applicability for general cloud-native systems. We present a framework for estimating Software Carbon Intensity (SCI) of applications deployed on cloud platforms using provider-exposed metrics and publicly available emission factors. Unlike prior approaches, the proposed method does not require training data or power modeling. The framework is evaluated using a suite of benchmark applications deployed under different communication protocols and deployment models that are not visible within the existing approaches. The results indicate that the choice of communication protocol and deployment strategy can significantly influence the carbon emissions of an application, giving valuable insights to architects designing and deploying these applications." },
    { time: "14:45–15:15", kind: "Regular talk",
      title: "Verifying Discovered Object-Centric Process Models of Distributed Cloud-Native Applications",
      speakers: "Shubham",
      abstract: "Distributed cloud-native applications fail due to complex interactions between concurrent components that touch multiple typed entities at once (orders, payments, containers), making it difficult to diagnose issues like deadlocks, stalled workflows, and double payments by just analyzing a single component. We ask if a process model can be discovered from such systems' event logs, instead of manually designing the model, and if it can be formally verified for behavioural correctness with defects traced back to the concrete objects at fault. We propose a framework that discovers object-centric Petri nets (OCPNs) from OCEL 2.0 logs, repairs known unsoundness patterns introduced during discovery, and unfolds the result into two Place/Transition nets that let an off-the-shelf model checker verify soundness, mutual exclusion, resource-leak freedom, and analyst-authored domain properties. Counterexamples are lifted back to concrete OCEL events and the specific named objects at fault, making the detected violations actionable for developers. For example, we detected exactly 188 payment objects from an existing Procure-to-Pay (p2p) log of an Enterprise Resource Planning (ERP) solution where some error was leading to the same invoice being paid multiple times. We also report the limits of our framework, by splitting the behavioural properties between the ones that survive the discovery process and those that get erased." },
    { time: "15:15–15:20", pause: "Break" },

    { session: "Testing and fuzzing", chair: "Mahima B" },
    { time: "15:20–15:35", kind: "Short talk",
      title: "Property-Based Verification of Concurrent Spring-Based Web Applications",
      speakers: "Vivek Kumar",
      abstract: "This research focuses on verifying concurrent Spring-based web applications to detect concurrency bugs caused by simultaneous user requests. It uses Java Pathfinder (JPF) to explore different execution interleavings, dependency graphs to identify conflicts, and application-specific properties to distinguish genuine bugs from harmless non-serializable executions, thereby reducing false positives and improving application reliability." },
    { time: "15:35–15:50", kind: "Short talk",
      title: "Fuzz Testing for Single-Source and Multi-Source Batch ETL Applications: A Study Using Hypothesis and Atheris",
      speakers: "Yuvasri B",
      abstract: "Extract–Transform–Load (ETL) pipelines are fundamental to data engineering applications, where data from heterogeneous sources is processed and integrated for downstream analysis. However, malformed records, missing values, unexpected data types and inconsistent input formats can affect the reliability of these pipelines. This work investigates the application of automated fuzz testing techniques to evaluate the robustness of batch ETL applications in both single-source and multi-source settings. The study involves developing single-source and multi-source ETL pipelines and applying two complementary fuzz testing approaches: Hypothesis-based property-driven testing and Atheris-based coverage-guided fuzzing. Hypothesis is used to generate structured test inputs through configurable data-generation strategies, while Atheris explores program execution paths using mutation-based input generation and coverage feedback. The testing framework is extended across multiple data formats, including JSON, CSV, XML and Excel, to examine the behaviour of ETL components under diverse input conditions. The evaluation focuses on extraction, transformation and integration stages, with particular attention to input-handling failures, data validation behaviour, unexpected exceptions and robustness issues. By applying both fuzzing approaches to single-source and multi-source ETL pipelines, this work aims to investigate their applicability to different ETL configurations and identify challenges associated with processing heterogeneous data. The study provides a foundation for systematic evaluation of fuzz testing techniques for improving the reliability of batch data-processing applications." },
    { time: "15:50–16:05", kind: "Short talk",
      title: "Chunk-Aware Data Debloating for Scientific Applications (Extension of the Kondo Framework)",
      speakers: "Aditya Namdev Dhodade",
      abstract: "Scientific application often uses large datasets but accesses only subset of that data. Kondo addresses this by guided fuzzing but its original implementation is not compatible with programs from the scientific benchmark. We extend the kondo with HDF5-aware runtime access tracing mechanism which removes the limitation of original kondo. Using Strace, system calls and chunk mapping, we identifies accessed data chunks from HDF5 files and integrates them into existing pipeline. We are trying to evaluate this on four scientific benchmark: Kelp forest projection, kriging based ozone interpolation, POMD-PF and Tree mortality." }
  ];

  /* ---------- Rendering (no need to edit below) ---------- */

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
    const out = document.getElementById("programme");
    if (!out) return;
    let html = "";
    let open = false;
    PROGRAMME.forEach(function (item) {
      if (item.session !== undefined) {
        if (open) html += "</ol></section>";
        html += '<section class="session"><header class="session-head"><h3>' + esc(item.session) + "</h3>" +
          '<p class="chair">Chair: ' + (item.chair ? esc(item.chair) : "to be announced") + "</p></header><ol>";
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
