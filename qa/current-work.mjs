import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
for (const name of readdirSync("dist", { recursive: true })) {
  assert(!/\.md$|-attachments/.test(name));
  if (/\.(js|css|html)$/.test(name))
    assert(
      !/GFIT-|Work-Summary|GID\s+\d+|PORTFOLIO_TRACKER|gitlab\.[\w.-]+\//i.test(
        readFileSync("dist/" + name, "utf8"),
      ),
    );
}
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1534]) {
    const p = await b.newPage({
      viewport: { width, height: width === 390 ? 844 : 953 },
      reducedMotion: "reduce",
    });
    const base = process.env.BASE_URL || "http://localhost:4173";
    await p.goto(base + "/#manufacturing");
    await p.waitForSelector("#manufacturing");
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(180);
    assert.equal(await p.locator(".manufacturing .example").count(), 3);
    assert.equal(await p.locator(".films article").count(), 6);
    assert.equal(await p.locator("#speaking").count(), 1);
    assert((await p.locator("#impact").innerText()).includes("Thoughtworks"));
    await p.screenshot({ path: "qa/manufacturing-" + width + ".png" });
    await p.locator("#manufacturing a").click();
    await p.getByText("A repeatable migration", { exact: true }).waitFor();
    for (const [url, phrase] of [
      ["/about", "Model Context Protocol"],
      ["/education", "Simulating equipment failures."],
      ["/work", "Minibank"],
    ]) {
      await p.goto(base + url + "/");
      await p.waitForSelector("h1");
      assert((await p.locator("main").textContent()).includes(phrase));
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    console.log("PASS current work", width);
    await p.close();
  }
} finally {
  await b.close();
}
