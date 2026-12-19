import fs from "node:fs";
import { projects } from "./src/data.ts";

const pages = [
  "about",
  "ai",
  "work",
  "content",
  "speaking",
  "education",
  ...projects.map((p) => "work/" + p.slug),
];
for (const page of pages) {
  fs.mkdirSync("dist/" + page, { recursive: true });
  fs.copyFileSync("dist/index.html", "dist/" + page + "/index.html");
}

function redirect(path, destination) {
  fs.mkdirSync("dist/" + path, { recursive: true });
  fs.writeFileSync(
    "dist/" + path + "/index.html",
    `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting…</title>
  <link rel="canonical" href="${destination}">
  <script>
    const target = new URL("${destination}");
    target.search = location.search;
    if (!target.hash) target.hash = location.hash;
    location.replace(target.href);
  </script>
  <noscript><meta http-equiv="refresh" content="0; url=${destination}"></noscript>
</head>
<body><a href="${destination}">Continue</a></body>
</html>
`,
  );
}

if (!process.env.PAGES_BASE_PATH) {
  for (const project of ["camera-simulation", "works-on-my-machine", "zaid.github.io"]) {
    redirect(project, "https://zaidmonis.github.io/" + project + "/index.html");
  }
  const home = "https://mzaid.dev/";
  for (const [path, target] of Object.entries({
    experience: "#journey",
    projects: "work/",
    skills: "#expertise",
    contact: "#contact",
    blog: "content/",
  })) {
    redirect(path, home + target);
  }
  redirect("portfolio-site", home);
  for (const page of pages) {
    redirect("portfolio-site/" + page, home + page + "/");
  }
}
