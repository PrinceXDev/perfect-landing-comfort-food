export function initShelfStory() {
  const items = document.querySelectorAll<HTMLButtonElement>("[data-shelf-item], [data-jar-item]");
  const panel = document.querySelector<HTMLElement>("[data-story-panel]");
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
      panel.hidden = false;
      panel.style.viewTransitionName = vtName;
      closeBtn.focus();
    };

    if (document.startViewTransition && !document.documentElement.matches('[data-motion="off"]')) {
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
      panel.hidden = true;
      if (returningItem) returningItem.style.viewTransitionName = vtName;
      returningItem?.focus();
    };

    if (document.startViewTransition && !document.documentElement.matches('[data-motion="off"]')) {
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

  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeStory();
  });
}
