// The Last Light of Gull Rock — every word in the game.
// Old Maren remembers what you did: her lines change with the flags, so the
// same click never gives you the same conversation twice.

// Maren's greeting, chosen by what has already happened.
export function marenLines(state) {
  const f = state.flags;
  if (f.lampLit) {
    return [
      'MAREN: There she burns, girl. There she burns.',
      'MAREN: I knew the rock would keep you. Now go and watch the dawn with me.',
    ];
  }
  if (f.lampFilled) {
    return [
      'MAREN: The lamp is full? Then strike a match and be quick about it.',
      'MAREN: That ship will not wait for your nerves to settle.',
    ];
  }
  if (f.doorUnlocked) {
    return [
      'MAREN: You are in the tower, then. Oil first, match second.',
      'MAREN: The wick drinks slow. Give it a moment before you strike.',
    ];
  }
  if (f.oilTaken) {
    return [
      'MAREN: Oil! Good. The tower door takes the brass key, same as always.',
      'MAREN: Mind the last step on the stair. It has been loose since your grandfather kept the light.',
    ];
  }
  if (f.keyTaken) {
    return [
      'MAREN: The key fits the tower door, not the shed. The shed only sticks.',
      'MAREN: There is oil in the shed on the cliff path. Bring it up and fill the lamp.',
    ];
  }
  if (f.matchesTaken) {
    return [
      'MAREN: Matches in your pocket, good. But a match is no good to a dry lamp.',
      'MAREN: The brass key is in my coat, by the door. Take it, and take the oil from the shed.',
    ];
  }
  if (f.metMaren) {
    return [
      'MAREN: The lamp is dark and a ship is coming in with the storm. We have one night to fix it.',
      'MAREN: Matches on the mantel. My brass key in the coat. Oil in the shed on the path.',
      'MAREN: Go on, girl. The rock has waited a hundred years; it will not wait for you.',
    ];
  }
  return [
    'MAREN: Wren. There you are. The lamp went dark an hour ago and a ship is beating in with the storm.',
    'MAREN: I am too old for the stair now, so the light is yours tonight.',
    'MAREN: Matches on the mantel. My brass key is in the coat by the door. Oil in the shed on the cliff path.',
    'MAREN: Fill the lamp, light it, and bring that ship home.',
  ];
}

// What Wren says to herself when she looks at something, or tries something
// that does not work. Each hotspot names its own lines in scenes.js; these are
// the shared ones.
export const LINES = {
  lockedDoorNoKey:
    'Locked. The tower door takes a brass key, and I do not have it.',
  lockedDoorHaveKey:
    'Locked. The brass key should fit this. I should pick it out of my satchel first.',
  doorUnlocked: 'The key turns with a clunk. The tower door stands open.',
  shedStuck: 'The shed door is stuck fast. It is not locked, just swollen with rain.',
  shedOpen: 'One good shove and the shed gives. There is an oil can inside.',
  lampDry: 'The great lamp. The glass is cold and the wick is dry as bone.',
  lampDryMatch:
    'No good. A match is nothing to a dry wick. This lamp needs oil first.',
  lampFilled: 'The wick drinks the oil. Now it only wants a match.',
  lampLit: 'The match catches. Light climbs the glass and spills out over the sea.',
  matchesTaken: 'Matches, dry and full. Maren keeps them on the mantel for nights like this.',
  keyTaken: 'The brass key, warm from the coat. The tower door is mine now.',
  oilTaken: 'The oil can, heavy and sloshing. Enough for one good burn.',
  gull: 'A gull, sheltering from the storm. It watches me like it knows the way.',
  ship: 'A ship, close now, beating toward the rocks with the storm behind it.',
  windowStorm: 'Rain on the glass, and the sea gone grey. The storm is coming in fast.',
  fire: 'The fire is low. Maren lets it burn down on storm nights, to save the wood.',
  wrongItem: 'That does not belong here.',
  needOilFirst: 'The lamp is empty. Oil first, then a match.',
  needMatch: 'The lamp is full of oil, but a full lamp is still a dark lamp. It wants a match.',
  alreadyLit: 'The lamp is burning bright. The ship will see it for miles.',
  coatLocked:
    'Maren\u2019s coat. I should ask her before I go through her pockets.',
  coatEmpty: 'The coat pocket is empty now. Just lint and the smell of pipe smoke.',
  stairs: 'The stair winds up into the dark. The lamp room is at the top.',
  lens: 'The great lens, prisms of glass waiting for a flame to throw.',
  mantelEmpty: 'The mantel is bare now. Maren keeps nothing else up there.',
  rocks: 'The rocks below, black and wet. No ship wants to meet them tonight.',
};
