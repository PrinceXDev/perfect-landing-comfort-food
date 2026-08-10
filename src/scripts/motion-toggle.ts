import { safeStorage } from "./safe-storage";

const STORAGE_KEY = "fridge:motion";

type MotionPref = "on" | "off";

function getStoredPref(): MotionPref | null {
  const stored = safeStorage.get(STORAGE_KEY);
  return stored === "on" || stored === "off" ? stored : null;
}

function apply(isOn: boolean) {
  document.documentElement.dataset.motion = isOn ? "on" : "off";
}

export function initMotionToggle() {
  const button = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  if (!button) return;

  const osReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pref = getStoredPref();

  const isOn = () => pref === "on" || (pref === null && !osReducedMotion);
  apply(isOn());

  const render = () => {
    button.setAttribute("aria-pressed", String(isOn()));
    button.textContent = isOn() ? "Motion: on" : "Motion: off";
  };

  render();

  button.addEventListener("click", () => {
    pref = isOn() ? "off" : "on";
    safeStorage.set(STORAGE_KEY, pref);
    apply(isOn());
    render();
  });
}
