// The Last Light of Gull Rock — everything the eye sees, painted on canvas.
// No image files: every background, character and prop is drawn here with
// gradients and shapes, so the game loads nothing over the network. Each
// scene has one clear focal point: the fire, the tower, the lamp.
import { STAGE_W, STAGE_H, GROUND, SHIP_START_X, SHIP_END_X, STORM_SECONDS, mulberry32 } from './config.js';
import { SCENES } from './scenes.js';

const rainRand = mulberry32(20261206);
const rain = Array.from({ length: 90 }, () => ({
  x: rainRand() * STAGE_W,
  y: rainRand() * STAGE_H,
  speed: 520 + rainRand() * 260,
  len: 14 + rainRand() * 16,
}));

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function sky(ctx, top, bottom, horizonY) {
  const g = ctx.createLinearGradient(0, 0, 0, horizonY);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, STAGE_W, horizonY);
}

function rainStreaks(ctx, time, alpha) {
  ctx.save();
  ctx.strokeStyle = `rgba(200, 220, 255, ${alpha})`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const drop of rain) {
    const y = (drop.y + time * drop.speed) % STAGE_H;
    ctx.moveTo(drop.x, y);
    ctx.lineTo(drop.x - 4, y + drop.len);
  }
  ctx.stroke();
  ctx.restore();
}

function drawRainClouds(ctx, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(40, 48, 70, 0.85)';
  for (let i = 0; i < 5; i++) {
    const x = ((i * 340 + time * 12) % (STAGE_W + 320)) - 160;
    const y = 30 + i * 22;
    ctx.beginPath();
    ctx.ellipse(x, y, 190, 42, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 120, y + 14, 150, 36, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// The ship, a small dark silhouette whose size grows as it nears the rocks.
function drawShip(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#1c2436';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 12);
  ctx.lineTo(-24, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-3, -34, 5, 34);
  ctx.beginPath();
  ctx.moveTo(2, -34);
  ctx.lineTo(2, -8);
  ctx.lineTo(26, -8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(-14, -6, 4, 4);
  ctx.fillRect(6, -6, 4, 4);
  ctx.restore();
}

// Wren, the apprentice: a small hooded figure, read by silhouette — teal
// cloak, warm lantern light in her hand, a quick bob as she walks.
export function drawWren(ctx, x, y, facing, bob, walking) {
  const lift = walking ? Math.abs(Math.sin(bob)) * 4 : Math.sin(bob * 0.4) * 1;
  ctx.save();
  ctx.translate(x, y - lift);
  ctx.scale(facing, 1);
  // Lantern glow first, behind her hand.
  const glow = ctx.createRadialGradient(14, -52, 2, 14, -52, 46);
  glow.addColorStop(0, 'rgba(255, 205, 110, 0.55)');
  glow.addColorStop(1, 'rgba(255, 205, 110, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(14, -52, 46, 0, Math.PI * 2);
  ctx.fill();
  // Cloak.
  ctx.fillStyle = '#2e6b6a';
  ctx.beginPath();
  ctx.moveTo(0, -78);
  ctx.quadraticCurveTo(16, -74, 18, -52);
  ctx.lineTo(22, -6);
  ctx.lineTo(-20, -6);
  ctx.lineTo(-16, -52);
  ctx.quadraticCurveTo(-14, -74, 0, -78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#25605f';
  ctx.beginPath();
  ctx.moveTo(-20, -6);
  ctx.lineTo(22, -6);
  ctx.lineTo(18, 0);
  ctx.lineTo(-16, 0);
  ctx.closePath();
  ctx.fill();
  // Hood and face in shadow.
  ctx.fillStyle = '#2e6b6a';
  ctx.beginPath();
  ctx.arc(0, -72, 15, Math.PI, 0);
  ctx.quadraticCurveTo(15, -58, 8, -56);
  ctx.lineTo(-8, -56);
  ctx.quadraticCurveTo(-15, -58, -15, -72);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(1, -66, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e6b6a';
  ctx.beginPath();
  ctx.arc(1, -70, 9, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  // Boots stepping.
  const step = walking ? Math.sin(bob) * 7 : 0;
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(-12, -8 + Math.max(0, step * 0.4), 9, 8);
  ctx.fillRect(4, -8 + Math.max(0, -step * 0.4), 9, 8);
  // The lantern in her outstretched hand.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(12, -48);
  ctx.lineTo(20, -58);
  ctx.stroke();
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(14, -62, 12, 14);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillRect(16, -59, 8, 8);
  ctx.restore();
}

// Old Maren: tall, plum shawl, grey bun, leaning on her stick by the fire.
export function drawMaren(ctx, x, y, time) {
  const sway = Math.sin(time * 0.9) * 1.5;
  ctx.save();
  ctx.translate(x + sway, y);
  ctx.fillStyle = '#5d3a5e';
  ctx.beginPath();
  ctx.moveTo(0, -118);
  ctx.quadraticCurveTo(26, -112, 28, -70);
  ctx.lineTo(32, 0);
  ctx.lineTo(-30, 0);
  ctx.lineTo(-26, -70);
  ctx.quadraticCurveTo(-24, -112, 0, -118);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7a4a6e';
  ctx.beginPath();
  ctx.moveTo(-26, -96);
  ctx.quadraticCurveTo(0, -84, 28, -96);
  ctx.lineTo(24, -76);
  ctx.quadraticCurveTo(0, -66, -22, -76);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(0, -122, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfcfcf';
  ctx.beginPath();
  ctx.arc(0, -130, 11, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -140, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(30, -60);
  ctx.lineTo(34, 0);
  ctx.stroke();
  ctx.restore();
}

// The fire in the cottage hearth, flickering.
function drawFire(ctx, x, y, time) {
  const flick = Math.sin(time * 7) * 0.5 + Math.sin(time * 13.7) * 0.5;
  const glow = ctx.createRadialGradient(x, y - 30, 4, x, y - 30, 130);
  glow.addColorStop(0, 'rgba(255, 170, 60, 0.5)');
  glow.addColorStop(1, 'rgba(255, 170, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y - 30, 130, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e2574c';
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.quadraticCurveTo(x - 30, y - 44 - flick * 6, x, y - 58 - flick * 8);
  ctx.quadraticCurveTo(x + 30, y - 44 + flick * 6, x + 26, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.moveTo(x - 14, y);
  ctx.quadraticCurveTo(x - 16, y - 26 - flick * 5, x, y - 36 - flick * 6);
  ctx.quadraticCurveTo(x + 16, y - 26 + flick * 5, x + 14, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(x - 34, y - 4, 68, 10);
}

// ---- the three scenes ----

function paintCottage(ctx, state, time) {
  // Warm plaster walls, wooden beams, plank floor.
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#8a6a4a');
  wall.addColorStop(1, '#6b4f36');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, STAGE_W, 560);
  ctx.fillStyle = '#4a2c17';
  for (const bx of [0, 320, 640, 960]) ctx.fillRect(bx, 0, 26, 560);
  ctx.fillRect(0, 120, STAGE_W, 18);
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(0, 560, STAGE_W, 160);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 590; y < STAGE_H; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(STAGE_W, y);
    ctx.stroke();
  }
  // Rug.
  ctx.fillStyle = '#8a3a3a';
  ctx.beginPath();
  ctx.ellipse(640, 620, 260, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 620, 220, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Fireplace, stone and soot.
  ctx.fillStyle = '#6e6e6e';
  ctx.fillRect(70, 300, 200, 260);
  ctx.fillStyle = '#3a3230';
  ctx.fillRect(110, 420, 120, 140);
  ctx.fillStyle = '#5d4a33';
  ctx.fillRect(60, 290, 220, 22);
  drawFire(ctx, 170, 560, time);
  // Mantel with the matches.
  if (!state.flags.matchesTaken) {
    ctx.fillStyle = '#e2574c';
    ctx.fillRect(120, 272, 34, 12);
    ctx.fillStyle = '#f4e3c2';
    ctx.fillRect(120, 272, 34, 4);
  }
  // Window, rain outside.
  ctx.fillStyle = '#2c3550';
  ctx.fillRect(620, 180, 180, 180);
  ctx.strokeStyle = '#4a2c17';
  ctx.lineWidth = 8;
  ctx.strokeRect(620, 180, 180, 180);
  ctx.beginPath();
  ctx.moveTo(710, 180);
  ctx.lineTo(710, 360);
  ctx.moveTo(620, 270);
  ctx.lineTo(800, 270);
  ctx.stroke();
  ctx.fillStyle = 'rgba(160, 190, 230, 0.5)';
  ctx.beginPath();
  ctx.arc(660, 220, 26, 0, Math.PI * 2);
  ctx.fill();
  // Chart table.
  ctx.fillStyle = '#5d4126';
  ctx.fillRect(820, 470, 150, 16);
  ctx.fillRect(835, 486, 12, 74);
  ctx.fillRect(943, 486, 12, 74);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(838, 448, 114, 26);
  ctx.strokeStyle = '#7a94a8';
  ctx.lineWidth = 2;
  ctx.strokeRect(846, 454, 98, 14);
  // Coat on its hook.
  ctx.fillStyle = '#4a3a5e';
  ctx.beginPath();
  ctx.moveTo(1030, 300);
  ctx.quadraticCurveTo(1060, 300, 1062, 340);
  ctx.lineTo(1066, 470);
  ctx.lineTo(994, 470);
  ctx.lineTo(998, 340);
  ctx.quadraticCurveTo(1000, 300, 1030, 300);
  ctx.closePath();
  ctx.fill();
  if (!state.flags.keyTaken && state.flags.metMaren) {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(1052, 420, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Door.
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(1120, 280, 110, 280);
  ctx.fillStyle = '#7a5233';
  ctx.fillRect(1132, 296, 86, 110);
  ctx.fillRect(1132, 424, 86, 110);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(1212, 420, 7, 0, Math.PI * 2);
  ctx.fill();
  // Maren by the fire.
  drawMaren(ctx, 345, GROUND.cottage, time);
  // Warm vignette.
  const vig = ctx.createRadialGradient(640, 360, 200, 640, 360, 800);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20,10,0,0.35)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
}

function paintPath(ctx, state, time) {
  const frac = 1 - state.timeLeft / STORM_SECONDS;
  sky(ctx, '#232c44', '#5d6b8a', 400);
  drawRainClouds(ctx, time);
  // The sea, grey and rolling.
  const sea = ctx.createLinearGradient(0, 400, 0, 560);
  sea.addColorStop(0, '#3d4c66');
  sea.addColorStop(1, '#232c44');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 400, STAGE_W, 160);
  ctx.strokeStyle = 'rgba(220, 230, 255, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 420 + i * 22;
    ctx.beginPath();
    for (let x = 0; x <= STAGE_W; x += 40) {
      ctx.lineTo(x, y + Math.sin(time * 1.4 + x * 0.02 + i) * 4);
    }
    ctx.stroke();
  }
  // The ship, drawing closer as the storm runs down.
  const shipX = SHIP_START_X - frac * (SHIP_START_X - SHIP_END_X);
  drawShip(ctx, shipX, 392, 0.7 + frac * 0.9);
  // The cliff and the path.
  ctx.fillStyle = '#3a3a34';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.lineTo(0, STAGE_H);
  ctx.lineTo(STAGE_W, STAGE_H);
  ctx.lineTo(STAGE_W, 540);
  ctx.quadraticCurveTo(900, 520, 640, 560);
  ctx.quadraticCurveTo(320, 590, 0, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a4a40';
  ctx.beginPath();
  ctx.ellipse(640, 640, 700, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  // Rocks at the water's edge.
  ctx.fillStyle = '#2c2c28';
  for (const [rx, ry, rw, rh] of [[560, 540, 90, 40], [700, 552, 70, 30], [820, 538, 110, 44]]) {
    ctx.beginPath();
    ctx.ellipse(rx, ry, rw, rh, 0, Math.PI, 0);
    ctx.fill();
  }
  // The tool shed.
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(90, 430, 200, 160);
  ctx.fillStyle = '#4a2c17';
  ctx.beginPath();
  ctx.moveTo(70, 430);
  ctx.lineTo(190, 380);
  ctx.lineTo(310, 430);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(150, 470, 80, 120);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(218, 530, 6, 0, Math.PI * 2);
  ctx.fill();
  if (state.flags.shedOpen && !state.flags.oilTaken) {
    ctx.fillStyle = '#5b7a99';
    ctx.fillRect(160, 540, 26, 30);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(186, 546, 12, 4);
  }
  // A storm gull on its rock.
  ctx.fillStyle = '#3a3a34';
  ctx.beginPath();
  ctx.ellipse(445, 545, 50, 22, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(445, 500, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(462, 484, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13c';
  ctx.beginPath();
  ctx.moveTo(470, 484);
  ctx.lineTo(482, 487);
  ctx.lineTo(470, 490);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1c1c';
  ctx.beginPath();
  ctx.arc(465, 481, 2, 0, Math.PI * 2);
  ctx.fill();
  // The lighthouse tower, the scene's focal point.
  const tower = ctx.createLinearGradient(1020, 0, 1140, 0);
  tower.addColorStop(0, '#8a7a68');
  tower.addColorStop(0.5, '#b8a888');
  tower.addColorStop(1, '#6b5d4a');
  ctx.fillStyle = tower;
  ctx.beginPath();
  ctx.moveTo(1030, 590);
  ctx.lineTo(1050, 180);
  ctx.lineTo(1130, 180);
  ctx.lineTo(1150, 590);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a3a3a';
  ctx.fillRect(1042, 300, 96, 26);
  ctx.fillRect(1036, 430, 108, 26);
  // The lamp room at the top, dark until it burns.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(1036, 110, 108, 72);
  ctx.fillStyle = state.flags.lampLit ? '#ffe9a8' : '#3d4c66';
  ctx.fillRect(1046, 120, 88, 52);
  ctx.strokeStyle = '#1c1c1c';
  ctx.lineWidth = 4;
  ctx.strokeRect(1036, 110, 108, 72);
  ctx.fillStyle = '#8a3a3a';
  ctx.beginPath();
  ctx.moveTo(1028, 110);
  ctx.lineTo(1090, 70);
  ctx.lineTo(1152, 110);
  ctx.closePath();
  ctx.fill();
  if (state.flags.lampLit) {
    const beam = ctx.createRadialGradient(1090, 145, 10, 1090, 145, 260);
    beam.addColorStop(0, 'rgba(255, 230, 160, 0.7)');
    beam.addColorStop(1, 'rgba(255, 230, 160, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.arc(1090, 145, 260, 0, Math.PI * 2);
    ctx.fill();
  }
  // The tower door.
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(1052, 460, 76, 130);
  ctx.strokeStyle = '#1c1c1c';
  ctx.lineWidth = 3;
  ctx.strokeRect(1052, 460, 76, 130);
  ctx.fillStyle = state.flags.doorUnlocked ? '#d9a441' : '#8a8a8a';
  ctx.beginPath();
  ctx.arc(1116, 525, 6, 0, Math.PI * 2);
  ctx.fill();
  // The cottage door, back the way you came.
  ctx.fillStyle = '#5d3a22';
  ctx.fillRect(20, 480, 70, 110);
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(78, 535, 5, 0, Math.PI * 2);
  ctx.fill();
  rainStreaks(ctx, time, 0.35);
}

function paintLamp(ctx, state, time) {
  // The lamp room: round walls, tall windows, the great lamp at its heart.
  const wall = ctx.createLinearGradient(0, 0, 0, 580);
  wall.addColorStop(0, '#3d3a55');
  wall.addColorStop(1, '#232038');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, STAGE_W, 580);
  ctx.fillStyle = '#2c2846';
  ctx.beginPath();
  ctx.ellipse(640, 580, 700, 90, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#4a4030';
  ctx.fillRect(0, 580, STAGE_W, 140);
  // Windows onto the storm, with the ship beyond the right one.
  for (const wx of [980, 180]) {
    ctx.fillStyle = '#2c3550';
    ctx.fillRect(wx, 180, 180, 220);
    ctx.strokeStyle = '#6b5d4a';
    ctx.lineWidth = 8;
    ctx.strokeRect(wx, 180, 180, 220);
    ctx.beginPath();
    ctx.moveTo(wx + 90, 180);
    ctx.lineTo(wx + 90, 400);
    ctx.moveTo(wx, 290);
    ctx.lineTo(wx + 180, 290);
    ctx.stroke();
  }
  const frac = 1 - state.timeLeft / STORM_SECONDS;
  drawShip(ctx, 1010 + frac * 60, 340, 0.55 + frac * 0.5);
  // The great lens: rings of glass around the lamp.
  ctx.save();
  ctx.strokeStyle = 'rgba(180, 210, 255, 0.5)';
  ctx.lineWidth = 5;
  for (let r = 60; r <= 180; r += 40) {
    ctx.beginPath();
    ctx.arc(640, 420, r, -Math.PI * 0.75, Math.PI * 0.75);
    ctx.stroke();
  }
  ctx.restore();
  // The lamp itself: brass, glass, and a wick waiting for a flame.
  ctx.fillStyle = '#8a6a2f';
  ctx.fillRect(600, 500, 80, 26);
  ctx.beginPath();
  ctx.moveTo(590, 526);
  ctx.lineTo(690, 526);
  ctx.lineTo(700, 580);
  ctx.lineTo(580, 580);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(200, 225, 255, 0.35)';
  ctx.beginPath();
  ctx.moveTo(600, 500);
  ctx.lineTo(612, 360);
  ctx.lineTo(668, 360);
  ctx.lineTo(680, 500);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(600, 500);
  ctx.lineTo(612, 360);
  ctx.lineTo(668, 360);
  ctx.lineTo(680, 500);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(634, 470, 12, 34);
  if (state.flags.lampFilled && !state.flags.lampLit) {
    ctx.fillStyle = 'rgba(60, 40, 10, 0.8)';
    ctx.fillRect(612, 480, 56, 20);
  }
  if (state.flags.lampLit) {
    const flick = Math.sin(time * 9) * 0.5 + Math.sin(time * 15.3) * 0.5;
    const glow = ctx.createRadialGradient(640, 430, 10, 640, 430, 420);
    glow.addColorStop(0, 'rgba(255, 220, 130, 0.85)');
    glow.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(640, 430, 420, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffdf80';
    ctx.beginPath();
    ctx.moveTo(640, 380);
    ctx.quadraticCurveTo(668, 420, 660, 470);
    ctx.quadraticCurveTo(640, 490, 620, 470);
    ctx.quadraticCurveTo(612, 420 + flick * 4, 640, 380);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff6cc';
    ctx.beginPath();
    ctx.ellipse(640, 440, 12, 26 + flick * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The stair down, winding away.
  ctx.fillStyle = '#3a2c1c';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(60 + i * 8, 560 - i * 14, 170 - i * 16, 12);
  }
  // Cold vignette until the lamp burns.
  if (!state.flags.lampLit) {
    const vig = ctx.createRadialGradient(640, 360, 200, 640, 360, 800);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(5,5,20,0.5)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }
}

// A hotspot's golden shimmer when the cursor rests on it.
function drawHotspotGlow(ctx, h, time) {
  const pulse = 0.55 + Math.sin(time * 4) * 0.2;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 210, 120, ${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -time * 24;
  roundRect(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 14);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255, 210, 120, 0.08)';
  roundRect(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 14);
  ctx.fill();
  ctx.restore();
}

// The label that follows the cursor over a hotspot.
export function drawTooltip(ctx, label, x, y) {
  ctx.save();
  ctx.font = '600 17px Georgia, serif';
  const w = ctx.measureText(label).width + 24;
  const tx = Math.max(8, Math.min(STAGE_W - w - 8, x + 18));
  const ty = Math.max(8, y - 40);
  ctx.fillStyle = 'rgba(20, 16, 10, 0.88)';
  roundRect(ctx, tx, ty, w, 30, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 210, 120, 0.7)';
  ctx.lineWidth = 1;
  roundRect(ctx, tx, ty, w, 30, 8);
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.fillText(label, tx + 12, ty + 21);
  ctx.restore();
}

// The small golden sparkles that mark what can be used. They breathe slowly,
// so a still frame still shows three hotspots that look usable, and a player
// can read the room at a glance without hunting for them.
function drawHotspotHints(ctx, sceneId, time) {
  const scene = SCENES[sceneId];
  for (let i = 0; i < scene.hotspots.length; i++) {
    const h = scene.hotspots[i];
    const phase = (time * 0.9 + i * 1.7) % (Math.PI * 2);
    const alpha = 0.28 + Math.max(0, Math.sin(phase)) * 0.45;
    const cx = h.x + h.w / 2;
    const cy = h.y + 14;
    const r = 5 + Math.max(0, Math.sin(phase)) * 2;
    ctx.save();
    ctx.fillStyle = `rgba(255, 214, 130, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r - 3);
    ctx.quadraticCurveTo(cx, cy, cx + r + 3, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy + r + 3);
    ctx.quadraticCurveTo(cx, cy, cx - r - 3, cy);
    ctx.quadraticCurveTo(cx, cy, cx, cy - r - 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// The whole frame: background, hotspot hints and glow, characters, then the player.
export function drawScene(ctx, state, time, hover) {
  ctx.clearRect(0, 0, STAGE_W, STAGE_H);
  if (state.scene === 'cottage') paintCottage(ctx, state, time);
  else if (state.scene === 'path') paintPath(ctx, state, time);
  else paintLamp(ctx, state, time);
  if (state.screen === 'play') drawHotspotHints(ctx, state.scene, time);
  if (hover && state.screen === 'play') drawHotspotGlow(ctx, hover, time);
  const p = state.player;
  drawWren(ctx, p.x, GROUND[state.scene], p.facing, p.bob, p.walking);
  if (hover) drawTooltip(ctx, hover.label, hover.mouseX, hover.mouseY);
}
