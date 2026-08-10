const STORAGE_KEY = "fridge:lit";

export function initLitToggle() {
  const button = document.querySelector<HTMLButtonElement>("[data-lit-toggle]");
  if (!button) return;

  const html = document.documentElement;

  const apply = (lit: boolean) => {
    html.dataset.lit = String(lit);
    button.setAttribute("aria-pressed", String(lit));
  };

  apply(localStorage.getItem(STORAGE_KEY) === "true");

  button.addEventListener("click", () => {
    const next = html.dataset.lit !== "true";
    localStorage.setItem(STORAGE_KEY, String(next));
    apply(next);
  });
}
