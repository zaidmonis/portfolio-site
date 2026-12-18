import { chromium } from "playwright";
import assert from "node:assert/strict";
import { projects } from "../src/data.ts";
import fs from "node:fs";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
const root = process.env.BASE_URL || "http://localhost:4173";
const prefix = new URL(root).pathname.replace(/\/$/, "");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1534, height: 953 } });
page.setDefaultTimeout(4000);
const errors = [],
  routes = [
    "",
    "/work",
    "/about",
    "/ai",
    "/education",
    "/speaking",
    "/content",
    ...projects.map((p) => "/work/" + p.slug),
  ];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const shot = async (name) => page.screenshot({ path: "qa/" + name + ".png" });
const click = (s) => page.locator(s).first().click();
const visit = async (path) => {
  await page.goto(root + path);
  await page.evaluate(() => document.fonts.ready);
};
function compare(a, b) {
  if (!fs.existsSync("qa/" + a + ".png")) return;
  const [ref, site] = [a, b].map((n) =>
    PNG.sync.read(fs.readFileSync("qa/" + n + ".png")),
  );
  const { width, height } = ref,
    out = new PNG({ width, height });
  console.log(
    b,
    "changed pixels",
    pixelmatch(ref.data, site.data, out.data, width, height, {
      threshold: 0.1,
    }),
  );
  fs.writeFileSync("qa/diff-" + b + ".png", PNG.sync.write(out));
  out.data.forEach((_, i) => (out.data[i] = (ref.data[i] + site.data[i]) / 2));
  fs.writeFileSync("qa/overlay-" + b + ".png", PNG.sync.write(out));
}
try {
  await visit("/");
  await page.waitForTimeout(1200);
  await shot("desktop");
  compare("ref-hero", "desktop");
  await click("#motion");
  assert.equal(
    await page.locator("#motion").getAttribute("aria-pressed"),
    "false",
  );
  for (const id of [
    "about",
    "work",
    "expertise",
    "impact",
    "content",
    "speaking",
    "journey",
    "contact",
  ]) {
    await page.evaluate(
      (id) => document.getElementById(id).scrollIntoView(),
      id,
    );
    await shot("local-" + id);
    compare("ref1534" + id, "local-" + id);
  }
  for (const panel of ["#about", "#impact"])
    for (let i = 1; i < 4; i++) {
      await click(panel + " .tabs button:nth-child(" + i + ")");
      assert.equal(
        await page.locator(panel + " .panel").getAttribute("data-state"),
        String(i - 1),
      );
      await shot("local-" + panel.slice(1) + i);
    }
  for (let i = 1; i <= 3; i++) {
    await click(".fold:nth-child(" + i + ") button");
    assert.equal(await page.locator(".fold [aria-expanded=true]").count(), 1);
  }
  await click("summary");
  assert(await page.locator("details").evaluate((d) => d.open));
  await shot("expanded");
  await click("summary");
  for (let i of [2, 3, 1]) {
    await click(".filters button:nth-child(" + i + ")");
    assert.equal(
      await page.locator(".films article:visible").count(),
      i === 1 ? 6 : 3,
    );
    await shot("filter" + i);
  }
  for (const btn of await page.locator(".films button").all()) {
    await btn.click();
    assert(await page.locator("dialog").isVisible());
    await page.keyboard.press("Escape");
  }
  await click(".up");
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => scrollY), 0);
  for (const path of routes) {
    await visit(path + "/");
    assert.equal(await page.locator("h1").count(), 1);
    const links = await page
      .locator("a")
      .evaluateAll((els) =>
        els.map((a) => [
          a.pathname,
          a.hash,
          a.origin === location.origin,
          !!document.getElementById(a.hash.slice(1)),
        ]),
      );
    for (const [pathname, hash, local, exists] of links)
      if (local) {
        assert(pathname.startsWith(prefix + "/"), pathname);
        const url = pathname.slice(prefix.length);
        assert(routes.includes(url.replace(/\/$/, "")), url);
        if (hash && url.replace(/\/$/, "") === path)
          assert(exists, path + hash);
      }
    if (path === "/about")
      for (const s of await page.locator("summary").all()) {
        await s.click();
        await s.click();
      }
    await shot("route" + path.replaceAll("/", "-"));
  }
  await visit("/#work");
  await page.reload();
  await page.waitForTimeout(200);
  assert(Math.abs((await page.locator("#work").boundingBox()).y - 100) < 2);
  await click("#work .preview");
  await page.goBack();
  await page.goForward();
  assert(page.url().includes("migration"));
  for (const [width, height] of [
    [1920, 1080],
    [1534, 953],
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [901, 844],
    [900, 844],
    [768, 1024],
    [701, 844],
    [700, 844],
    [390, 844],
    [375, 812],
    [320, 640],
  ]) {
    await page.setViewportSize({ width, height });
    await visit("/");
    await shot("site" + width);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.equal(await page.locator("#menu").isVisible(), width <= 900);
    const bad = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          "h1,h2,h3,.copy,button:not(.thumb),summary,.tabs,footer a",
        ),
      ]
        .filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 5)
        .map((e) => e.innerText.slice(0, 35)),
    );
    if (bad.length) console.log(width, bad);
    if (width === 390) {
      compare("ref-390", "site390");
      await click("#menu");
      await shot("menu");
      await page.keyboard.press("Escape");
      assert(
        await page
          .locator("#menu")
          .evaluate((e) => document.activeElement === e),
      );
      await click("#menu");
      await click("nav a");
      await page.waitForTimeout(100);
      assert(page.url().endsWith("#work"));
    }
  }
  assert.deepEqual(errors, []);
  console.log("PASS", routes.length, "pages");
} finally {
  await browser.close();
}
