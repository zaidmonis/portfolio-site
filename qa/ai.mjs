import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.env.BASE_URL || "http://localhost:4173";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 320, 768, 1534]) {
    const p = await b.newPage({
      viewport: { width, height: width > 900 ? 953 : 844 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(3500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(base + "/");
    if (width <= 900) await p.locator("#menu").click();
    await p.locator('nav a[href$="/#ai"]').click();
    await p.waitForURL("**/#ai");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(120);
    await p.screenshot({ path: "qa/ai-home-" + width + ".png" });
    await p.locator("#ai article a").click();
    await p.waitForSelector(".ai-skills");
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "qa/ai-page-" + width + ".png" });
    for (const [i, phrase] of ["API", "pipeline", "issue", "data"].entries()) {
      await p.locator(".ai-nodes button").nth(i).click();
      assert.equal(await p.locator(".ai-nodes [aria-pressed=true]").count(), 1);
      assert.equal(await p.locator(".ai-example h3:visible").count(), 1);
      assert(
        (await p.locator(".ai-example h3:visible").innerText()).includes(
          phrase,
        ),
      );
    }
    assert.equal(await p.locator(".ai-skills summary").count(), 6);
    for (const item of await p.locator(".ai-skills details").all()) {
      await item.locator("summary").click();
      assert(await item.locator("p").isVisible());
    }
    assert.equal(
      await p
        .locator(".ai-tests .value")
        .allTextContents()
        .then((a) => a.join(",")),
      "91,24",
    );
    assert(!(await p.locator("main").innerText()).includes("Seagate"));
    assert.deepEqual(
      await p.evaluate(() =>
        [
          ...document.querySelectorAll(
            "h1,h2,h3,.ai-nodes button,.ai-skills summary,.ai-example",
          ),
        ]
          .filter(
            (e) =>
              e.getBoundingClientRect().right > innerWidth + 1 ||
              e.scrollWidth > e.clientWidth + 4,
          )
          .map((e) => e.innerText),
      ),
      [],
    );
    assert.deepEqual(errors, []);
    console.log("PASS AI page and controls", width);
    await p.close();
  }
} finally {
  await b.close();
}
