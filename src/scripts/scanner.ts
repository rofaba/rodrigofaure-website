// Escáner del hero (Canvas 2D). Fragmentos dispersos a la izquierda que un haz
// recorre y "activa", trazando conexiones hacia el sistema ordenado de la derecha.
//
// Sobriedad y rendimiento:
// - No se ejecuta con reduced-motion ni en móvil (< 720px): se muestra el
//   fallback estático del hero.
// - Pausa el bucle cuando el canvas sale del viewport o la pestaña se oculta.
// - 11 nodos + 1 haz + pocas líneas → trivial a 60fps.
// - Si algo falla, el fallback estático permanece (la clase `scanner-on` solo se
//   añade cuando la medición del canvas es válida).

declare global {
  interface Window {
    __scannerOn?: boolean;
  }
}

export function initScanner() {
  const canvas = document.querySelector<HTMLCanvasElement>(
    "[data-scanner-canvas]",
  );
  if (!canvas) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  if (window.innerWidth < 720) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fb: string) =>
    css.getPropertyValue(name).trim() || fb;
  const ACCENT = v("--color-accent", "#54c6d8");
  const STRONG = v("--color-accent-strong", "#8be3f0");
  const MUTED = v("--color-muted", "#8b96a2");
  const FAINT = v("--color-faint", "#5a6470");
  const INK = v("--color-ink", "#eaedf0");

  const inputs = [
    "tareas repetitivas",
    "datos dispersos",
    "procesos manuales",
    "hojas de cálculo",
    "emails",
    "herramientas desconectadas",
  ];
  const outputs = [
    "automatización",
    "dashboard",
    "software interno",
    "IA aplicada",
    "documentación",
  ];
  const map = [0, 1, 2, 1, 3, 4]; // input i → output map[i]
  // posiciones x deterministas (sensación de desorden, no aleatorio en cada carga)
  const seedX = [0.1, 0.31, 0.15, 0.35, 0.21, 0.12];

  type Node = {
    x: number;
    y: number;
    nx: number;
    label: string;
    active: boolean;
    actAt: number;
  };

  let w = 0,
    h = 0,
    dpr = 1;
  let inNodes: Node[] = [];
  let outNodes: Node[] = [];

  function layout() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    if (!w || !h) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    outNodes = outputs.map((label, i) => ({
      x: w * 0.82,
      y: h * (0.2 + (0.6 * i) / (outputs.length - 1)),
      nx: 0.82,
      label,
      active: false,
      actAt: 0,
    }));
    inNodes = inputs.map((label, i) => ({
      x: w * seedX[i % seedX.length],
      y: h * (0.13 + (0.74 * i) / (inputs.length - 1)),
      nx: seedX[i % seedX.length],
      label,
      active: false,
      actAt: 0,
    }));
  }

  const SWEEP = 3800;
  const HOLD = 1100;
  const RESET = 600;
  const CYCLE = SWEEP + HOLD + RESET;
  let start = 0;
  let raf = 0;
  let inView = true;
  let visible = true;

  function alpha(color: string, a: number) {
    const c = color.trim();
    if (c[0] === "#") {
      const r = parseInt(c.slice(1, 3), 16);
      const g = parseInt(c.slice(3, 5), 16);
      const b = parseInt(c.slice(5, 7), 16);
      return `rgba(${r},${g},${b},${a})`;
    }
    return c;
  }

  function dot(x: number, y: number, r: number, color: string, a: number) {
    ctx!.beginPath();
    ctx!.arc(x, y, r, 0, Math.PI * 2);
    ctx!.fillStyle = alpha(color, a);
    ctx!.fill();
  }

  function frame(now: number) {
    const t = (now - start) % CYCLE;
    const phase = t < SWEEP ? "sweep" : t < SWEEP + HOLD ? "hold" : "reset";
    const beam = phase === "sweep" ? t / SWEEP : 1;
    const beamX = (0.04 + (0.9 - 0.04) * beam) * w;
    const fade =
      phase === "reset" ? 1 - (t - (SWEEP + HOLD)) / RESET : 1;

    ctx!.clearRect(0, 0, w, h);

    inNodes.forEach((n) => {
      if (phase === "sweep" && beam >= n.nx && !n.active) {
        n.active = true;
        n.actAt = now;
      }
      if (phase === "reset") n.active = false;
    });
    outNodes.forEach((o) => (o.active = false));
    inNodes.forEach((n, i) => {
      if (n.active) outNodes[map[i]].active = true;
    });

    // conexiones
    inNodes.forEach((n, i) => {
      if (!n.active) return;
      const o = outNodes[map[i]];
      const prog = Math.min(1, (now - n.actAt) / 420);
      const ex = n.x + (o.x - n.x) * prog;
      const ey = n.y + (o.y - n.y) * prog;
      const midX = n.x + (o.x - n.x) * 0.5;
      ctx!.beginPath();
      ctx!.moveTo(n.x, n.y);
      ctx!.bezierCurveTo(midX, n.y, midX, o.y, ex, ey);
      ctx!.strokeStyle = alpha(ACCENT, 0.28 * fade);
      ctx!.lineWidth = 1;
      ctx!.stroke();
    });

    // región barrida (tinte muy tenue)
    if (phase !== "reset") {
      ctx!.fillStyle = alpha(ACCENT, 0.04);
      ctx!.fillRect(0.04 * w, 0, Math.max(0, beamX - 0.04 * w), h);
    }

    ctx!.font = '11px "Space Mono", ui-monospace, monospace';
    ctx!.textBaseline = "middle";

    inNodes.forEach((n) => {
      dot(n.x, n.y, n.active ? 3 : 2.2, n.active ? ACCENT : FAINT, (n.active ? 1 : 0.7) * fade);
      ctx!.textAlign = "left";
      ctx!.fillStyle = alpha(n.active ? MUTED : FAINT, (n.active ? 0.95 : 0.6) * fade);
      ctx!.fillText(n.label, n.x + 8, n.y);
    });

    outNodes.forEach((o) => {
      ctx!.textAlign = "right";
      ctx!.fillStyle = alpha(o.active ? INK : MUTED, (o.active ? 1 : 0.7) * fade);
      ctx!.fillText(o.label, o.x - 8, o.y);
      dot(o.x, o.y, o.active ? 3.2 : 2.4, o.active ? STRONG : MUTED, (o.active ? 1 : 0.8) * fade);
    });

    // haz
    if (phase !== "reset") {
      const grad = ctx!.createLinearGradient(beamX, 0, beamX, h);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.5, alpha(STRONG, 0.9));
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.save();
      ctx!.shadowColor = ACCENT;
      ctx!.shadowBlur = 16;
      ctx!.fillStyle = grad;
      ctx!.fillRect(beamX - 1, 0, 2, h);
      ctx!.restore();
    }

    raf = requestAnimationFrame(frame);
  }

  function play() {
    if (raf || !inView || !visible) return;
    start = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function pause() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  // arranque (solo si la medición es válida; si no, se queda el fallback)
  document.documentElement.classList.add("scanner-on");
  layout();
  if (!w || !h) {
    document.documentElement.classList.remove("scanner-on");
    return;
  }
  window.__scannerOn = true;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        inView = e.isIntersecting;
        inView ? play() : pause();
      });
    },
    { threshold: 0 },
  );
  io.observe(canvas);

  document.addEventListener("visibilitychange", () => {
    visible = !document.hidden;
    visible ? play() : pause();
  });

  let rt = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(layout, 150);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      layout();
      play();
    });
  } else {
    play();
  }
}
