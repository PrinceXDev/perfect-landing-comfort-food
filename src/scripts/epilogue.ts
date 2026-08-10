import type { Signals } from "./epilogue-signals";

export function selectEpilogue(s: Signals): string {
  if (s.usedKeyboardOnly && s.jarSolved)
    return "You never touched a mouse, and you still found the jar. That was always meant for someone patient.";

  if (s.usedKeyboardOnly)
    return "You never touched a mouse. Someone built this hoping you wouldn't have to.";

  if (s.jarSolved && s.itemsOpenedCount === s.totalItemsCount)
    return "You opened everything. Even the jar in the back. Most people stop before that.";

  if (s.jarSolved)
    return "You found the jar in the back. Not everyone looks that hard.";

  if (s.doorReopened)
    return "You closed it, then opened it again. That's allowed.";

  if (s.freezerWasLongestDwell && s.itemsOpenedCount > 0)
    return "You stayed longest at the freezer. That's usually where people do.";

  if (s.itemsOpenedCount === 0)
    return "You didn't open anything tonight. Some nights you just want to see the light on.";

  if (s.motionExplicitlyOff)
    return "You asked for less motion. The light still came on for you — it just held still.";

  if (s.litModeOn)
    return "You turned the kitchen light on. That's fair. Not every night has to be this dark.";

  return "You opened a few things, left a few closed. That's about right, for 2 a.m.";
}
