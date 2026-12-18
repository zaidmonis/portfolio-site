import fs from "node:fs";
import { projects } from "./src/data.ts";
for (const page of [
  "about",
  "ai",
  "work",
  "content",
  "speaking",
  "education",
  ...projects.map((p) => "work/" + p.slug),
]) {
  fs.mkdirSync("dist/" + page, { recursive: true });
  fs.copyFileSync("dist/index.html", "dist/" + page + "/index.html");
}
