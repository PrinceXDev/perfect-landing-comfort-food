function columnCount(items: HTMLElement[]): number {
  if (items.length < 2) return 1;
  const firstTop = items[0].offsetTop;
  const count = items.findIndex((item) => item.offsetTop !== firstTop);
  return count === -1 ? items.length : count;
}

function initGrid(grid: HTMLElement) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>("[data-shelf-item]"));
  if (items.length === 0) return;

  let activeIndex = 0;
  items.forEach((item, i) => {
    item.tabIndex = i === activeIndex ? 0 : -1;
  });

  const focusIndex = (next: number) => {
    const clamped = Math.max(0, Math.min(items.length - 1, next));
    items[activeIndex].tabIndex = -1;
    activeIndex = clamped;
    items[activeIndex].tabIndex = 0;
    items[activeIndex].focus();
  };

  grid.addEventListener("keydown", (e) => {
    const cols = columnCount(items);
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        focusIndex(activeIndex + 1);
        break;
      case "ArrowLeft":
        e.preventDefault();
        focusIndex(activeIndex - 1);
        break;
      case "ArrowDown":
        e.preventDefault();
        focusIndex(activeIndex + cols);
        break;
      case "ArrowUp":
        e.preventDefault();
        focusIndex(activeIndex - cols);
        break;
      case "Home":
        e.preventDefault();
        focusIndex(0);
        break;
      case "End":
        e.preventDefault();
        focusIndex(items.length - 1);
        break;
    }
  });

  items.forEach((item, i) => {
    item.addEventListener("focus", () => {
      items[activeIndex].tabIndex = -1;
      activeIndex = i;
      item.tabIndex = 0;
    });
  });
}

export function initShelfGridNav() {
  document.querySelectorAll<HTMLElement>("[data-shelf-grid]").forEach(initGrid);
}
