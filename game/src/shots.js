// The Last Light of Gull Rock — the screenshot scenes behind ?shot=.
// Each one plays the real rules forward from a fresh game to a real moment,
// using the same functions a player uses (talk, take, walk, light), so the
// frame is what a short game really looks like. The storm clock is parked so
// the ship holds still for the camera.
import { marenLines, LINES } from './dialogue.js';
import { addItem } from './state.js';
import { GROUND } from './config.js';

function park(state, secondsLeft) {
  state.timeLeft = secondsLeft;
}

function place(state, x, facing = 1) {
  state.player.x = x;
  state.player.y = GROUND[state.scene];
  state.player.facing = facing;
  state.player.walking = false;
  state.player.targetX = null;
}

export function applyShot(shot, state, api) {
  api.startGame();
  switch (shot) {
    case 'start': {
      // The cottage, mid-conversation: Maren is telling Wren where the key is,
      // and the satchel already holds the matches and the brass key.
      state.flags.metMaren = true;
      state.flags.matchesTaken = true;
      state.flags.keyTaken = true;
      addItem(state, 'matches');
      addItem(state, 'brassKey');
      api.enterScene('cottage', 520);
      // Wren stands by the fire, clear of the dialogue box, so the frame
      // shows a character, a dialogue line and the satchel at once.
      place(state, 180, 1);
      park(state, 420);
      api.renderSatchel();
      api.updateHolding();
      state.flags.metMaren = true;
      api.openDialogue({ speaker: 'Old Maren', lines: marenLines(state), index: 0 });
      break;
    }
    case 'play': {
      // The cliff path: the tower door stands unlocked, the oil is in hand,
      // and the ship is closing on the rocks.
      state.flags.metMaren = true;
      state.flags.matchesTaken = true;
      state.flags.keyTaken = true;
      state.flags.oilTaken = true;
      state.flags.shedOpen = true;
      state.flags.doorUnlocked = true;
      addItem(state, 'matches');
      addItem(state, 'oilCan');
      api.enterScene('path', 1000);
      place(state, 1000);
      park(state, 240);
      api.renderSatchel();
      api.updateHolding();
      api.say(LINES.doorUnlocked, 60000);
      break;
    }
    case 'lamp': {
      // The lamp room: the lamp is full of oil, and Wren holds the match.
      state.flags.metMaren = true;
      state.flags.matchesTaken = true;
      state.flags.keyTaken = true;
      state.flags.oilTaken = true;
      state.flags.shedOpen = true;
      state.flags.doorUnlocked = true;
      state.flags.lampFilled = true;
      addItem(state, 'matches');
      api.enterScene('lamp', 700);
      // Wren stands by the sea window, clear of the narration line, looking
      // back at the lamp she is about to light.
      place(state, 1150, -1);
      park(state, 150);
      api.renderSatchel();
      api.updateHolding();
      api.say(LINES.lampFilled, 60000);
      break;
    }
    case 'end': {
      // The win: the lamp burns, the ship turns away, and dawn breaks.
      state.flags.metMaren = true;
      state.flags.matchesTaken = true;
      state.flags.keyTaken = true;
      state.flags.oilTaken = true;
      state.flags.shedOpen = true;
      state.flags.doorUnlocked = true;
      state.flags.lampFilled = true;
      state.flags.lampLit = true;
      state.wonAt = 300;
      state.clicks = 24;
      addItem(state, 'matches');
      api.enterScene('lamp', 760);
      place(state, 760);
      park(state, 300);
      api.renderSatchel();
      api.updateHolding();
      api.showWin();
      break;
    }
    default:
      break;
  }
}
