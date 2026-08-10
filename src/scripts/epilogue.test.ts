import { describe, it, expect } from "vitest";
import { selectEpilogue } from "./epilogue";
import type { Signals } from "./epilogue-signals";

const base: Signals = {
  itemsOpenedCount: 2,
  totalItemsCount: 4,
  jarSolved: false,
  doorReopened: false,
  usedKeyboardOnly: false,
  motionExplicitlyOff: false,
  litModeOn: false,
  freezerWasLongestDwell: false,
};

describe("selectEpilogue", () => {
  it("prioritises keyboard+jar over jar alone", () => {
    expect(selectEpilogue({ ...base, usedKeyboardOnly: true, jarSolved: true })).toMatch(
      /never touched a mouse, and you still found the jar/
    );
  });

  it("returns the keyboard-only line when no jar was solved", () => {
    expect(selectEpilogue({ ...base, usedKeyboardOnly: true })).toMatch(
      /never touched a mouse\. Someone built this/
    );
  });

  it("rewards opening everything including the jar", () => {
    expect(
      selectEpilogue({ ...base, jarSolved: true, itemsOpenedCount: 4, totalItemsCount: 4 })
    ).toMatch(/You opened everything/);
  });

  it("acknowledges the jar alone when not everything was opened", () => {
    expect(selectEpilogue({ ...base, jarSolved: true })).toMatch(/found the jar in the back/);
  });

  it("notices the door being reopened", () => {
    expect(selectEpilogue({ ...base, doorReopened: true })).toMatch(/opened it again/);
  });

  it("notices longest dwell at the freezer", () => {
    expect(selectEpilogue({ ...base, freezerWasLongestDwell: true })).toMatch(
      /stayed longest at the freezer/
    );
  });

  it("rewards opening nothing without shaming it", () => {
    expect(selectEpilogue({ ...base, itemsOpenedCount: 0 })).toMatch(
      /didn't open anything tonight/
    );
  });

  it("acknowledges motion explicitly turned off", () => {
    expect(selectEpilogue({ ...base, motionExplicitlyOff: true })).toMatch(
      /asked for less motion/
    );
  });

  it("acknowledges lit mode", () => {
    expect(selectEpilogue({ ...base, litModeOn: true })).toMatch(/turned the kitchen light on/);
  });

  it("falls back cleanly with no signals fired", () => {
    expect(selectEpilogue(base)).toMatch(/about right, for 2 a\.m\./);
  });
});
