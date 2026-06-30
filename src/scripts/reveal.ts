import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

// Reveals sobrios al hacer scroll. Filosofía: el movimiento sirve para guiar la
// lectura, no para llamar la atención. Fade + desplazamiento corto, una sola vez.
//
// Accesibilidad / sin JS:
// - Si `prefers-reduced-motion: reduce`, no se hace nada (el contenido ya está
//   visible porque la clase `js-anim` solo se añade cuando hay movimiento permitido).
// - Sin JS, el CSS no oculta nada → la web se ve completa igualmente.
export function initReveal() {
  // Avisa al failsafe del <head> de que el reveal está operativo.
  window.__revealReady = true;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  gsap.registerPlugin(ScrollTrigger);

  const D = 0.6;
  const EASE = "power2.out";

  // 1) Grupos con stagger (p. ej. rejillas de tarjetas)
  const groups = document.querySelectorAll<HTMLElement>("[data-reveal-group]");
  groups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!items.length) return;
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: D,
      ease: EASE,
      stagger: 0.08,
      scrollTrigger: { trigger: group, start: "top 82%", once: true },
    });
  });

  // 2) Elementos individuales (los que no viven dentro de un grupo)
  const singles = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  ).filter((el) => !el.closest("[data-reveal-group]"));

  singles.forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: D,
      ease: EASE,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });

  // Recalcular tras cargar fuentes (evita desajustes de posición)
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
