import { portrait } from "./portrait.ts";
import { perspectives, disciplines, films } from "./data.ts";
export function activate(link: (s: string, url: string) => string) {
  const get = (s: string) => document.querySelector<HTMLElement>(s)!;
  const all = (s: string) => document.querySelectorAll<HTMLElement>(s);
  const header = get("header"),
    menu = get("#menu"),
    motion = get("#motion"),
    root = document.documentElement;
  const stage = get(".portrait");
  const field = stage ? portrait(stage) : null;
  let previous = scrollY;
  function scroll() {
    header.classList.toggle(
      "hide",
      scrollY > 88 &&
        (scrollY > previous ||
          (scrollY === previous && header.classList.contains("hide"))) &&
        !header.classList.contains("open"),
    );
    previous = scrollY;
    field?.update(!paused);
    get("#progress").style.transform =
      "scaleX(" + scrollY / Math.max(1, root.scrollHeight - innerHeight) + ")";
  }
  addEventListener("scroll", scroll, { passive: true });
  new ResizeObserver(scroll).observe(document.body);
  function toggle(open: boolean) {
    header.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.innerHTML = open ? "Close <b>×</b>" : "Menu <b>☰</b>";
    root.style.overflow = open ? "hidden" : "";
    get("main").inert = open;
    motion.inert = open;
    if (!open) menu.focus({ preventScroll: true });
  }
  menu.onclick = () => toggle(!header.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (
      header.classList.contains("open") &&
      (!(e.target instanceof Element) || !e.target.closest("#menu"))
    )
      toggle(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("open")) toggle(false);
  });
  addEventListener("resize", () => {
    if (innerWidth > 900 && header.classList.contains("open")) toggle(false);
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused =
    localStorage.motion === "off" ||
    (localStorage.motion !== "on" && reduced.matches);
  function setMotion() {
    root.classList.toggle("paused", paused);
    field?.update(!paused);
    root.classList.toggle("enabled", !paused);
    motion.innerHTML = paused ? "▷　Motion off" : "Ⅱ　Motion on";
    motion.setAttribute("aria-pressed", String(!paused));
    motion.setAttribute(
      "aria-label",
      paused ? "Enable motion" : "Pause motion",
    );
  }
  setMotion();
  motion.onclick = () => {
    paused = !paused;
    localStorage.motion = paused ? "off" : "on";
    setMotion();
    animate();
  };
  // Keep the real label and link width intact during the short decoding pass.
  if (!paused && stage && innerWidth > 700) {
    const labels = Array.from(
      all("nav .mask,.actions .mask,.intro .mono"),
      (node, index) => {
        const text =
          node.firstElementChild?.textContent || node.textContent || "";
        const layer = document.createElement("span");
        layer.setAttribute("aria-hidden", "true");
        layer.className = "decode";
        node.append(layer);
        return { node, layer, text, delay: index * 40 };
      },
    );
    const start = performance.now();
    const timer = setInterval(() => {
      const t = performance.now() - start;
      for (const { node, layer, text, delay } of labels) {
        const i = Math.floor(((t - delay) / 620) * text.length);
        if (paused || i >= text.length) {
          node.classList.remove("decoding");
          layer.remove();
        } else if (i >= 0 && layer.isConnected) {
          node.classList.add("decoding");
          layer.textContent =
            text.slice(0, i + 1) +
            Array.from(
              { length: Math.min(5, text.length - i - 1) },
              () => "·01/—"[Math.floor(Math.random() * 5)],
            ).join("");
        }
      }
      if (t > 1100 || paused) clearInterval(timer);
    }, 48);
  }
  const reveal = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("seen");
        reveal.unobserve(e.target);
      }
    }),
  );
  all(
    ".heading,.card,.row,.timeline article,.films article,.stage,.columns>article",
  ).forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
  });
  all(".panel").forEach((el) => {
    const tabs = el.querySelectorAll("button");
    function select(i: number) {
      el.dataset.state = String(i);
      const [, state, title, text, cta, url] = perspectives[i];
      el.querySelector(".mono span")!.textContent = "0" + (i + 1) + " / 03";
      el.querySelector(".state")!.textContent = state;
      el.querySelector(".response")!.innerHTML =
        "<h3>" + title + "</h3><p>" + text + "</p>" + link(cta, url);
      tabs.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      const canvas = el.querySelector("canvas")!;
      mesh(canvas, 0);
      if (!paused && el.matches(":focus-within")) {
        for (const part of [canvas, el.querySelector(".response")!]) {
          part.animate(
            [
              { opacity: 0.25, transform: "translateY(6px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 350, easing: "ease-out" },
          );
        }
      }
    }
    tabs.forEach((b, k) => (b.onclick = () => select(k)));
    select(Number(el.dataset.state));
  });
  const nodes = all(".ai-nodes button");
  nodes.forEach((button, i) => {
    button.onclick = () => {
      nodes.forEach((node, k) => {
        node.setAttribute("aria-pressed", String(k === i));
        get("#ai-example-" + k).hidden = k !== i;
        document
          .querySelectorAll(".ai-paths path")
          [k].classList.toggle("selected", k === i);
      });
      if (!paused)
        get("#ai-example-" + i).animate(
          [
            { opacity: 0.25, transform: "translateY(5px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 240 },
        );
    };
  });
  document.querySelector(".ai-paths path")?.classList.add("selected");
  const folds = all(".fold button");
  function expand(i: number) {
    folds.forEach((b, k) => {
      b.setAttribute("aria-expanded", String(i === k));
      get("#fold" + k).inert = i !== k;
    });
    const d = disciplines[i];
    get("#process").innerHTML =
      '<small class="mono">' +
      d[0] +
      "</small>" +
      d
        .slice(4, 7)
        .map((s, k) => "<div><small>0" + (k + 1) + "</small>" + s + "</div>")
        .join("") +
      link("Explore the work", d[7]);
  }
  folds.forEach((b, i) => (b.onclick = () => expand(i)));
  if (folds.length) expand(0);
  const filters = all(".filters button");
  filters.forEach(
    (b, i) =>
      (b.onclick = () => {
        filters.forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
        all(".films article").forEach(
          (a) => (a.hidden = !!i && Number(a.dataset.group) !== i),
        );
        get(".filters small").textContent =
          (i ? "03" : "06") + " film previews";
      }),
  );
  const dialog = document.querySelector("dialog");
  if (dialog) {
    all(".thumb").forEach(
      (b, i) =>
        (b.onclick = () => {
          get("dialog h3").textContent = films[i];
          get("dialog div").className = "thumb t" + i;
          dialog.showModal();
        }),
    );
    get("dialog button").onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog) dialog.close();
    };
  }
  function mesh(c: HTMLCanvasElement, time: number) {
    const w = c.clientWidth,
      h = c.clientHeight,
      d = Math.min(devicePixelRatio, 2),
      ctx = c.getContext("2d");
    if (!ctx || !w) return;
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
      c.width = w * d;
      c.height = h * d;
    }
    ctx.setTransform(d, 0, 0, d, (w * d) / 2, (h * d) / 2);
    ctx.clearRect(-w / 2, -h / 2, w, h);
    const mode = Number(c.parentElement!.dataset.state),
      size = Math.min(w * 0.72, h * 0.88),
      t = time * 0.00045;
    if (innerWidth <= 700) {
      // Mobile uses outlined figures, with a smaller second instance.
      const extent = Math.min(w - 20, h <= 230 ? 200 : 250);
      ctx.strokeStyle = "rgba(216,165,110,.56)";
      ctx.lineWidth = 0.85;
      for (let j = 0; j < 5; j++) {
        const r = (extent - j * extent * 0.16) * 0.5;
        ctx.beginPath();
        if (mode === 0) ctx.rect(-r, -r - 2, r * 2, r * 2);
        if (mode === 1) ctx.arc(0, 0, r, 0, Math.PI * 2);
        if (mode === 2)
          ctx.ellipse(
            0,
            0,
            r,
            extent * 0.21,
            (j * Math.PI) / 5,
            0,
            Math.PI * 2,
          );
        ctx.stroke();
      }
      return;
    }
    ctx.fillStyle = "#d9a674";
    for (let j = 0; j < 42; j++)
      for (let k = 0; k < 55; k++) {
        const u = k / 54,
          v = j / 41,
          a = u * 6.28 + v * 0.8 + t * 0.15,
          r = v * 0.49;
        let x = (u - 0.5) * 0.92,
          y =
            (v - 0.5) * (0.92 - 0.1 * u) + 0.013 * Math.sin(16 * u + t + v * 6);
        if (mode === 1) {
          x = r * Math.cos(a) + 0.08 * Math.sin(8 * v + t);
          y = r * Math.sin(a) + 0.06 * Math.cos(9 * v + t);
        }
        if (mode === 2) {
          const theta = (j * 55 + k) * 2.39996 + t * 0.15,
            rad = 0.5 * Math.sqrt(1 - (v * 2 - 1) ** 2);
          x = Math.cos(theta) * rad;
          y = v - 0.5 + 0.05 * Math.sin(theta * 12 + t);
        }
        ctx.globalAlpha =
          0.35 + 0.48 * Math.abs(Math.sin(k * 342 + j * 76 + t));
        ctx.fillRect(x * size, y * size, 1.35, 1.35);
      }
  }
  const live = new Set<HTMLCanvasElement>();
  let raf = 0,
    last = 0;
  const face = document.querySelector<HTMLCanvasElement>(".portrait canvas");
  function animate(t = 0) {
    cancelAnimationFrame(raf);
    if (document.hidden || paused || !live.size) return;
    if (t - last > (face && live.has(face) ? 15 : 40)) {
      live.forEach((c) => (c === face ? field?.draw(t) : mesh(c, t)));
      last = t;
    }
    raf = requestAnimationFrame(animate);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const c = e.target as HTMLCanvasElement;
      if (e.isIntersecting && (c === face || innerWidth > 700)) live.add(c);
      else live.delete(c);
    }
    animate();
  });
  document.querySelectorAll("canvas").forEach((c) => {
    observer.observe(c);
    if (c !== face)
      new ResizeObserver(() => {
        mesh(c, 0);
        observer.unobserve(c);
        observer.observe(c);
      }).observe(c);
  });
  document.addEventListener("visibilitychange", () => animate());
  if (location.hash)
    requestAnimationFrame(() =>
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" }),
    );
}
