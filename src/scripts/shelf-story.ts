import { canViewTransition } from "./motion";

export function initShelfStory() {
  const items = document.querySelectorAll<HTMLButtonElement>("[data-shelf-item], [data-jar-item]");
  const panel = document.querySelector<HTMLDialogElement>("[data-story-panel]");
  const panelTitle = document.querySelector<HTMLElement>("[data-story-title]");
  const panelBody = document.querySelector<HTMLElement>("[data-story-body]");
  const closeBtn = document.querySelector<HTMLButtonElement>("[data-story-close]");
  if (!panel || !panelTitle || !panelBody || !closeBtn) return;

  let lastFocused: HTMLElement | null = null;

  const openStory = (item: HTMLButtonElement) => {
    lastFocused = item;
    const label = item.dataset.label ?? "";
    const story = item.dataset.story ?? "";
    const vtName = item.dataset.vtName ?? "";

    const apply = () => {
      item.style.viewTransitionName = "";
      panelTitle.textContent = label;
      panelBody.textContent = story;
      panel.showModal();
      panel.style.viewTransitionName = vtName;
    };

    if (canViewTransition()) {
      item.style.viewTransitionName = vtName;
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const closeStory = () => {
    const returningItem = lastFocused;
    const vtName = returningItem?.dataset.vtName ?? "";

    const apply = () => {
      panel.style.viewTransitionName = "";
      panel.close();
      if (returningItem) returningItem.style.viewTransitionName = vtName;
    };

    if (canViewTransition()) {
      const transition = document.startViewTransition(apply);
      transition.finished.finally(() => {
        if (returningItem) returningItem.style.viewTransitionName = "";
      });
    } else {
      apply();
    }
  };

  items.forEach((item) => {
    item.addEventListener("click", () => openStory(item));
  });

  closeBtn.addEventListener("click", closeStory);

  // <dialog> already closes on Escape and restores focus to the invoking
  // element on its own — this just keeps our View Transition in the loop
  // when the browser's native Escape handling fires `cancel`.
  panel.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeStory();
  });
}
