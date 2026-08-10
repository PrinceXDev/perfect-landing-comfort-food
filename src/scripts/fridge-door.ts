import { shouldAnimate, canViewTransition } from "./motion";

const MAX_ANGLE = 100;
const DRAG_RATIO = 0.6;
const DRAG_THRESHOLD_PX = 3;

export function initFridgeDoor() {
  const tab = document.querySelector<HTMLButtonElement>("[data-pull-tab]");
  const panel = document.querySelector<HTMLElement>("[data-door-panel]");
  const kitchen = document.querySelector<HTMLElement>("[data-kitchen]");
  const live = document.querySelector<HTMLElement>("[data-door-status]");
  if (!tab || !panel || !kitchen) return;

  let angle = 0;
  let open = false;
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startAngle = 0;

  const setAngle = (next: number) => {
    angle = Math.max(0, Math.min(MAX_ANGLE, next));
    const intensity = angle / MAX_ANGLE;
    kitchen.style.setProperty("--door-angle", `${angle}deg`);
    kitchen.style.setProperty("--light-intensity", intensity.toFixed(3));
  };

  const announce = (isOpen: boolean) => {
    if (!live) return;
    live.textContent = isOpen
      ? "Fridge door open. Light spills into the kitchen."
      : "Fridge door closed.";
  };

  const setOpenState = (isOpen: boolean, animate = true) => {
    open = isOpen;
    tab.setAttribute("aria-pressed", String(isOpen));
    if (!animate) {
      panel.style.transition = "none";
      requestAnimationFrame(() => {
        panel.style.transition = "";
      });
    }
    setAngle(isOpen ? MAX_ANGLE : 0);
    announce(isOpen);
  };

  tab.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenState(!open);
    }
  });

  tab.addEventListener("click", () => {
    if (moved) {
      moved = false;
      return;
    }
    setOpenState(!open);
  });

  tab.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startAngle = angle;
    tab.setPointerCapture(e.pointerId);
  });

  tab.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    if (Math.abs(e.clientX - startX) > DRAG_THRESHOLD_PX) moved = true;
    const delta = (e.clientX - startX) * DRAG_RATIO;
    setAngle(startAngle + delta);
  });

  const finishDrag = () => {
    if (!dragging) return;
    dragging = false;
    if (moved) setOpenState(angle > MAX_ANGLE / 2);
  };

  tab.addEventListener("pointerup", finishDrag);
  tab.addEventListener("pointercancel", finishDrag);

  if (!shouldAnimate()) {
    setOpenState(true, false);
  }

  const reheatBtn = document.querySelector<HTMLButtonElement>("[data-reheat]");
  reheatBtn?.addEventListener("click", () => {
    const html = document.documentElement;
    const apply = () => {
      const priorScrollBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      setOpenState(false);
      window.scrollTo(0, 0);
      html.style.scrollBehavior = priorScrollBehavior;
    };
    if (canViewTransition()) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  });
}
