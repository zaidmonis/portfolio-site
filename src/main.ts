import "./style.css";
import {
  owner as o,
  projects,
  currentWork,
  aiWork,
  metrics,
  disciplines,
  perspectives,
  journey,
  films,
  topics,
  skills,
} from "./data.ts";
import { activate } from "./ui.ts";
const base = import.meta.env.BASE_URL;
const route = location.pathname.slice(base.length - 1).replace(/\/$/, "");
function siteUrl(url: string) {
  if (!url.startsWith("/")) return url;
  const [path, hash] = url.slice(1).split("#");
  return base + (path ? path + "/" : "") + (hash ? "#" + hash : "");
}
const num = (i: number) => String(i + 1).padStart(2, "0");
const arrow =
  '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12"/></svg>';
const roll = (s: string) =>
  `<span class="mask"><span>${s}</span><span aria-hidden="true">${s}</span></span>`;
const link = (s: string, url: string, c = "line") =>
  `<a class="${c}" href="${siteUrl(url)}">${roll(s)}${arrow}</a>`;
const nav = ["Work", "AI", "About", "Content", "Speaking", "Let’s talk"];
const header = `<a class="skip" href="#main">Skip to content</a><div id="progress"></div>
<header><a class="brand" href="${base}#top">${o.name}</a><button id="menu" aria-controls="nav" aria-expanded="false">Menu <b>☰</b></button><nav id="nav">${nav
  .map((s) => {
    const id = s === "Let’s talk" ? "contact" : s.toLowerCase();
    return link(s, "/#" + id, route.startsWith("/" + id) ? "active" : "");
  })
  .join("")}</nav></header>
<button id="motion"></button>`;
const label = (s: string, t: string) =>
  `<div class="label mono"><span>${s}</span><small>${t}</small></div>`;
const heading = (s: string, t: string, intro = "") =>
  `<div class="heading"><h2>${s}<br><em>${t}</em></h2>${intro ? `<div>${intro}</div>` : ""}</div>`;
const hero = `<button id="effects" hidden></button><section id="top"><div class="gridlines"></div><div class="portrait" aria-hidden="true"><img src="${base}portrait.png?v=2" alt="" fetchpriority="high"><canvas></canvas></div>
<div class="meta mono"><span class="dot">${o.roles}</span><span>Based in ${o.location} · Thinking beyond</span></div>
<div class="presence mono"><span>01 / Presence</span><b>+</b>Engineering<br>Automation<br>Human connection</div>
<div class="intro"><div class="mono">A human perspective on technology</div><h1><span>${o.name.split(" ")[0]} <em>Zaid</em></span></h1><p>${o.intro}</p><div class="actions">${link("Explore my work", "#work", "pill")}${link("Start a conversation", "#contact")}</div></div>
<div class="rail mono"><a href="#about">Scroll to discover ${arrow}</a><span>Building from India to Malaysia</span><span>An ongoing exploration ↗</span></div></section>`;
const value = (i: number) =>
  `<div class="value">${i === 1 ? '<small class="mono">Up to </small>' : ""}${metrics[i][0]}<i>${metrics[i][1]}</i></div>`;
const strip = `<section class="strip">${metrics.map((m, i) => `<article>${value(i)}${m[2]}</article>`).join("")}<a class="mono" href="#impact">The work.<br>The real-world impact. ${arrow}</a></section>`;
function panel(index: number) {
  return `<div class="panel" data-state="${index}"><div class="mono">${index ? "How the impact travels" : "Three disciplines. One perspective."}<span></span></div><canvas aria-hidden="true"></canvas><div class="state mono"></div><div class="tabs">${perspectives.map((p) => `<button>${p[0]}${arrow}</button>`).join("")}</div><div class="response" aria-live="polite"></div><small>Choose a perspective.</small></div>`;
}
const about = `<section id="about">${label("01 / The person behind the work", "A connected perspective")}<div class="columns"><article><h2>Technology is<br>the starting point.<br><em>People are the point.</em></h2><p class="lead">I build tools for the people who ship software.</p><p>From India to Malaysia, I’ve worked on <strong>data migrations, delivery pipelines and manufacturing systems.</strong></p>${link("Read my story", "/about")}<div class="mono">Engineer’s mind.　 Builder’s instinct.　 Photographer’s eye.</div></article>${panel(0)}</div></section>`;
const path = (i: number) => "/work/" + projects[i].slug;
function graphic(i: number) {
  const p = projects[i];
  return `<div class="art art${i}" role="img" aria-label="Concept graphic for ${p.title}"><div class="chrome mono"><span>● ● ●</span>${p.tag} ↗</div><div class="drawing">${Array.from({ length: 24 }, (_, k) => `<i style="--i:${k}"></i>`).join("")}<em>${p.art}</em></div><div class="mono">${p.stack}<span>Concept preview</span></div></div>`;
}
function card(i: number) {
  const p = projects[i];
  return `<article class="card"><a class="preview" href="${siteUrl(path(i))}">${graphic(i)}<b>${arrow}</b></a><div class="copy"><small>${num(i)}</small><small>${p.tag}</small><h3><a href="${siteUrl(path(i))}">${p.title}</a></h3><p>${p.desc}</p>${link("Explore the story", path(i))}</div></article>`;
}
const more = `<div class="more"><div class="mono">More ways I build</div><div class="pair">${[3, 4].map((i) => `<a href="${siteUrl(path(i))}"><small class="mono">${num(i)} / ${projects[i].tag}</small><h3>${projects[i].title} ${arrow}</h3></a>`).join("")}</div><details><summary>Inside Minibank</summary><p>${projects[3].desc} The goal is to study service boundaries. Production throughput hasn’t been measured.</p>${link("Read the engineering notes", path(3))}</details></div>`;
const related = `<aside>${["All work", "Education & practice", "Content & conversations", "Speaking profile"].map((s, i) => link(s, ["/work", "/education", "/content", "/speaking"][i])).join("")}</aside>`;
const work = `<section id="work">${label("02 / Selected work", "Built. Tested. Put into the world.")}${heading("Ideas are a start.", "This is the work.", "From a database migration to the<br>software behind a factory floor.<br>A few things I’ve helped bring to life.")}${card(0)}<div class="pair">${card(1)}${card(2)}</div>${more}${link("Explore all work", "/work", "pill")}</section>${related}`;
const aiStats = `<dl class="ai-stats">${aiWork.scope.map(([count, desc]) => `<div><dt>${desc}</dt><dd>${count}</dd></div>`).join("")}</dl>`;
const aiDiagram = `<figure class="ai-diagram">
  <figcaption class="mono">Select a server to explore an example</figcaption>
  <div class="ai-hub">AI assistant <span class="mono">MCP</span></div>
  <svg class="ai-paths" viewBox="0 0 400 48" preserveAspectRatio="none" aria-hidden="true">
    ${aiWork.servers.map((_, i) => `<path d="M200 0 V10 Q200 24 ${i < 2 ? 186 : 214} 24 H${i * 100 + 50 + (i < 2 ? 14 : -14)} Q${i * 100 + 50} 24 ${i * 100 + 50} 38 V48"/>`).join("")}
  </svg>
  <div class="ai-nodes" role="group" aria-label="MCP servers">${aiWork.servers.map(({ name, action }, i) => `<button aria-pressed="${i === 0}" aria-controls="ai-example-${i}">${name}<span>${action}</span></button>`).join("")}</div>
  <div class="ai-example" aria-live="polite">${aiWork.servers.map(({ question, answer, boundary }, i) => `<div id="ai-example-${i}" ${i ? "hidden" : ""}><h3>${question}</h3><p>${answer}</p><small class="mono">${boundary}</small></div>`).join("")}</div>
</figure>`;
const aiFeature = `<section id="ai">${label("AI engineering / Developer tools", "Model Context Protocol")}
<div class="columns"><article><h2>AI that can<br><em>show its work.</em></h2><p>${aiWork.intro}</p>${aiStats}${link("Explore AI engineering", "/ai")}</article>${aiDiagram}</div></section>`;
const expertise = `<section id="expertise">${label("03 / How I think & work", "Depth meets perspective")}<div class="columns"><article>${heading("How I work.", "From idea to impact.")}<p>Choose a discipline. Follow the thinking.</p><div id="process" aria-live="polite"></div></article><div>${disciplines.map(([name, title, desc, tech], i) => `<article class="fold"><button aria-expanded="${!i}" aria-controls="fold${i}"><small class="mono">${num(i)} / ${name}</small>${title}</button><div id="fold${i}"><div><p>${desc}</p><p>${tech}</p>${link("Background & full capabilities", "/about#capabilities")}</div></div></article>`).join("")}</div></div></section>`;
const manufacturing = `<article class="manufacturing" id="manufacturing">
  <div><small class="mono">${currentWork.label}</small>
    <h3>${currentWork.title}<br><em>${currentWork.emphasis}</em></h3>
    <p>${currentWork.summary}</p>
    ${link("Read the Seagate case study", path(2))}
  </div>
  <div>${currentWork.examples.map(([title, body], i) => `<div class="example"><small class="mono">${num(i)}</small><div><h4>${title}</h4><p>${body}</p></div></div>`).join("")}</div>
</article>`;
const impact = `<section id="impact">${label("04 / The work, multiplied", "People. Systems. Possibility.")}${heading("Count the records.", "See the time saved.", "The numbers reflect the work of teams<br>I’ve been part of.")}<div class="bigstat">${value(0)}<article><h3>Records migrated.<br>Weeks down to a day.</h3><p>At Thoughtworks, our team moved data from SQL Server through Amazon S3 to Salesforce.</p>${link("The tools behind the migration", path(0))}</article></div>
<div class="stats">${[1, 2].map((i) => `<article>${value(i)}<p>${metrics[i][2]}.</p></article>`).join("")}<article><small class="mono">The common thread</small><h3>Build something useful.<br>Make it easier to run.<br><em>Give teams time back.</em></h3></article></div>
<div class="columns story"><article><small class="mono">Thoughtworks / Part of the building story</small><h3>From weeks of work<br><em>to about a day.</em></h3><p>Moving millions of records meant coordinating two very different systems. I built migration tools that connected the source database to Salesforce, with S3 in between.</p>${link("My part in the story", path(0))}${projects[0].rows
  .slice(2, 5)
  .map(([, t, p]) => `<p><strong>${t}</strong>${p}</p>`)
  .join("")}</article>${panel(1)}</div>
<div class="contribution"><div><small class="mono">Shared tools.<br>A collective result.</small><h3>Part of the team behind<br><em>the delivery improvements.</em></h3></div><article>${value(1)}<p>less deployment time</p></article><article>${value(2)}<p>teams covered by AKS optimization</p></article><p>Team results across delivery and infrastructure work. My contributions included CI/CD templates and spot compute optimization.</p></div>${manufacturing}</section>`;
const gallery = `<div class="gallery"><div class="filters">${["All films", "Personal", "Team"].map((s, i) => `<button aria-pressed="${!i}">${s}</button>`).join("")}<small class="mono" aria-live="polite">06 film previews</small></div><div class="films">${films
  .map((title, i) => {
    const team = [1, 2, 5].includes(i);
    return `<article data-group="${team ? 2 : 1}"><button class="thumb t${i}" aria-label="Preview ${title}"><b>▶</b><span>${team ? "Team" : "Personal"} preview</span></button><small class="mono">Concept / ${num(i)} · ${team ? "Team" : "Personal"}</small><h3>${title}</h3><p>Film awaiting approved media.</p>${link("View related work", [path(4), path(0), path(1), path(3), "/about", path(2)][i])}</article>`;
  })
  .join("")}</div></div>
<dialog><button aria-label="Close preview">×</button><div></div><h3></h3><p>Concept preview only. No film has been supplied.</p></dialog>`;
const formats = `<div class="formats"><small class="mono">The conversation continues</small><h3>Different formats.<br><em>The same curiosity.</em></h3><div class="pair"><article><small class="mono">Photography / Instagram pending</small><h3>Life through<br><em>the lens.</em></h3><p>My interest in photography goes beyond the screen.</p>${link("More about me", "/about")}</article><article><small class="mono">LinkedIn / ${o.name}</small><h3>The thinking<br><em>behind the work.</em></h3><p>Backend engineering, testing and the people building software.</p>${link("Connect on LinkedIn", o.linkedin)}</article></div>${link("More projects on GitHub", o.github)}</div>`;
const content = `<section id="content">${label("05 / Ideas that travel", "On camera. In conversation. In progress.")}${heading("A closer look.", "Behind the systems.", "A preview of possible film topics.<br>For published code and projects, visit my profile.<br>" + link("My GitHub profile", o.github))}${gallery}${formats}</section>`;
const stage = `<div class="stage"><small class="mono">Speaking / Stage preview</small><h2>Make it clear.<br><em>Make it count.</em></h2>${link("Invite me to speak", o.linkedin)}</div>`;
const speaking = `<section id="speaking">${label("06 / From ideas to people", "From the keyboard to conversation")}${stage}<div class="columns"><article><small class="mono">Real people. Real conversations.</small><h3>Sharing what I learn.<br><em>Opening what comes next.</em></h3><p>I’m open to conversations about building services, testing them and giving engineering teams faster feedback.</p><div class="topics">${topics.map((s) => `<span>${s}</span>`).join("")}</div></article><article><small class="mono">Engineering / Case study</small>${link("Moving 50M+ records", path(0))}<small class="mono">Quality / Case study</small>${link("Testing earlier in the delivery cycle", path(1))}<p>How browser tests and service contracts fit together in a delivery pipeline.</p>${link("Speaking profile", "/speaking")}</article></div></section>`;
const timeline = `<div class="timeline">${journey.map(([date, t, p]) => `<article><small class="mono">${date}</small><h3>${t}</h3><p>${p}</p></article>`).join("")}</div>`;
const interlude = `<section id="journey">${label("Interlude / Still becoming", "A journey in motion")}<div class="columns">${heading("Started with code.", "Kept asking why.")}${timeline}</div></section>`;
const footer = `<footer><div><a class="brand" href="#top">${o.name}<i>.</i></a>${link("LinkedIn", o.linkedin, "")}${link("GitHub", o.github, "")}${link("mzaid.dev", o.site, "")}<a class="up" href="#top" aria-label="Back to top">${arrow}</a></div><div class="mono"><span>© 2026 ${o.name}</span><span>Build with intent. Always explore.</span><span>${o.location} · The world ↗</span></div></footer>`;
const contact = `<section id="contact">${label("06 / The next chapter", "Let’s make it matter")}<div class="dot mono">Open to meaningful conversations</div><h2>Something great<br>starts with <em>a hello.</em></h2>${link("Let’s connect", o.linkedin)}<p>Software, tooling, photography or a new collaboration.<br>If our worlds overlap, I’d love to hear from you.</p>${footer}</section>`;
function row([tag, t, p]: string[], i: number) {
  return `<section class="row" id="section-${i + 1}"><small class="mono">${tag}</small><article><h2>${t}</h2><p>${p}</p></article></section>`;
}
function inner() {
  const i = projects.findIndex((p) => "/work/" + p.slug === route);
  const intro = (tag: string, t: string, d: string) => {
    document.title = t + " | " + o.name;
    return `<small class="mono">${tag}</small><h1>${t}<i>.</i></h1><p>${d}</p>`;
  };
  if (i >= 0) {
    const p = projects[i];
    return `<div class="case">${link("Back to selected work", "/#work")}${intro("Selected work / " + num(i) + " / " + p.tag, p.title, p.desc)}<div class="mono">Technologies　　 ${p.stack}</div>${i < 3 ? graphic(i) : ""}${p.rows.map(row).join("")}${link("Next project · " + projects[(i + 1) % 5].title, path((i + 1) % 5))}</div>`;
  }
  switch (route) {
    case "/ai":
      return (
        intro(
          "AI engineering / Developer tools",
          "AI-assisted engineering",
          aiWork.intro,
        ) +
        `<section class="ai-overview columns"><article><small class="mono">01 / How it works</small><h2>Four servers.<br><em>One investigation.</em></h2>
      <p>I connected a private code index, GitLab, Jira and Oracle through the Model Context Protocol (MCP). Each server gives the assistant a specific way to gather evidence. A developer decides when to push code or change an issue.</p>${aiStats}</article>${aiDiagram}</section>
      <section class="row ai-index"><small class="mono">02 / Repository search</small><article><h2>From a question to a line of code.</h2><p>${aiWork.index}</p><p>${aiWork.coverage}</p></article></section>
      <section class="row ai-skills"><small class="mono">03 / Reusable skills</small><article><h2>Six engineering workflows.</h2><p>I wrote a skill for each recurring task. Each one tells the assistant what evidence to collect, which checks to run and when to stop for a decision.</p>
      ${aiWork.workflows.map(([name, text], i) => `<details><summary><small class="mono">${num(i)}</small>${name}</summary><p>${text}</p></details>`).join("")}</article></section>
      <section class="row ai-tests"><small class="mono">04 / Verification</small><article><h2>What I tested.</h2><p>These are the passing tests from the two suites I reviewed.</p>
      ${aiWork.tests.map(([count, suite, text]) => `<div><span class="value">${count}</span><div><h3>${suite}</h3><p>${text}</p></div></div>`).join("")}
      ${link("Back to AI engineering", "/#ai")}</article></section>`
      );
    case "/work":
      return (
        intro(
          "Selected projects / 01–05",
          "Selected work",
          "Migration tools, delivery pipelines and the services behind manufacturing.",
        ) +
        projects.map((_, i) => card(i)).join("") +
        row(
          [
            "AI engineering",
            "Tools for AI assistants.",
            aiWork.intro + link("Explore AI engineering", "/ai"),
          ],
          1,
        ) +
        row(
          [
            "Independent work",
            "Code and photography.",
            "Minibank and Pouch are my space for trying out technical ideas. Photography gives me another way to observe how things fit together.",
          ],
          0,
        ) +
        link("Explore GitHub", o.github)
      );
    case "/about":
      return (
        intro(
          "About / Software engineer",
          "Mohammad Zaid",
          "I build backend systems and tools that help teams ship with confidence.",
        ) +
        [
          [
            "My story",
            "From India to Malaysia.",
            journey[0][2] + " " + journey[1][2],
          ],
          [
            "Today",
            "Engineering in Penang.",
            journey[2][2] +
              " " +
              currentWork.about +
              link("Explore the manufacturing work", path(2)),
          ],
          [
            "Independent work",
            "Exploring service design.",
            projects[3].desc + " " + projects[4].desc,
          ],
          [
            "Education & home",
            "Delhi to Penang.",
            o.degree + " I’m now based in " + o.location + ".",
          ],
          [
            "Developer tools",
            "Investigating a failed build.",
            aiWork.tooling + link("Explore AI engineering", "/ai"),
          ],
        ]
          .map(row)
          .join("") +
        `<section id="capabilities" class="row"><small class="mono">Capabilities</small><article>${skills.map(([t, p]) => `<details><summary>${t}</summary><p>${p}</p></details>`).join("")}</article></section>` +
        link("Education & practice", "/education")
      );
    case "/education":
      return (
        intro("Education / Practice", "Learning by building", o.degree) +
        [
          [
            "Philosophy",
            "Start with a question.",
            "I learn by making a small working example, then changing one assumption at a time. Two of my projects grew from questions about the boundaries between services.",
          ],
          [
            "01 / Minibank",
            "What happens after an event?",
            projects[3].rows[1][2] + link("Explore Minibank", path(3)),
          ],
          [
            "02 / Pouch",
            "Which fields do we need?",
            projects[4].rows[1][2] + link("Explore Pouch", path(4)),
          ],
          [
            "Practical experience",
            "Feedback from real systems.",
            journey[1][2] + " " + journey[2][2],
          ],
          [
            "Testing in practice",
            "Simulating equipment failures.",
            currentWork.practice + link("Read the Seagate case study", path(2)),
          ],
          ["Preparation", "The next question.", journey[3][2]],
        ]
          .map(row)
          .join("")
      );
    case "/content":
      return (
        intro(
          "Content / In development",
          "Behind the systems",
          "Six proposed film topics. These previews are awaiting approved footage.",
        ) +
        gallery +
        formats +
        [
          [
            "Process",
            "From a problem to an example.",
            "I’d start with a workflow, isolate one decision and show what changes when that decision changes.",
          ],
          [
            "Attribution",
            "Personal and team work.",
            "Team topics reflect collaborative work. These concepts do not represent official employer publications.",
          ],
        ]
          .map(row)
          .join("")
      );
    case "/speaking":
      return (
        intro(
          "Speaking / Real conversations",
          "Ideas meet people",
          "Open to technical conversations, workshops and engineering discussions. No public appearances are listed yet.",
        ) +
        stage +
        projects
          .slice(0, 3)
          .map((p, i) =>
            row(
              [
                "Proposed topic / " + num(i),
                p.title,
                p.desc + link("Read the case study", path(i)),
              ],
              i,
            ),
          )
          .join("") +
        row(["Topics", "Start a conversation.", topics.join(" · ")], 3) +
        link("Invite me to speak", o.linkedin)
      );
    default:
      return link("Return home", "/");
  }
}
document.body.insertAdjacentHTML(
  "afterbegin",
  header +
    '<main id="main">' +
    (route
      ? `<div class="inner" id="top">${inner()}${related}${footer}</div>`
      : hero +
        strip +
        about +
        work +
        aiFeature +
        expertise +
        impact +
        content +
        speaking +
        interlude +
        contact) +
    "</main>",
);
activate(link);
