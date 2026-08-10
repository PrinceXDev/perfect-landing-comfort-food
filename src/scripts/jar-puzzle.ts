export function initJarPuzzle() {
  const root = document.querySelector<HTMLElement>("[data-jar-puzzle]");
  const jar = document.querySelector<HTMLButtonElement>("[data-jar-item]");
  const status = document.querySelector<HTMLElement>("[data-jar-status]");
  if (!root || !jar) return;

  const blockers = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-jar-blocker]"));
  const moved = new Set<string>();

  const checkComplete = () => {
    if (moved.size === blockers.length) {
      jar.disabled = false;
      if (status) status.textContent = "The jar at the back is reachable now.";
    }
  };

  blockers.forEach((blocker) => {
    blocker.addEventListener("click", () => {
      const id = blocker.dataset.jarBlocker ?? "";
      moved.add(id);
      blocker.dataset.moved = "true";
      blocker.setAttribute("aria-pressed", "true");
      checkComplete();
    });
  });
}
