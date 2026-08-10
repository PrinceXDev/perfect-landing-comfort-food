const STORAGE_KEY = "fridge:motion";

type MotionPref = "on" | "off";

function getStoredPref(): MotionPref | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === "on" || stored === "off" ? stored : null;
}

function apply(pref: MotionPref | null) {
  const html = document.documentElement;
  if (pref) {
    html.dataset.motion = pref;
  } else {
    delete html.dataset.motion;
  }
}

export function initMotionToggle() {
  const button = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  if (!button) return;

  const osReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pref = getStoredPref();
  apply(pref);

  const isOn = () => pref === "on" || (pref === null && !osReducedMotion);

  const render = () => {
    button.setAttribute("aria-pressed", String(isOn()));
    button.textContent = isOn() ? "Motion: on" : "Motion: off";
  };

  render();

  button.addEventListener("click", () => {
    pref = isOn() ? "off" : "on";
    localStorage.setItem(STORAGE_KEY, pref);
    apply(pref);
    render();
  });
}
