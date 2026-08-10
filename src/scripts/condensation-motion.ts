export function initCondensationMotion() {
  const svg = document.querySelector<SVGSVGElement>("svg[aria-hidden] filter#condensation-turbulence");
  if (!svg) return;

  const root = svg.ownerSVGElement;
  if (!root) return;

  const apply = () => {
    const reduced =
      document.documentElement.dataset.motion === "off" ||
      (document.documentElement.dataset.motion !== "on" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (reduced) {
      root.pauseAnimations();
    } else {
      root.unpauseAnimations();
    }
  };

  apply();

  const observer = new MutationObserver(apply);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", apply);
}
