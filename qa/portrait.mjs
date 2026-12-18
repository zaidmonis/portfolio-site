import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [390, 1534]) {
    const phone = width === 390;
    const p = await b.newPage({
      viewport: { width, height: phone ? 844 : 953 },
      hasTouch: phone,
      isMobile: phone,
      deviceScaleFactor: phone ? 2 : 1,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto((process.env.BASE_URL || "http://localhost:4173") + "/");
    await p.waitForFunction(
      () => document.querySelector(".portrait canvas").width > 300,
    );
    async function frame(y) {
      await p.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
      await p.waitForTimeout(185);
      return p.evaluate(() => {
        const stage = document.querySelector(".portrait"),
          c = stage.querySelector("canvas"),
          pixels = c
            .getContext("2d")
            .getImageData(0, 0, c.width, c.height).data;
        let sum = 0,
          spread = 0;
        for (let i = 3; i < pixels.length; i += 4) {
          const alpha = pixels[i];
          if (!alpha) continue;
          sum += alpha;
          spread += alpha * Math.abs(((i >> 2) % c.width) / c.width - 0.5);
        }
        return {
          top: stage.getBoundingClientRect().top,
          spread: sum ? spread / sum : 0,
          opacity: +stage.querySelector("img").style.opacity,
        };
      });
    }
    const initial = await frame(0),
      mid = await frame(280),
      faded = await frame(610),
      back = await frame(0);
    assert(Math.abs(initial.top - mid.top) < 2);
    assert(mid.spread > initial.spread * 1.2);
    assert(faded.opacity < 0.1);
    assert(Math.abs(initial.spread - back.spread) < 0.01);
    if (phone) {
      await p.tap("#effects");
      assert(await p.locator(".portrait canvas").isHidden());
      await p.tap("#effects");
      assert(await p.locator(".portrait canvas").isVisible());
    }
    await p.click("#motion");
    assert(await p.locator(".portrait canvas").isHidden());
    await p.click("#motion");
    assert((await frame(240)).spread > initial.spread);
    await p.evaluate(() => localStorage.clear());
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    await p.waitForSelector(".portrait img");
    assert(await p.locator(".portrait canvas").isHidden());
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      width,
      "px, mean horizontal spread ratio",
      (mid.spread / initial.spread).toFixed(2),
      "reversal, pause and reduced motion",
    );
    await p.close();
  }
} finally {
  await b.close();
}
