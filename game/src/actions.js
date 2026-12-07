// The Last Light of Gull Rock — what a click does.
// One function, performAction: given the state, the hotspot Wren has walked
// to and the item she holds out (or null), it moves the story forward and
// says what happened. It returns what the screen should show and play:
// { narration, dialogue, scene, sound, win } — main.js applies it.

// Where Wren appears when she walks through a door.
const ENTRIES = {
  cottage: { fromPath: 1130 },
  path: { fromCottage: 90, fromLamp: 1060 },
  lamp: { fromPath: 150 },
};

import { LINES, marenLines } from './dialogue.js';
import { addItem, hasItem, removeItem } from './state.js';

export function performAction(state, hotspot, itemId) {
  const f = state.flags;
  const out = {};
  const say = (line) => { out.narration = line; };
  const useItem = (id) => removeItem(state, id);

  switch (state.scene) {
    case 'cottage': {
      switch (hotspot.id) {
        case 'mantel': {
          if (itemId) { say(LINES.wrongItem); break; }
          if (!f.matchesTaken) {
            f.matchesTaken = true;
            addItem(state, 'matches');
            say(LINES.matchesTaken);
            out.sound = 'pickup';
          } else say(LINES.mantelEmpty);
          break;
        }
        case 'coat': {
          if (itemId) { say(LINES.wrongItem); break; }
          if (!f.metMaren) { say(LINES.coatLocked); break; }
          if (!f.keyTaken) {
            f.keyTaken = true;
            addItem(state, 'brassKey');
            say(LINES.keyTaken);
            out.sound = 'pickup';
          } else say(LINES.coatEmpty);
          break;
        }
        case 'maren': {
          if (itemId) { say(LINES.wrongItem); break; }
          f.metMaren = true;
          out.dialogue = { speaker: 'Old Maren', lines: marenLines(state), index: 0 };
          out.sound = 'talk';
          break;
        }
        case 'door': {
          if (itemId) { say(LINES.wrongItem); break; }
          out.scene = 'path';
          out.entryX = ENTRIES.path.fromCottage;
          out.sound = 'door';
          break;
        }
        default: say(itemId ? LINES.wrongItem : hotspot.look);
      }
      break;
    }
    case 'path': {
      switch (hotspot.id) {
        case 'shed': {
          if (itemId === 'brassKey') { say('The shed is not locked, just stuck. The key is no use here.'); break; }
          if (itemId) { say(LINES.wrongItem); break; }
          if (!f.shedOpen) {
            f.shedOpen = true;
            say(LINES.shedOpen);
            out.sound = 'creak';
          } else if (!f.oilTaken) {
            f.oilTaken = true;
            addItem(state, 'oilCan');
            say(LINES.oilTaken);
            out.sound = 'pickup';
          } else say('The shed is empty now, just spiders and the smell of oil.');
          break;
        }
        case 'lighthouseDoor': {
          if (!f.doorUnlocked) {
            if (itemId === 'brassKey') {
              f.doorUnlocked = true;
              useItem('brassKey');
              say(LINES.doorUnlocked);
              out.sound = 'unlock';
            } else if (hasItem(state, 'brassKey')) say(LINES.lockedDoorHaveKey);
            else say(LINES.lockedDoorNoKey);
            break;
          }
          if (itemId) { say(LINES.wrongItem); break; }
          out.scene = 'lamp';
          out.entryX = ENTRIES.lamp.fromPath;
          out.sound = 'door';
          break;
        }
        case 'backDoor': {
          if (itemId) { say(LINES.wrongItem); break; }
          out.scene = 'cottage';
          out.entryX = ENTRIES.cottage.fromPath;
          out.sound = 'door';
          break;
        }
        case 'gull': {
          if (itemId) { say('The gull eyes it, unimpressed. It has seen storms before.'); break; }
          say(LINES.gull);
          break;
        }
        default: say(itemId ? LINES.wrongItem : hotspot.look);
      }
      break;
    }
    case 'lamp': {
      switch (hotspot.id) {
        case 'lamp': {
          if (f.lampLit) { say(LINES.alreadyLit); break; }
          if (itemId === 'oilCan' && !f.lampFilled) {
            f.lampFilled = true;
            useItem('oilCan');
            say(LINES.lampFilled);
            out.sound = 'pour';
            break;
          }
          if (itemId === 'oilCan' && f.lampFilled) { say('The lamp is full already. It wants a match now.'); break; }
          if (itemId === 'matches' && f.lampFilled) {
            f.lampLit = true;
            state.wonAt = state.timeLeft;
            say(LINES.lampLit);
            out.sound = 'win';
            out.win = true;
            break;
          }
          if (itemId === 'matches') { say(LINES.lampDryMatch); break; }
          if (itemId) { say(LINES.wrongItem); break; }
          if (f.lampFilled) say(LINES.needMatch);
          else say(LINES.lampDry);
          break;
        }
        case 'window': {
          if (itemId) { say(LINES.wrongItem); break; }
          f.lookedShip = true;
          say(LINES.ship);
          break;
        }
        case 'stairs': {
          if (itemId) { say(LINES.wrongItem); break; }
          out.scene = 'path';
          out.entryX = ENTRIES.path.fromLamp;
          out.sound = 'door';
          break;
        }
        default: say(itemId ? LINES.wrongItem : hotspot.look);
      }
      break;
    }
    default: say(itemId ? LINES.wrongItem : hotspot.look);
  }
  return out;
}
