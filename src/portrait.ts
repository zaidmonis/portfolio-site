// Sample the local portrait once per size. Keep coordinates in CSS pixels so
// the image and its point field stay registered across different pixel ratios.
const clamp = (x: number) => Math.max(0, Math.min(1, x));
function ramp(from: number, to: number, x: number) {
  const a = clamp((x - from) / (to - from));
  return a * a * (3 - 2 * a);
}
type Point = {
  x: number;
  y: number;
  phase: number;
  drift: number;
  light: number;
  warm: boolean;
  depth: number;
};
export function portrait(stage: HTMLElement) {
  const img = stage.querySelector("img")!;
  const canvas = stage.querySelector("canvas")!;
  const ctx = canvas.getContext("2d");
  const hero = stage.parentElement!;
  const intro = hero.querySelector<HTMLElement>(".intro")!;
  const effects = document.querySelector<HTMLButtonElement>("#effects")!;
  const mobile = matchMedia("(max-width:700px)");
  let enabled = localStorage.effects !== "off",
    running = false;
  let width = 0,
    height = 0,
    extra = 0,
    progress = 0,
    points: Point[] = [];
  let mouseX = -1000,
    mouseY = -1000,
    hover = 0;
  function sample() {
    if (!ctx || !img.naturalWidth) return;
    width = stage.offsetWidth;
    height = stage.offsetHeight;
    const dpr = Math.min(devicePixelRatio, 2);
    extra = width * 0.7;
    canvas.width = Math.round(width * 2.4 * dpr);
    canvas.height = Math.round(height * 1.25 * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, extra * dpr, height * 0.12 * dpr);
    const source = document.createElement("canvas");
    source.width = width;
    source.height = height;
    const brush = source.getContext("2d")!;
    brush.drawImage(img, 0, 0, width, height);
    const pixels = brush.getImageData(0, 0, width, height).data;
    const spacing = Math.max(2.45, width / 209);
    points = [];
    let seed = 37;
    const rand = () =>
      (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
    for (let row = 0; row * spacing < height; row++) {
      const y = row * spacing;
      for (let x = ((row % 2) * spacing) / 2; x < width; x += spacing) {
        const k = (Math.floor(y) * width + Math.floor(x)) * 4;
        const light = pixels[k] / 255;
        if (light < 0.028) continue;
        const u = x / width,
          v = y / height;
        points.push({
          depth: rand() - 0.5,
          x: x + (rand() - 0.5) * 0.29,
          y: y + (rand() - 0.5) * 0.29,
          phase: u * 42 + v * 15 + 2 * Math.sin(v * 10) + rand() * 0.45,
          drift:
            Math.sin(u * 12 + v * 4) * 0.14 +
            Math.sin(v * 11 + u * 6) * 0.11 +
            (rand() - 0.5) * 0.013,
          light:
            Math.pow(light, 0.77) *
            (0.58 + 0.42 * rand()) *
            (1 - ramp(0.675, 0.96, v)),
          warm: pixels[k + 1] < pixels[k] * 0.85,
        });
      }
    }
    update(running);
  }
  function update(active: boolean) {
    running = active;
    const live = active && (!mobile.matches || enabled);
    if (effects.hidden === active) effects.hidden = !active;
    if (effects.getAttribute("aria-pressed") !== String(enabled)) {
      effects.textContent = enabled
        ? "Disable live effects"
        : "Enable live effects";
      effects.setAttribute("aria-pressed", String(enabled));
    }
    if (stage.classList.contains("live") !== live)
      stage.classList.toggle("live", live);
    const heroHeight = hero.offsetHeight;
    progress = clamp(scrollY / heroHeight);
    const fade = ramp(0.1, 0.38, progress);
    stage.style.translate = live
      ? "0 " + Math.min(scrollY, heroHeight) + "px"
      : "none";
    img.style.opacity = live
      ? String((0.485 - 0.398 * fade) * (1 - ramp(0.46, 0.78, progress)))
      : "1";
    intro.style.translate = live
      ? "0 " + -Math.max(0, progress - 0.25) * heroHeight * 0.095 + "px"
      : "none";
    intro.style.opacity = live
      ? String(1 - ramp(0.25, 0.89, progress) * 0.82)
      : "1";
  }
  effects.onclick = () => {
    enabled = !enabled;
    localStorage.effects = enabled ? "on" : "off";
    update(running);
  };
  img
    .decode()
    .then(sample)
    .catch(() => {});
  new ResizeObserver(sample).observe(stage);
  addEventListener("pointermove", (e) => {
    if (progress > 0.62) return;
    const bounds = stage.getBoundingClientRect();
    mouseX = e.clientX - bounds.left;
    mouseY = e.clientY - bounds.top;
  });
  document.addEventListener("pointerleave", () => {
    mouseX = mouseY = -1000;
  });
  function draw(time: number) {
    if (!ctx || !running || (!enabled && mobile.matches)) return;
    ctx.clearRect(-extra, -height * 0.12, width + extra * 2, height * 1.25);
    if (progress > 0.65) return;
    const t = time * 0.00072;
    const drift = ramp(0.1, 0.54, progress),
      loosen = ramp(0.07, 0.27, progress);
    const spread = width * drift;
    const alpha = (1 - ramp(0.23, 0.57, progress)) * (1 - 0.36 * loosen);
    const size = Math.max(1.25, width / 390);
    hover +=
      (Number(mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) -
        hover) *
      0.15;
    ctx.fillStyle = "#fffbf4";
    let warm = false;
    for (const point of points) {
      const { x, y, phase, light } = point;
      const wave = Math.sin(phase + t * 1.1);
      const dx = x - mouseX,
        dy = y - mouseY;
      const near =
        hover * Math.max(0, 1 - (dx * dx + dy * dy) / (width * width * 0.025));
      const offset = 1.1 + loosen * 1.35;
      const outside = ramp(0.625, 0.83, y / height);
      const X =
        x +
        wave * offset +
        spread *
          ((x / width - 0.5) * (2.1 - outside * 1.8) +
            point.drift +
            0.06 * Math.cos(phase * 0.28 + t) +
            point.depth * (0.025 + outside * 0.2)) +
        dx * near * 0.16;
      const Y =
        y +
        Math.cos(phase * 0.71 + t) * offset +
        height *
          loosen *
          (0.032 * Math.sin(phase * 0.32 + t) +
            0.52 * drift * (0.5 - y / height) +
            point.depth * (0.01 + outside * 0.12)) +
        dy * near * 0.16;
      if (warm !== point.warm) {
        warm = point.warm;
        ctx.fillStyle = warm ? "#ffa359" : "#fffbf4";
      }
      ctx.globalAlpha = clamp(
        alpha *
          (light * (1.04 + 0.31 * wave) + near * 0.32 + (warm ? 0.19 : 0)),
      );
      ctx.fillRect(X, Y, size, size * 1.12);
    }
  }
  return { update, draw };
}
