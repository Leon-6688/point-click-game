// The Last Light of Gull Rock — mouse and keyboard.
// The whole game is one canvas and one pointer: move to look, click to walk
// and to use. Hovering a hotspot lights it up and names it, so the cursor
// always says what answers back.
import { STAGE_W, STAGE_H } from './config.js';
import { hotspotAt } from './scenes.js';

// Stage coordinates of a pointer event on the canvas.
function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * STAGE_W,
    y: ((event.clientY - rect.top) / rect.height) * STAGE_H,
  };
}

// Wire the canvas up. `handlers` gets:
//   onHover(hotspot | null, x, y) — every pointer move
//   onClick(x, y, hotspot | null) — every click on the stage
export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointermove', (event) => {
    const p = stagePoint(canvas, event);
    handlers.onHover(hotspotAt(handlers.scene(), p.x, p.y), p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => handlers.onHover(null, 0, 0));
  canvas.addEventListener('click', (event) => {
    const p = stagePoint(canvas, event);
    handlers.onClick(p.x, p.y, hotspotAt(handlers.scene(), p.x, p.y));
  });
}

// Keyboard: Space or Enter advances dialogue, Escape puts an item away,
// 1-9 pick an item out of the satchel, M mutes the wind.
export function attachKeys(handlers) {
  window.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      if (handlers.dialogueOpen()) {
        event.preventDefault();
        handlers.advanceDialogue();
      }
    } else if (event.key === 'Escape') {
      handlers.deselect();
    } else if (event.key >= '1' && event.key <= '9') {
      handlers.pickSlot(Number(event.key) - 1);
    } else if (event.key === 'm' || event.key === 'M') {
      handlers.toggleMute();
    }
  });
}
