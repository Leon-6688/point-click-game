// The Last Light of Gull Rock — the game's heart: the loop, the screens,
// the satchel, the storm clock and the dialogue box. The scenes are painted
// by render.js, the story moves in actions.js, and this file holds them
// together and talks to the page.
import { STAGE_W, STAGE_H, STORM_SECONDS, ITEMS, NARRATION_MS, GROUND } from './config.js';
import { freshState, clockRuns, hasItem } from './state.js';
import { SCENES } from './scenes.js';
import { performAction } from './actions.js';
import { startWalk, stepWalk } from './walk.js';
import { drawScene } from './render.js';
import { attachInput, attachKeys } from './input.js';
import { audio } from './audio.js';
import { applyShot } from './shots.js';

const $ = (id) => document.getElementById(id);
const canvas = $('game');
const ctx = canvas.getContext('2d');

const state = freshState();
let hover = null;
let lastTime = 0;
let narrationTimer = 0;

// A handle for play-testing: the state, and a way to jump the storm clock.
window.__game = {
  state,
  version: 'gull-rock-1',
  setTimeLeft(seconds) { state.timeLeft = seconds; },
  start() { startGame(); },
};

function show(id, visible) {
  $(id).classList.toggle('hidden', !visible);
}

function say(line, ms = NARRATION_MS) {
  state.narration = line;
  $('narration').textContent = line;
  $('narration').classList.remove('hidden');
  narrationTimer = ms;
}

function hideNarration() {
  state.narration = '';
  $('narration').classList.add('hidden');
}

// ---- the satchel (inventory strip) ----

function renderSatchel() {
  const strip = $('satchel');
  strip.innerHTML = '';
  state.inventory.forEach((id, index) => {
    const item = ITEMS[id];
    const slot = document.createElement('button');
    slot.className = 'slot' + (state.selected === id ? ' selected' : '');
    slot.innerHTML = `${item.icon}<span>${item.name}</span><em>${index + 1}</em>`;
    slot.title = item.name;
    slot.addEventListener('click', (event) => {
      event.stopPropagation();
      audio.unlock();
      state.selected = state.selected === id ? null : id;
      audio.play('click');
      renderSatchel();
      updateHolding();
    });
    strip.appendChild(slot);
  });
  for (let i = state.inventory.length; i < 4; i++) {
    const empty = document.createElement('div');
    empty.className = 'slot empty';
    strip.appendChild(empty);
  }
}

function updateHolding() {
  const el = $('holding');
  if (state.selected) {
    el.textContent = `Holding: ${ITEMS[state.selected].name} — click something to use it on.`;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

// ---- dialogue ----

function openDialogue(dialogue) {
  state.dialogue = dialogue;
  hideNarration();
  showDialogueLine();
  $('dialogue').classList.remove('hidden');
}

function showDialogueLine() {
  const d = state.dialogue;
  if (!d) return;
  $('speaker').textContent = d.speaker;
  $('dialogue-line').textContent = d.lines[d.index];
  $('dialogue-hint').textContent = d.index < d.lines.length - 1 ? 'Click to continue…' : 'Click to close';
}

function advanceDialogue() {
  const d = state.dialogue;
  if (!d) return;
  audio.play('click');
  d.index += 1;
  if (d.index >= d.lines.length) {
    state.dialogue = null;
    $('dialogue').classList.add('hidden');
  } else {
    showDialogueLine();
  }
}

// ---- scenes and screens ----

function enterScene(sceneId, entryX) {
  state.scene = sceneId;
  state.player.x = entryX;
  state.player.y = GROUND[sceneId];
  state.player.targetX = null;
  state.player.walking = false;
  state.pending = null;
  hover = null;
  $('scene-title').textContent = SCENES[sceneId].title;
}

function applyOutcome(out) {
  if (out.sound) audio.play(out.sound);
  if (out.scene) enterScene(out.scene, out.entryX);
  if (out.dialogue) openDialogue(out.dialogue);
  if (out.narration) say(out.narration);
  renderSatchel();
  updateHolding();
  if (out.win) showWin();
}

function showWin() {
  state.screen = 'win';
  hideNarration();
  const used = Math.round(STORM_SECONDS - state.wonAt);
  const minutes = Math.floor(used / 60);
  const seconds = String(used % 60).padStart(2, '0');
  $('win-time').textContent = `The lamp burns with ${minutes}:${seconds} of the storm to spare, after ${state.clicks} clicks.`;
  // Park the storm bar where the win happened, so it agrees with the panel.
  const frac = 1 - state.wonAt / STORM_SECONDS;
  $('storm-fill').style.width = `${(frac * 100).toFixed(1)}%`;
  const left = Math.ceil(state.wonAt);
  $('storm-time').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  show('win-screen', true);
}

function showLose() {
  state.screen = 'lose';
  hideNarration();
  audio.play('lose');
  show('lose-screen', true);
}

function startGame() {
  audio.unlock();
  state.screen = 'play';
  state.startedAt = Date.now();
  show('title-screen', false);
  show('win-screen', false);
  show('lose-screen', false);
  say('The lamp is dark, and a ship is coming in with the storm. Find Maren.');
}

function restart() {
  const fresh = freshState();
  Object.assign(state, fresh);
  state.screen = 'play';
  state.startedAt = Date.now();
  show('win-screen', false);
  show('lose-screen', false);
  $('scene-title').textContent = SCENES.cottage.title;
  renderSatchel();
  updateHolding();
  say('The lamp is dark, and a ship is coming in with the storm. Find Maren.');
}

// ---- clicks on the stage ----

function onStageClick(x, y, hotspot) {
  if (state.screen !== 'play') return;
  audio.unlock();
  state.clicks += 1;
  if (state.dialogue) {
    advanceDialogue();
    return;
  }
  const scene = SCENES[state.scene];
  if (hotspot) {
    audio.play('click');
    const arrived = !startWalk(state, scene, hotspot.stand);
    state.pending = { hotspot, itemId: state.selected };
    if (arrived) firePending();
  } else {
    audio.play('click');
    state.pending = null;
    startWalk(state, scene, x);
  }
}

function firePending() {
  const pending = state.pending;
  state.pending = null;
  if (!pending) return;
  const out = performAction(state, pending.hotspot, pending.itemId);
  applyOutcome(out);
}

function onHover(h, x, y) {
  hover = h ? { ...h, mouseX: x, mouseY: y } : null;
  canvas.style.cursor = h ? 'pointer' : 'default';
}

// ---- the storm clock ----

function updateStorm(dt) {
  if (state.screen !== 'play') return;
  // The clock runs only while Wren is free to act; the bar always shows
  // where the storm stands, even while a dialogue holds it still.
  if (clockRuns(state)) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      showLose();
      return;
    }
  }
  const frac = 1 - state.timeLeft / STORM_SECONDS;
  $('storm-fill').style.width = `${(frac * 100).toFixed(1)}%`;
  const left = Math.ceil(state.timeLeft);
  $('storm-time').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  $('storm').classList.toggle('urgent', state.timeLeft < 60);
}

// ---- the loop ----

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
  lastTime = now;
  const time = now / 1000;
  if (state.screen === 'play') {
    updateStorm(dt);
    if (stepWalk(state, dt)) firePending();
    if (narrationTimer > 0) {
      narrationTimer -= dt * 1000;
      if (narrationTimer <= 0) hideNarration();
    }
  }
  drawScene(ctx, state, time, hover);
  requestAnimationFrame(frame);
}

// ---- wiring ----

attachInput(canvas, {
  scene: () => state.scene,
  onHover,
  onClick: onStageClick,
});
attachKeys({
  dialogueOpen: () => state.dialogue !== null,
  advanceDialogue,
  deselect: () => {
    state.selected = null;
    renderSatchel();
    updateHolding();
  },
  pickSlot: (index) => {
    const id = state.inventory[index];
    if (!id) return;
    state.selected = state.selected === id ? null : id;
    renderSatchel();
    updateHolding();
  },
  toggleMute: () => {
    audio.setMuted(!audio.isMuted());
    $('mute').textContent = audio.isMuted() ? '🔇 Sound off' : '🔊 Sound on';
  },
});

$('start-button').addEventListener('click', startGame);
$('again-button').addEventListener('click', restart);
$('retry-button').addEventListener('click', restart);
$('mute').addEventListener('click', () => {
  audio.unlock();
  audio.setMuted(!audio.isMuted());
  $('mute').textContent = audio.isMuted() ? '🔇 Sound off' : '🔊 Sound on';
});
$('dialogue').addEventListener('click', advanceDialogue);

renderSatchel();
requestAnimationFrame(frame);

// A screenshot scene (?shot=start|play|lamp|end) plays the real rules
// forward to a real moment of the game, so the frame is the game itself.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(shot, state, { startGame, enterScene, openDialogue, say, renderSatchel, updateHolding, showWin });
