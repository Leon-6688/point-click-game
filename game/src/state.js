// The Last Light of Gull Rock — the game's state: one object, plain data.
// Every flag the story can remember lives here, so the NPC can remember what
// you did and the save of a scene is just this object.
import { STORM_SECONDS } from './config.js';

export function freshState() {
  return {
    screen: 'title', // title | play | win | lose
    scene: 'cottage', // cottage | path | lamp
    // Wren, the apprentice you play.
    player: { x: 640, y: 560, targetX: null, facing: 1, walking: false, bob: 0 },
    inventory: [], // item ids, in the order they were picked up
    selected: null, // the item id picked in the satchel, or null
    flags: {
      metMaren: false, // you have spoken to Old Maren
      matchesTaken: false,
      keyTaken: false,
      oilTaken: false,
      shedOpen: false,
      doorUnlocked: false,
      lampFilled: false,
      lampLit: false,
      gullFed: false,
      lookedShip: false,
    },
    // The dialogue currently open: { speaker, lines, index } or null.
    dialogue: null,
    // A one-line narration shown under the scene.
    narration: '',
    narrationUntil: 0,
    // The storm clock: seconds left before the ship reaches the rocks.
    timeLeft: STORM_SECONDS,
    // A queued action: { kind, hotspot } that fires once Wren arrives.
    pending: null,
    clicks: 0,
    startedAt: 0,
    wonAt: 0,
  };
}

// True when the storm clock should run: playing, no dialogue open.
export function clockRuns(state) {
  return state.screen === 'play' && state.dialogue === null;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
  return state.inventory;
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selected === id) state.selected = null;
}
