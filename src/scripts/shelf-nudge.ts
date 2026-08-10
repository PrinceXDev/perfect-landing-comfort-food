import { createSpring, stepSpring, isSpringSettled, type Spring } from "./spring";

const NEIGHBOR_FALLOFF = 0.4;
const IMPULSE_VELOCITY = 220;

interface NudgeState {
  item: HTMLElement;
  spring: Spring;
}

function initGridNudge(grid: HTMLElement) {
  const items = Array.from(grid.querySelectorAll<HTMLElement>("[data-shelf-item]"));
  if (items.length === 0) return;

  const states: NudgeState[] = items.map((item) => ({ item, spring: createSpring(0) }));
  let rafId: number | null = null;
  let lastTime = 0;

  const tick = (time: number) => {
    const dt = Math.min(0.032, (time - lastTime) / 1000 || 0);
    lastTime = time;

    let anyActive = false;
    for (const state of states) {
      stepSpring(state.spring, dt);
      if (!isSpringSettled(state.spring)) anyActive = true;
      state.item.style.transform = `translateY(${state.spring.value.toFixed(2)}px)`;
    }

    if (anyActive) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      states.forEach((s) => {
        s.spring.value = 0;
        s.spring.velocity = 0;
        s.item.style.transform = "";
      });
    }
  };

  const ensureLoop = () => {
    if (rafId === null) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const motionAllowed = () => {
    if (document.documentElement.dataset.motion === "off") return false;
    if (document.documentElement.dataset.motion === "on") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  const nudge = (index: number) => {
    if (!motionAllowed()) return;
    states.forEach((state, i) => {
      const distance = Math.abs(i - index);
      if (distance === 0) {
        state.spring.velocity += -IMPULSE_VELOCITY;
      } else if (distance === 1) {
        state.spring.velocity += IMPULSE_VELOCITY * NEIGHBOR_FALLOFF * (i > index ? 1 : -1);
      }
    });
    ensureLoop();
  };

  items.forEach((item, i) => {
    item.addEventListener("pointerenter", () => nudge(i));
  });
}

export function initShelfNudge() {
  document.querySelectorAll<HTMLElement>("[data-shelf-grid]").forEach(initGridNudge);
}
