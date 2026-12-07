// The Last Light of Gull Rock — the three scenes and their hotspots.
// Pure data: where things are, what they are called, what Wren says when she
// looks at them. What a click *does* lives in actions.js.

// A hotspot is a rectangle on the stage. `stand` is the x Wren walks to
// before she uses it; `look` is what she says when she examines it with
// empty hands; `use` maps an item id to the line she says when it does not
// fit, so every wrong try still answers.
export const SCENES = {
  cottage: {
    title: 'The Keeper\u2019s Cottage',
    ground: 560,
    walkMin: 90,
    walkMax: 1190,
    hotspots: [
      {
        id: 'fireplace', label: 'Fireplace', x: 70, y: 380, w: 200, h: 180, stand: 220,
        look: 'The fire is low. Maren lets it burn down on storm nights, to save the wood.',
      },
      {
        id: 'mantel', label: 'Mantelpiece', x: 80, y: 270, w: 180, h: 60, stand: 170,
        look: 'Matches on the mantel, dry and full. Maren keeps them there for nights like this.',
      },
      {
        id: 'maren', label: 'Old Maren', x: 300, y: 360, w: 90, h: 200, stand: 420,
        look: 'Old Maren, keeper of Gull Rock for forty years, watching the fire like it owes her an answer.',
      },
      {
        id: 'window', label: 'Window', x: 620, y: 180, w: 180, h: 180, stand: 710,
        look: 'Rain on the glass, and the sea gone grey. The storm is coming in fast.',
      },
      {
        id: 'table', label: 'Chart table', x: 820, y: 420, w: 150, h: 140, stand: 895,
        look: 'A chart of the coast, weighted down with a brass compass. The rocks are inked in red.',
      },
      {
        id: 'coat', label: 'Maren\u2019s coat', x: 990, y: 300, w: 80, h: 180, stand: 1030,
        look: 'Maren\u2019s coat, heavy with rain. Something small and hard knocks in the pocket.',
      },
      {
        id: 'door', label: 'Door to the cliff path', x: 1120, y: 280, w: 110, h: 280, stand: 1130,
        look: 'The door to the cliff path. The wind is already rattling it.',
      },
    ],
  },
  path: {
    title: 'The Cliff Path',
    ground: 590,
    walkMin: 60,
    walkMax: 1200,
    hotspots: [
      {
        id: 'backDoor', label: 'Back to the cottage', x: 20, y: 470, w: 80, h: 120, stand: 80,
        look: 'The cottage door, warm light in the window. Maren will be watching the fire.',
      },
      {
        id: 'shed', label: 'Tool shed', x: 90, y: 420, w: 200, h: 170, stand: 190,
        look: 'The tool shed, paint peeling, door swollen with rain.',
      },
      {
        id: 'gull', label: 'A storm gull', x: 400, y: 450, w: 90, h: 90, stand: 445,
        look: 'A gull, sheltering from the storm. It watches me like it knows the way.',
      },
      {
        id: 'sea', label: 'The sea', x: 560, y: 430, w: 300, h: 130, stand: 710,
        look: 'The rocks below, black and wet. No ship wants to meet them tonight.',
      },
      {
        id: 'lighthouseDoor', label: 'Lighthouse door', x: 1020, y: 400, w: 120, h: 190, stand: 1060,
        look: 'The tower door, iron-bound and locked. The lamp room is a hundred steps up from here.',
      },
    ],
  },
  lamp: {
    title: 'The Lamp Room',
    ground: 580,
    walkMin: 120,
    walkMax: 1160,
    hotspots: [
      {
        id: 'stairs', label: 'Stairs down', x: 60, y: 470, w: 180, h: 110, stand: 150,
        look: 'The stair winds down into the dark. The cliff path is at the bottom.',
      },
      {
        id: 'lens', label: 'The great lens', x: 380, y: 240, w: 140, h: 260, stand: 430,
        look: 'The great lens, prisms of glass waiting for a flame to throw.',
      },
      {
        id: 'lamp', label: 'The great lamp', x: 540, y: 260, w: 200, h: 320, stand: 640,
        look: 'The great lamp. The glass is cold and the wick is dry as bone.',
      },
      {
        id: 'window', label: 'Window — the sea', x: 980, y: 180, w: 180, h: 220, stand: 1070,
        look: 'A ship, close now, beating toward the rocks with the storm behind it.',
      },
    ],
  },
};

// The hotspot under a stage point, or null. Later hotspots win ties, so a
// small one drawn over a big one is the one you click.
export function hotspotAt(sceneId, x, y) {
  const scene = SCENES[sceneId];
  for (let i = scene.hotspots.length - 1; i >= 0; i--) {
    const h = scene.hotspots[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
