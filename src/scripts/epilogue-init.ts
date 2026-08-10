import { createSignalTracker } from "./epilogue-signals";
import { selectEpilogue } from "./epilogue";

export function initEpilogue() {
  const epilogueEl = document.querySelector<HTMLElement>("[data-epilogue]");
  const freezerAct = document.querySelector<HTMLElement>('[data-shelf-act="freezer"]');
  if (!epilogueEl || !freezerAct) return;

  const tracker = createSignalTracker();
  tracker.setTotalItemsCount(document.querySelectorAll("[data-shelf-item], [data-jar-item]").length);

  let committed = false;

  document.addEventListener("pointerdown", () => tracker.recordPointerdown(), { once: true });
  document.addEventListener("keydown", () => tracker.recordKeydown(), { once: true });

  document.querySelectorAll<HTMLButtonElement>("[data-shelf-item], [data-jar-item]").forEach((item) => {
    item.addEventListener("click", () => tracker.recordItemOpened());
  });

  document.querySelector<HTMLButtonElement>("[data-jar-item]")?.addEventListener("click", () => {
    tracker.recordJarSolved();
  });

  const pullTab = document.querySelector<HTMLButtonElement>("[data-pull-tab]");
  if (pullTab) {
    const observer = new MutationObserver(() => {
      const isOpen = pullTab.getAttribute("aria-pressed") === "true";
      if (isOpen) tracker.recordDoorOpened();
      else tracker.recordDoorClosed();
    });
    observer.observe(pullTab, { attributes: true, attributeFilter: ["aria-pressed"] });
  }

  document.querySelectorAll<HTMLElement>("[data-shelf-act]").forEach((act) => {
    const actId = act.dataset.shelfAct ?? "";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tracker.recordActVisible(actId, performance.now());
        else tracker.recordActHidden(actId, performance.now());
      },
      { threshold: 0 }
    );
    observer.observe(act);
  });

  const commitEpilogue = () => {
    if (committed) return;
    committed = true;
    const signals = tracker.commit(performance.now());
    epilogueEl.textContent = selectEpilogue(signals);
  };

  // "Exiting" the freezer act means its top has scrolled above the viewport
  // top — i.e. the visitor has moved on to reading what comes after it. The
  // freezer section can be taller than the viewport, so waiting for it to
  // scroll fully out of view (bottom < 0) would never happen on short
  // viewports; its top crossing 0 is the correct read-order signal instead.
  const checkFreezerExited = () => {
    if (freezerAct.getBoundingClientRect().top < 0) {
      commitEpilogue();
      window.removeEventListener("scroll", checkFreezerExited);
      freezerObserver.disconnect();
    }
  };

  const freezerObserver = new IntersectionObserver(checkFreezerExited, { threshold: 0 });
  freezerObserver.observe(freezerAct);

  // IntersectionObserver callbacks can be coalesced by the browser when many
  // frames are skipped (e.g. a fast programmatic scroll), so a passive scroll
  // listener backs it up to guarantee the commit still happens on exit.
  window.addEventListener("scroll", checkFreezerExited, { passive: true });
}
