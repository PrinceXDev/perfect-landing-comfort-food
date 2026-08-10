import { shouldAnimate } from "./motion";

export function initCondensationMotion() {
  const svg = document.querySelector<SVGSVGElement>("svg[aria-hidden] filter#condensation-turbulence");
  if (!svg) return;

  const root = svg.ownerSVGElement;
  if (!root) return;

  const apply = () => {
    if (shouldAnimate()) {
      root.unpauseAnimations();
    } else {
      root.pauseAnimations();
    }
  };

  apply();

  const observer = new MutationObserver(apply);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", apply);
}
