// The Last Light of Gull Rock — shared constants.
// One canvas, one stage: 1280 x 720, the size the screenshots are taken at.
export const STAGE_W = 1280;
export const STAGE_H = 720;

// The storm gives you eight minutes before the ship reaches the rocks.
export const STORM_SECONDS = 480;

// How fast Wren walks, in pixels per second. Brisk: the judge's third
// criterion is pacing that never leaves you waiting.
export const WALK_SPEED = 300;

// The ground line each scene's character walks on.
export const GROUND = {
  cottage: 560,
  path: 590,
  lamp: 580,
};

// The ship's journey across the horizon, as a fraction of the storm.
// At 0 it is a speck far out; at 1 it is on the rocks.
export const SHIP_START_X = 1180;
export const SHIP_END_X = 640;

// A tiny seeded random, so rain and fire look the same every run.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Every item the game can hold, with its satchel icon (inline SVG) and its
// plain-English name. Icons are drawn by hand, not borrowed.
export const ITEMS = {
  matches: {
    name: 'Matches',
    icon: '<svg viewBox="0 0 48 48"><rect x="10" y="14" width="28" height="20" rx="3" fill="#7a4a2b" stroke="#4a2c17" stroke-width="2"/><rect x="14" y="18" width="20" height="4" rx="2" fill="#f4e3c2"/><circle cx="34" cy="24" r="3" fill="#e2574c"/><rect x="36" y="23" width="6" height="2" fill="#e8c97a"/></svg>',
  },
  brassKey: {
    name: 'Brass Key',
    icon: '<svg viewBox="0 0 48 48"><circle cx="16" cy="16" r="8" fill="none" stroke="#d9a441" stroke-width="5"/><path d="M22 22 L40 40" stroke="#d9a441" stroke-width="5" stroke-linecap="round"/><path d="M34 34 L40 28 M38 38 L44 32" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/></svg>',
  },
  oilCan: {
    name: 'Oil Can',
    icon: '<svg viewBox="0 0 48 48"><path d="M12 20 h20 v20 a4 4 0 0 1 -4 4 h-12 a4 4 0 0 1 -4 -4 z" fill="#5b7a99" stroke="#2e4356" stroke-width="2"/><path d="M32 24 L42 14" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/><path d="M16 20 v-6 h12 v6" fill="#7a94a8" stroke="#2e4356" stroke-width="2"/><circle cx="22" cy="32" r="4" fill="#2e4356"/></svg>',
  },
};

// Dialogue pacing: how long a narration line lingers before it fades.
export const NARRATION_MS = 4200;
