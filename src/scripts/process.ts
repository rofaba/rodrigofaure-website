import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scan vertical de la sección "Cómo trabajo". El haz baja ligado al scroll
// (scrub) y va activando cada paso al pasar por él. Al subir, se desactivan.
//
// reduced-motion: no se ejecuta; el haz queda estático arriba y los pasos
// permanecen legibles (el highlight es solo decorativo).
export function initProcess() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const list = document.querySelector<HTMLElement>("[data-process]");
  if (!list) return;
  const beam = list.querySelector<HTMLElement>("[data-beam]");
  const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
  if (!beam || !steps.length) return;

  gsap.registerPlugin(ScrollTrigger);

  const setActive = (progress: number) => {
    const travel = list.offsetHeight - beam.offsetHeight;
    const beamCenter = progress * travel + beam.offsetHeight * 0.5;
    steps.forEach((step) => {
      const trigger = step.offsetTop + step.offsetHeight * 0.4;
      step.classList.toggle("is-active", beamCenter >= trigger);
    });
  };

  gsap.to(beam, {
    y: () => list.offsetHeight - beam.offsetHeight,
    ease: "none",
    scrollTrigger: {
      trigger: list,
      start: "top 68%",
      end: "bottom 82%",
      scrub: 0.4,
      onUpdate: (self) => setActive(self.progress),
      onRefresh: (self) => setActive(self.progress),
    },
  });
}
