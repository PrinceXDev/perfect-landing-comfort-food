import { safeStorage } from "./safe-storage";

const STORAGE_KEY = "fridge:lit";

export function initLitToggle() {
  const html = document.documentElement;
  const button = document.querySelector<HTMLButtonElement>("[data-lit-toggle]");

  const apply = (lit: boolean) => {
    html.dataset.lit = String(lit);
    button?.setAttribute("aria-pressed", String(lit));
  };

  // Applied on every page, even ones without the toggle button itself
  // (e.g. /accessibility), so the preference is visually honoured everywhere.
  apply(safeStorage.get(STORAGE_KEY) === "true");

  button?.addEventListener("click", () => {
    const next = html.dataset.lit !== "true";
    safeStorage.set(STORAGE_KEY, String(next));
    apply(next);
  });
}
