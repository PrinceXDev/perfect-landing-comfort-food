export interface Signals {
  itemsOpenedCount: number;
  totalItemsCount: number;
  jarSolved: boolean;
  doorReopened: boolean;
  usedKeyboardOnly: boolean;
  motionExplicitlyOff: boolean;
  litModeOn: boolean;
  freezerWasLongestDwell: boolean;
}

export function createSignalTracker() {
  const state: Signals = {
    itemsOpenedCount: 0,
    totalItemsCount: 0,
    jarSolved: false,
    doorReopened: false,
    usedKeyboardOnly: false,
    motionExplicitlyOff: false,
    litModeOn: false,
    freezerWasLongestDwell: false,
  };

  let sawPointer = false;
  let sawKeydown = false;
  let doorHasBeenClosed = false;

  const dwellByAct = new Map<string, number>();
  const visibleSince = new Map<string, number>();

  return {
    state,

    setTotalItemsCount(count: number) {
      state.totalItemsCount = count;
    },

    recordItemOpened() {
      state.itemsOpenedCount += 1;
    },

    recordJarSolved() {
      state.jarSolved = true;
    },

    recordDoorClosed() {
      doorHasBeenClosed = true;
    },

    recordDoorOpened() {
      if (doorHasBeenClosed) state.doorReopened = true;
    },

    recordPointerdown() {
      sawPointer = true;
    },

    recordKeydown() {
      sawKeydown = true;
    },

    recordActVisible(actId: string, now: number) {
      if (!visibleSince.has(actId)) visibleSince.set(actId, now);
    },

    recordActHidden(actId: string, now: number) {
      const since = visibleSince.get(actId);
      if (since === undefined) return;
      visibleSince.delete(actId);
      const prior = dwellByAct.get(actId) ?? 0;
      dwellByAct.set(actId, prior + (now - since));
    },

    commit(now: number) {
      state.usedKeyboardOnly = !sawPointer && sawKeydown;

      const html = document.documentElement;
      state.motionExplicitlyOff = html.dataset.motion === "off";
      state.litModeOn = html.dataset.lit === "true";

      for (const [actId, since] of visibleSince) {
        const prior = dwellByAct.get(actId) ?? 0;
        dwellByAct.set(actId, prior + (now - since));
      }

      let longestAct: string | null = null;
      let longestDwell = -1;
      for (const [actId, dwell] of dwellByAct) {
        if (dwell > longestDwell) {
          longestDwell = dwell;
          longestAct = actId;
        }
      }
      state.freezerWasLongestDwell = longestAct === "freezer";

      return state;
    },
  };
}
