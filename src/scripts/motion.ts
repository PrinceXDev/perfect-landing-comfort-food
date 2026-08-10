export function shouldAnimate(): boolean {
  const pref = document.documentElement.dataset.motion;
  if (pref === "off") return false;
  if (pref === "on") return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function canViewTransition(): boolean {
  return typeof document.startViewTransition === "function" && shouldAnimate();
}
