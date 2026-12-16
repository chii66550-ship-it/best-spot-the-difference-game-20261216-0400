// The five postcard scenes. Each draw(c, v) paints one panel (604x492);
// v is the set of difference ids switched on for the right-hand panel.
// The left panel is always drawn with an empty set, so the pair matches
// everywhere except at the listed differences.
import {
  rng, rr, circle, ellipse, poly, line, vgrad, text, cloud, sun, tree, pine,
  shade, person, lamp, sign, awning, bunting, flowers, grassTufts, cobbles,
  bird, cat, clockFace, balloon, crate,
} from './draw.js';

export const PANEL_W = 604;
export const PANEL_H = 492;

/* ---------------- 1. Harbor Market at Dawn (easy, 7) ---------------- */
function harbor(c, v) {
  vgrad(c, 0, 0, PANEL_W, 260, [[0, '#8ec9e8'], [0.55, '#cdeef2'], [1, '#ffe3b3']]);
  sun(c, 512, 196, 30);
  cloud(c, 110, 58, 0.9); cloud(c, 330, 42, 0.7); cloud(c, 470, 96, 0.6, 'rgba(255,255,255,0.8)');
  bird(c, 250, 84, 1); bird(c, 292, 104, 0.8); bird(c, 150, 128, 0.75);
  if (!v.has('gull')) bird(c, 428, 66, 0.95);
  // distant headland + lighthouse
  poly(c, [[452, 252], [540, 196], [604, 214], [604, 252]], '#7fae8e');
  poly(c, [[452, 252], [540, 196], [604, 214], [604, 252]], 'rgba(255,255,255,0.12)');
  c.fillStyle = '#f4f1e6'; c.fillRect(548, 128, 20, 74);
  c.fillStyle = '#c9503c'; c.fillRect(548, 146, 20, 13); c.fillRect(548, 172, 20, 13);
  poly(c, [[545, 128], [571, 128], [558, 112]], '#33526e');
  circle(c, 558, 122, 4.5, '#ffe29a');
  // harbour houses, left
  const houses = [[18, '#f2d8a7', '#c9503c'], [78, '#f6e8d8', '#33526e'], [138, '#e8b4a0', '#7a4a2b']];
  for (const [hx, wall, roof] of houses) {
    c.fillStyle = wall; c.fillRect(hx, 186, 52, 66);
    poly(c, [[hx - 4, 186], [hx + 56, 186], [hx + 26, 158]], roof);
    c.fillStyle = '#fff3cf';
    c.fillRect(hx + 8, 198, 12, 15); c.fillRect(hx + 32, 198, 12, 15); c.fillRect(hx + 20, 224, 13, 28);
    c.strokeStyle = 'rgba(90,60,35,0.5)'; c.lineWidth = 1.6;
    c.strokeRect(hx + 8, 198, 12, 15); c.strokeRect(hx + 32, 198, 12, 15);
  }
  // sea
  vgrad(c, 0, 252, PANEL_W, 118, [[0, '#4fa8c9'], [1, '#2e7fa8']]);
  const r = rng(41);
  c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.2; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = r() * 590, y = 262 + r() * 96, w = 10 + r() * 22;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 3.5, x + w, y); c.stroke();
  }
  ellipse(c, 512, 300, 42, 60, 'rgba(255,217,77,0.20)');
  // fishing boat
  const bx = 268, by = 330;
  line(c, bx, by - 18, bx, by - 168, '#6b4226', 5);
  poly(c, [[bx + 6, by - 162], [bx + 6, by - 40], [bx + 74, by - 40]],
    v.has('sail') ? '#f2b04d' : '#fdf6e3');
  poly(c, [[bx - 6, by - 150], [bx - 6, by - 40], [bx - 58, by - 40]], '#e8f2f2');
  c.strokeStyle = 'rgba(90,60,35,0.45)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(bx + 6, by - 162); c.lineTo(bx + 6, by - 40); c.lineTo(bx + 74, by - 40); c.closePath(); c.stroke();
  if (!v.has('flag')) poly(c, [[bx, by - 168], [bx + 34, by - 159], [bx, by - 149]], '#c9503c');
  poly(c, [[bx - 86, by - 26], [bx + 92, by - 26], [bx + 66, by + 14], [bx - 58, by + 14]], '#a63d2e');
  c.fillStyle = '#7d2d21'; c.fillRect(bx - 86, by - 32, 178, 9);
  text(c, v.has('boatname') ? 'WALLY' : 'MOLLY', bx + 2, by - 4, 17, '#ffe9c9');
  crate(c, bx - 52, by - 52, 44, 22, '#7fc4d8');
  person(c, bx + 52, by - 30, 0.82, { top: '#f2b04d', hat: '#33526e', armUp: true });
  ellipse(c, bx, by + 22, 96, 8, 'rgba(255,255,255,0.35)');
  // small rowboat, right
  poly(c, [[452, 348], [524, 348], [508, 366], [466, 366]], '#3e8e4f');
  line(c, 470, 344, 448, 330, '#7a4a2b', 4);
  // dock
  vgrad(c, 0, 370, PANEL_W, 122, [[0, '#c99a63'], [1, '#a87c4c']]);
  for (let x = 0; x < PANEL_W; x += 46) line(c, x, 370, x - 14, 492, 'rgba(90,60,35,0.35)', 2.4);
  line(c, 0, 372, 604, 372, '#7d5327', 4);
  for (const px of [40, 210, 392, 566]) { c.fillStyle = '#7d5327'; c.fillRect(px, 356, 13, 34); ellipse(c, px + 6, 356, 8, 4, '#96683a'); }
  // market stall, right
  c.fillStyle = '#8a5a33'; c.fillRect(404, 330, 8, 118); c.fillRect(576, 330, 8, 118);
  awning(c, 392, 292, 204, 34, '#c9503c', '#fdf6e3', 8);
  c.fillStyle = '#a9743f'; c.fillRect(398, 398, 192, 14);
  c.fillStyle = '#8a5a33'; c.fillRect(404, 412, 180, 36);
  crate(c, 408, 372, 52, 26, '#e86a5a'); crate(c, 468, 372, 52, 26, '#f2b04d'); crate(c, 528, 372, 52, 26, '#7fc4d8');
  person(c, 436, 398, 0.9, { top: '#2e7fa8', hair: '#4a2e1c' });
  sign(c, 522, 348, 118, 34, v.has('sign') ? 'FRESH FINS' : 'FRESH FISH', '#fff6e0', '#5a3a1e', 18);
  bunting(c, 404, 300, 584, 300, 16, ['#c9503c', '#f2b04d', '#3e8e4f', '#4fa8c9'], 7);
  // crates + barrels, left foreground
  crate(c, 34, 424, 74, 40, v.has('apples') ? '#8fce62' : '#d64541');
  crate(c, 44, 388, 58, 34, '#f2b04d');
  crate(c, 122, 432, 62, 34, '#b07cc6');
  for (const [x, y] of [[206, 452], [238, 458]]) {
    rr(c, x - 17, y - 40, 34, 42, 8); c.fillStyle = '#96683a'; c.fill();
    line(c, x - 17, y - 28, x + 17, y - 28, '#6b4226', 3); line(c, x - 17, y - 12, x + 17, y - 12, '#6b4226', 3);
  }
  person(c, 318, 462, 1.02, { top: '#7a4a9e', hat: '#f2b04d', bag: '#c9503c' });
  person(c, 364, 470, 0.78, { top: '#3e8e4f', hair: '#222' });
  if (!v.has('cat')) cat(c, 282, 474, 0.95, '#e08a3c');
  lamp(c, 150, 470, 0.92, !v.has('lamp'));
}

/* ---------------- 2. Botanical Glasshouse (8) ---------------- */
function glasshouse(c, v) {
  vgrad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#dff3e4'], [0.5, '#bfe6c8'], [1, '#8fce9e']]);
  // glass dome panes
  c.strokeStyle = 'rgba(70,130,110,0.5)'; c.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    c.beginPath();
    c.moveTo(302, -30);
    c.quadraticCurveTo(302 + (i - 3) * 150, 130, 302 + (i - 3) * 108, 330);
    c.stroke();
  }
  for (const [y, w] of [[66, 430], [128, 520], [196, 572], [268, 596]]) {
    c.beginPath(); c.ellipse(302, y + 60, w / 2, 62, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  }
  sun(c, 92, 66, 24, '#ffe98a');
  cloud(c, 470, 52, 0.62, 'rgba(255,255,255,0.75)');
  // back hedge + palms
  ellipse(c, 302, 356, 330, 66, '#5da868');
  ellipse(c, 90, 336, 130, 52, '#4d9a55'); ellipse(c, 520, 336, 130, 52, '#4d9a55');
  for (const [x, s, flip] of [[66, 1, 1], [540, 1, -1], [150, 0.72, 1], [458, 0.72, -1]]) {
    line(c, x, 360, x + 8 * flip * s, 252 * s + 108 * (1 - s), '#7a4a2b', 7 * s);
    const ty = 252 * s + 108 * (1 - s);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      c.beginPath();
      c.moveTo(x + 8 * flip * s, ty);
      c.quadraticCurveTo(x + Math.cos(a) * 62 * s, ty - Math.sin(a) * 44 * s,
        x + Math.cos(a) * 92 * s, ty - Math.sin(a) * 40 * s + 30 * s);
      c.strokeStyle = i % 2 ? '#3e8e4f' : '#57a75e'; c.lineWidth = 5.5 * s; c.lineCap = 'round'; c.stroke();
    }
  }
  // hanging baskets
  for (const [x, y, col] of [[196, 118, '#e86a9e'], [302, 92, '#b07cc6'], [408, 118, '#e86a9e']]) {
    line(c, x, 0, x, y - 14, 'rgba(90,70,45,0.7)', 2.4);
    const shown = v.has('basket') && x === 302 ? '#f2b04d' : col;
    poly(c, [[x - 24, y - 12], [x + 24, y - 12], [x + 14, y + 12], [x - 14, y + 12]], '#a9743f');
    const r = rng(x);
    for (let i = 0; i < 9; i++) circle(c, x - 20 + r() * 40, y - 16 - r() * 10, 5.5, i % 3 ? shown : '#57a75e');
    for (const dx of [-18, -6, 8, 19]) line(c, x + dx, y + 8, x + dx * 1.2, y + 30, '#3e8e4f', 2.4);
  }
  // fountain, centre back
  ellipse(c, 302, 392, 86, 20, '#9ad4e8');
  ellipse(c, 302, 388, 86, 20, '#c9ecf7');
  c.fillStyle = '#d8cfc0'; c.fillRect(292, 330, 20, 56);
  ellipse(c, 302, 332, 34, 9, '#e8e0d0');
  c.strokeStyle = 'rgba(120,200,235,0.9)'; c.lineWidth = 3; c.lineCap = 'round';
  for (const dx of [-30, -15, 0, 15, 30]) {
    c.beginPath(); c.moveTo(302, 306);
    c.quadraticCurveTo(302 + dx * 1.4, 322, 302 + dx * 2.1, 384); c.stroke();
  }
  circle(c, 302, 300, 9, '#d8cfc0');
  if (!v.has('frog')) {
    ellipse(c, 228, 406, 12, 8.5, '#57a75e');
    circle(c, 222, 398, 4.6, '#57a75e'); circle(c, 234, 398, 4.6, '#57a75e');
    circle(c, 222, 397, 2.1, '#fff'); circle(c, 234, 397, 2.1, '#fff');
    circle(c, 222, 397, 1.1, '#222'); circle(c, 234, 397, 1.1, '#222');
  }
  // gravel path
  poly(c, [[262, 492], [342, 492], [322, 398], [282, 398]], '#ecdfc4');
  cobbles(c, 7, 268, 404, 68, 82, 16, 'rgba(150,125,90,0.4)');
  // flower beds
  ellipse(c, 118, 448, 128, 46, '#6b4a2f'); ellipse(c, 490, 448, 128, 46, '#6b4a2f');
  flowers(c, 11, 16, 414, 204, 58, 34, ['#e86a9e', '#f2b04d', '#e86a5a', '#ffffff']);
  flowers(c, 23, 390, 414, 204, 58, 34, ['#b07cc6', '#e86a9e', '#4fa8c9', '#f2e14d']);
  grassTufts(c, 5, 0, 396, 604, 90, 40);
  // monstera leaves, corners
  for (const [x, y, flip] of [[34, 372, 1], [570, 372, -1], [66, 398, 1], [538, 398, -1]]) {
    ellipse(c, x, y, 30, 17, '#2e7d46', flip * -0.6);
    line(c, x - 24 * flip, y + 12, x + 24 * flip, y - 12, '#256b3a', 2.4);
  }
  // terracotta pots
  const pot = (x, y, s, col) => {
    poly(c, [[x - 17 * s, y - 26 * s], [x + 17 * s, y - 26 * s], [x + 12 * s, y], [x - 12 * s, y]], '#c96f4a');
    c.fillStyle = '#b25a38'; c.fillRect(x - 19 * s, y - 32 * s, 38 * s, 8 * s);
    const r = rng(x * 3);
    for (let i = 0; i < 8; i++) circle(c, x - 15 * s + r() * 30 * s, y - 40 * s - r() * 12 * s, 5.6 * s, i % 3 ? col : '#57a75e');
  };
  pot(196, 486, 1.05, v.has('pot') ? '#4fa8c9' : '#e86a5a');
  pot(408, 486, 1.05, '#f2b04d');
  pot(238, 430, 0.8, '#b07cc6'); pot(366, 430, 0.8, '#e86a9e');
  // signpost + gardener + watering can
  c.fillStyle = '#7a4a2b'; c.fillRect(140, 330, 7, 66);
  sign(c, 144, 322, 118, 32, v.has('sign') ? 'ORCHARDS' : 'ORCHIDS', '#fff6e0', '#3e6e2e', 18);
  person(c, 452, 478, 1.05, { top: '#3e8e4f', pants: '#7a4a2b', hat: v.has('hat') ? '#c9503c' : '#f2d06b', bag: '#e86a9e' });
  if (!v.has('can')) {
    rr(c, 96, 452, 34, 26, 6); c.fillStyle = '#4fa8c9'; c.fill();
    line(c, 98, 458, 76, 442, '#4fa8c9', 6);
    circle(c, 74, 440, 6, '#35779e');
    c.beginPath(); c.arc(113, 452, 12, Math.PI, Math.PI * 2);
    c.strokeStyle = '#35779e'; c.lineWidth = 4; c.stroke();
  }
  // butterfly + bee
  const bf = v.has('butterfly') ? '#4fa8c9' : '#f28c3c';
  ellipse(c, 232, 238, 13, 8, bf, -0.6); ellipse(c, 254, 238, 13, 8, bf, 0.6);
  ellipse(c, 236, 252, 9, 6, shade(bf, -25), 0.6); ellipse(c, 250, 252, 9, 6, shade(bf, -25), -0.6);
  ellipse(c, 243, 246, 3.4, 10, '#4a3826');
  if (v.has('bee')) {
    ellipse(c, 512, 262, 10, 7.5, '#f2d06b');
    line(c, 508, 255, 508, 269, '#4a3826', 3.4); line(c, 515, 255, 515, 269, '#4a3826', 3.4);
    ellipse(c, 512, 250, 7, 4, 'rgba(255,255,255,0.8)', -0.4);
  }
  bird(c, 140, 180, 0.8, '#3e6e2e'); bird(c, 468, 196, 0.7, '#3e6e2e');
}

/* ---------------- 3. Night Train Platform (8) ---------------- */
function station(c, v) {
  vgrad(c, 0, 0, PANEL_W, 368, [[0, '#1d2a4d'], [0.7, '#31497a'], [1, '#4a6396']]);
  const r = rng(99);
  for (let i = 0; i < 90; i++) circle(c, r() * 604, r() * 210, 0.8 + r() * 1.7, `rgba(255,255,255,${0.45 + r() * 0.55})`);
  circle(c, 84, 66, 27, '#f6eed2'); circle(c, 96, 58, 23, '#22335c');
  cloud(c, 300, 54, 0.8, 'rgba(40,58,96,0.85)'); cloud(c, 500, 92, 0.65, 'rgba(40,58,96,0.8)');
  // distant hills + signal gantry
  poly(c, [[0, 262], [120, 210], [260, 252], [420, 206], [604, 248], [604, 368], [0, 368]], '#26355c');
  for (const px of [356, 392, 428, 560, 592]) pine(c, px, 366, 0.55, '#1c2c4a');
  // station building, left
  c.fillStyle = '#8a5a4a'; c.fillRect(16, 196, 196, 168);
  poly(c, [[6, 196], [222, 196], [188, 152], [40, 152]], '#4a3a55');
  c.fillStyle = '#5a4632'; c.fillRect(184, 118, 18, 42);
  for (let i = 0; i < 4; i++) ellipse(c, 193 + i * 7, 108 - i * 13, 8 + i * 3, 6 + i * 2, 'rgba(230,235,245,0.55)');
  for (const [wx, wy] of [[36, 222], [84, 222], [132, 222], [36, 286], [132, 286]]) {
    rr(c, wx, wy, 32, 42, 4); c.fillStyle = '#ffd98a'; c.fill();
    c.strokeStyle = '#5a3a2e'; c.lineWidth = 3; c.stroke();
    line(c, wx + 16, wy, wx + 16, wy + 42, '#5a3a2e', 2.4);
    line(c, wx, wy + 21, wx + 32, wy + 21, '#5a3a2e', 2.4);
  }
  rr(c, 84, 292, 34, 72, 5); c.fillStyle = '#33526e'; c.fill();
  circle(c, 110, 330, 3, '#ffd94d');
  clockFace(c, 114, 176, 25, 7, v.has('clock') ? 50 : 20);
  sign(c, 100, 140, 146, 30, 'MOONVALE', '#2e3a55', '#ffe9c9', 19);
  // destination board
  c.fillStyle = '#2e3a45'; c.fillRect(232, 238, 6, 96); c.fillRect(330, 238, 6, 96);
  rr(c, 222, 196, 126, 48, 6); c.fillStyle = '#1e2a3a'; c.fill();
  c.strokeStyle = '#c9a86a'; c.lineWidth = 2.6; c.stroke();
  text(c, v.has('board') ? 'ELM TOWN' : 'ELM CITY', 285, 214, 20, '#ffd94d');
  text(c, '19:20  ·  PLAT. 2', 285, 233, 13.5, '#cfe3f2', 'center', 600, 'Verdana, sans-serif');
  // poster on wall
  rr(c, 176, 282, 30, 46, 3); c.fillStyle = '#f2e3c9'; c.fill();
  c.strokeStyle = '#5a3a2e'; c.lineWidth = 2; c.stroke();
  circle(c, 191, 296, 8, '#f2b04d');
  poly(c, [[180, 322], [191, 306], [202, 322]], '#4fa8c9');
  text(c, v.has('poster') ? 'SKI' : 'SEA', 191, 334, 11, '#5a3a1e');
  // train, right
  const ty = 268;
  rr(c, 372, ty, 232, 96, 16); c.fillStyle = '#7a2e3e'; c.fill();
  rr(c, 372, ty, 232, 26, 13); c.fillStyle = '#93394c'; c.fill();
  c.fillStyle = '#f2d06b'; c.fillRect(372, ty + 62, 232, 7);
  for (let i = 0; i < 4; i++) {
    const wx = 390 + i * 54;
    rr(c, wx, ty + 34, 40, 34, 6); c.fillStyle = '#ffe6b0'; c.fill();
    c.strokeStyle = '#5a2230'; c.lineWidth = 3; c.stroke();
    if (i !== 1 || !v.has('passenger')) {
      circle(c, wx + 20, ty + 52, 8, ['#f2c49b', '#c98a5e', '#f2c49b', '#8a5a3a'][i]);
      c.beginPath(); c.arc(wx + 20, ty + 50, 8, Math.PI, Math.PI * 2);
      c.fillStyle = ['#4a2e1c', '#222', '#b07cc6', '#4a2e1c'][i]; c.fill();
      rr(c, wx + 10, ty + 60, 20, 9, 4); c.fillStyle = ['#33526e', '#3e8e4f', '#c9503c', '#f2b04d'][i]; c.fill();
    }
  }
  for (const wx of [404, 470, 548]) { circle(c, wx, ty + 104, 15, '#2e2e38'); circle(c, wx, ty + 104, 6, '#8a8a96'); }
  circle(c, 600, ty + 52, 7, '#fff3b0');
  ellipse(c, 596, ty + 52, 26, 12, 'rgba(255,240,180,0.35)');
  // platform
  vgrad(c, 0, 364, PANEL_W, 128, [[0, '#7d7f92'], [1, '#5d5f73']]);
  line(c, 0, 366, 604, 366, '#e8e3d5', 5);
  cobbles(c, 31, 0, 380, 604, 104, 34, 'rgba(40,42,60,0.35)');
  line(c, 340, 392, 604, 392, '#3c3e4e', 5); line(c, 340, 404, 604, 404, '#3c3e4e', 5);
  // bench, luggage, people
  person(c, 88, 442, 0.95, { top: '#b07cc6', hair: '#2e2e38', bag: '#f2b04d' });
  c.fillStyle = '#6b4226';
  c.fillRect(52, 404, 110, 9); c.fillRect(52, 386, 110, 8);
  c.fillRect(58, 413, 8, 30); c.fillRect(148, 413, 8, 30);
  rr(c, 196, 428, 34, 44, 6); c.fillStyle = v.has('case') ? '#3e8e4f' : '#c9503c'; c.fill();
  c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 2.4; c.stroke();
  line(c, 196, 450, 230, 450, 'rgba(0,0,0,0.35)', 3);
  c.beginPath(); c.arc(213, 428, 9, Math.PI, Math.PI * 2); c.strokeStyle = '#4a3826'; c.lineWidth = 3.4; c.stroke();
  rr(c, 238, 446, 28, 28, 5); c.fillStyle = '#33526e'; c.fill();
  person(c, 296, 474, 1.06, { top: '#2e3a55', pants: '#2e2e38', hat: '#c9a86a', armUp: true });
  poly(c, [[312, 420], [338, 428], [312, 437]], v.has('flag') ? '#e86a5a' : '#57a75e');
  line(c, 312, 418, 312, 442, '#d8cfc0', 3);
  person(c, 368, 478, 0.92, { top: '#e8b4a0', hair: '#7a4a2b', bag: '#33526e' });
  if (!v.has('cat')) cat(c, 452, 476, 0.95, '#2e2e38');
  lamp(c, 540, 482, 1.0, !v.has('lamp'));
  lamp(c, 26, 482, 0.9, true);
  // hanging flower baskets on platform posts
  for (const x of [250, 420]) {
    const r2 = rng(x);
    for (let i = 0; i < 8; i++) circle(c, x - 14 + r2() * 28, 352 - r2() * 9, 4.6, i % 3 ? '#e86a9e' : '#57a75e');
    poly(c, [[x - 16, 352], [x + 16, 352], [x + 9, 366], [x - 9, 366]], '#5a4632');
  }
}

/* ---------------- 4. Alpine Village Fair (9) ---------------- */
function alpine(c, v) {
  vgrad(c, 0, 0, PANEL_W, 300, [[0, '#a8d8f0'], [1, '#e3f2f8']]);
  sun(c, 70, 60, 23);
  cloud(c, 210, 48, 0.75); cloud(c, 430, 70, 0.6);
  // mountains
  const peak = (x, y, w, h) => {
    poly(c, [[x - w / 2, y], [x + w / 2, y], [x, y - h]], '#8aa8c4');
    poly(c, [[x - w * 0.17, y - h * 0.68], [x + w * 0.17, y - h * 0.68], [x, y - h]], '#ffffff');
    poly(c, [[x, y - h], [x + w / 2, y], [x + w * 0.1, y]], 'rgba(70,100,140,0.25)');
  };
  peak(110, 268, 250, 190); peak(320, 268, 300, 228); peak(520, 268, 260, 176);
  // ferris wheel, right
  const fx = 486, fy = 196, fr = 86;
  line(c, fx, fy, fx - 44, 356, '#5a6e82', 6); line(c, fx, fy, fx + 44, 356, '#5a6e82', 6);
  c.beginPath(); c.arc(fx, fy, fr, 0, Math.PI * 2);
  c.strokeStyle = '#c9503c'; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(fx, fy, fr * 0.68, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(201,80,60,0.55)'; c.lineWidth = 3; c.stroke();
  const cabinCols = ['#f2b04d', '#4fa8c9', '#e86a9e', '#57a75e', '#b07cc6', '#e86a5a', '#f2d06b', '#4fa8c9'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const px = fx + Math.cos(a) * fr, py = fy + Math.sin(a) * fr;
    line(c, fx, fy, px, py, 'rgba(90,110,130,0.7)', 2.6);
    const col = v.has('cabin') && i === 2 ? '#33526e' : cabinCols[i];
    rr(c, px - 13, py - 2, 26, 20, 6); c.fillStyle = col; c.fill();
    c.strokeStyle = 'rgba(60,45,30,0.5)'; c.lineWidth = 2; c.stroke();
    rr(c, px - 8, py + 2, 16, 9, 3); c.fillStyle = '#eaf6fb'; c.fill();
  }
  circle(c, fx, fy, 10, '#f2d06b');
  ellipse(c, 160, 372, 260, 52, '#eef6fb');
  ellipse(c, 480, 378, 240, 48, '#e6f1f9');
  for (const [px, ps] of [[352, 0.62], [382, 0.5], [238, 0.55], [128, 0.48], [36, 0.58]]) pine(c, px, 366, ps, '#3a7d68');
  // village houses + church, left/centre
  const chalet = (x, y, w, h, wall) => {
    c.fillStyle = wall; c.fillRect(x, y - h, w, h);
    poly(c, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - 34]], '#7a4a2b');
    poly(c, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - 34]], 'rgba(255,255,255,0.35)');
    c.fillStyle = '#ffd98a';
    c.fillRect(x + 10, y - h + 16, 15, 17); c.fillRect(x + w - 25, y - h + 16, 15, 17);
    c.strokeStyle = '#6b4226'; c.lineWidth = 2;
    c.strokeRect(x + 10, y - h + 16, 15, 17); c.strokeRect(x + w - 25, y - h + 16, 15, 17);
    rr(c, x + w / 2 - 10, y - 34, 20, 34, 4); c.fillStyle = '#6b4226'; c.fill();
    for (const wx of [x + 6, x + w - 28]) {
      c.fillStyle = '#a9743f'; c.fillRect(wx, y - h + 35, 22, 7);
      const r = rng(wx);
      for (let i = 0; i < 5; i++) circle(c, wx + 3 + r() * 16, y - h + 33, 3.6, i % 2 ? '#e86a5a' : '#e86a9e');
    }
  };
  chalet(24, 368, 104, 92, '#f2e3c9');
  chalet(150, 374, 92, 78, '#e8cfa8');
  // church tower
  c.fillStyle = '#f6f0e2'; c.fillRect(262, 238, 52, 130);
  poly(c, [[256, 238], [320, 238], [288, 168]], '#3e8e4f');
  circle(c, 288, 164, 5, '#f2d06b');
  clockFace(c, 288, 272, 17, 4, v.has('clock') ? 5 : 35);
  rr(c, 276, 318, 24, 50, 10); c.fillStyle = '#6b4226'; c.fill();
  rr(c, 278, 296, 20, 18, 8); c.fillStyle = '#ffd98a'; c.fill();
  // snowy ground + fair
  vgrad(c, 0, 368, PANEL_W, 124, [[0, '#ffffff'], [1, '#dceef8']]);
  ellipse(c, 120, 402, 150, 20, 'rgba(170,205,235,0.45)');
  ellipse(c, 470, 442, 170, 24, 'rgba(170,205,235,0.4)');
  const r = rng(17);
  for (let i = 0; i < 40; i++) circle(c, r() * 604, 378 + r() * 106, 1.6 + r() * 2, 'rgba(255,255,255,0.95)');
  bunting(c, 30, 330, 250, 318, 20, ['#c9503c', '#f2b04d', '#4fa8c9', '#57a75e'], 10,
    -1, v.has('bunting') ? 4 : -1, '#2e2e38');
  bunting(c, 320, 322, 560, 336, 18, ['#e86a9e', '#f2d06b', '#57a75e', '#c9503c'], 9);
  // cocoa stall
  c.fillStyle = '#8a5a33'; c.fillRect(330, 392, 7, 66); c.fillRect(440, 392, 7, 66);
  awning(c, 320, 362, 140, 26, '#3e8e4f', '#fdf6e3', 7);
  c.fillStyle = '#a9743f'; c.fillRect(326, 424, 128, 12);
  c.fillStyle = '#8a5a33'; c.fillRect(332, 436, 116, 26);
  sign(c, 406, 406, 112, 30, v.has('sign') ? 'HOT CIDER' : 'HOT COCOA', '#fff6e0', '#5a3a1e', 16.5);
  for (let i = 0; i < 4; i++) {
    rr(c, 342 + i * 28, 408, 15, 16, 3); c.fillStyle = ['#c9503c', '#f2b04d', '#4fa8c9', '#e86a9e'][i]; c.fill();
    c.beginPath(); c.arc(342 + i * 28 + 7, 402, 4.5, Math.PI, Math.PI * 2);
    c.strokeStyle = 'rgba(150,170,190,0.8)'; c.lineWidth = 2; c.stroke();
  }
  person(c, 346, 424, 0.85, { top: '#c9503c', hat: '#f2d06b' });
  // snowman
  circle(c, 92, 452, 26, '#ffffff'); circle(c, 92, 408, 18, '#ffffff'); circle(c, 92, 376, 13, '#ffffff');
  c.strokeStyle = 'rgba(150,180,210,0.7)'; c.lineWidth = 2;
  for (const [y, rad] of [[452, 26], [408, 18], [376, 13]]) { c.beginPath(); c.arc(92, y, rad, 0, Math.PI * 2); c.stroke(); }
  poly(c, [[92, 376], [112, 380], [92, 383]], '#f28c3c');
  circle(c, 87, 372, 2, '#333'); circle(c, 97, 372, 2, '#333');
  circle(c, 92, 404, 2.6, '#333'); circle(c, 92, 416, 2.6, '#333');
  const scarf = v.has('scarf') ? '#4fa8c9' : '#c9503c';
  rr(c, 76, 386, 32, 9, 4); c.fillStyle = scarf; c.fill();
  rr(c, 98, 392, 10, 24, 4); c.fillStyle = scarf; c.fill();
  line(c, 74, 404, 48, 386, '#7a4a2b', 3.4); line(c, 110, 404, 134, 390, '#7a4a2b', 3.4);
  rr(c, 80, 352, 24, 13, 3); c.fillStyle = '#2e2e38'; c.fill();
  c.fillStyle = '#2e2e38'; c.fillRect(74, 363, 36, 4);
  // pines with ornaments + star
  for (const [x, y, s] of [[196, 470, 0.95], [566, 478, 1.05], [252, 452, 0.7]]) {
    pine(c, x, y, s, '#2c6e57');
    const r2 = rng(x);
    for (let i = 0; i < 9; i++) {
      circle(c, x - 16 * s + r2() * 32 * s, y - 24 * s - r2() * 46 * s, 3.2,
        ['#e86a5a', '#f2d06b', '#4fa8c9', '#e86a9e'][i % 4]);
    }
  }
  if (!v.has('star')) {
    const sx = 566, sy = 478 - 92;
    c.fillStyle = '#ffd94d';
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 5 : 12;
      const px = sx + Math.cos(a) * rad, py = sy + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  }
  // people, sled, balloon, window light
  person(c, 160, 478, 1.0, { top: '#4fa8c9', hat: '#e86a9e', bag: '#f2b04d' });
  person(c, 292, 482, 0.9, { top: '#b07cc6', hair: '#4a2e1c' });
  person(c, 500, 480, 0.95, { top: '#e86a5a', hat: '#3e8e4f', armUp: true });
  if (!v.has('balloon')) balloon(c, 520, 396, 0.95, '#e86a9e');
  const sled = v.has('sled') ? '#4fa8c9' : '#c9503c';
  rr(c, 196, 462, 52, 9, 4); c.fillStyle = sled; c.fill();
  line(c, 198, 478, 250, 478, '#8a5a33', 4);
  line(c, 206, 471, 204, 478, '#8a5a33', 3.4); line(c, 240, 471, 242, 478, '#8a5a33', 3.4);
  if (v.has('window')) { c.fillStyle = '#5a6e82'; c.fillRect(34, 292, 15, 17); }
  cat(c, 452, 484, 0.8, '#e8e3d5');
}

/* ---------------- 5. Undersea Observatory (hard, 10) ---------------- */
function undersea(c, v) {
  vgrad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#2e7fa8'], [0.55, '#1d5a80'], [1, '#123c5c']]);
  // god rays
  for (const [x, w] of [[90, 54], [220, 38], [380, 64], [510, 42]]) {
    poly(c, [[x, 0], [x + w, 0], [x + w + 70, 492], [x + 46, 492]], 'rgba(190,235,250,0.10)');
  }
  const r = rng(53);
  for (let i = 0; i < 70; i++) circle(c, r() * 604, r() * 492, 0.8 + r() * 1.8, `rgba(220,245,255,${0.25 + r() * 0.5})`);
  // distant rock silhouettes
  poly(c, [[0, 492], [0, 330], [70, 290], [130, 360], [150, 492]], 'rgba(10,44,70,0.55)');
  poly(c, [[604, 492], [604, 310], [530, 272], [468, 352], [452, 492]], 'rgba(10,44,70,0.55)');
  // sandy floor
  ellipse(c, 302, 540, 380, 96, '#c9b183');
  ellipse(c, 140, 512, 200, 56, '#d8c096'); ellipse(c, 480, 518, 200, 52, '#d8c096');
  cobbles(c, 61, 0, 448, 604, 44, 22, 'rgba(140,115,75,0.4)');
  // observatory dome, centre
  const dx = 302, dy = 446;
  c.fillStyle = '#8a97a5'; c.fillRect(dx - 118, dy - 96, 236, 96);
  c.beginPath(); c.arc(dx, dy - 96, 118, Math.PI, Math.PI * 2);
  c.fillStyle = '#aebac6'; c.fill();
  c.strokeStyle = 'rgba(60,80,100,0.55)'; c.lineWidth = 3;
  for (const a of [0.25, 0.5, 0.75]) {
    c.beginPath(); c.arc(dx, dy - 96, 118, Math.PI + a * Math.PI, Math.PI + a * Math.PI + 0.001); c.stroke();
    line(c, dx, dy - 214, dx + Math.cos(Math.PI + a * Math.PI) * 118, dy - 96 + Math.sin(Math.PI + a * Math.PI) * 118, 'rgba(60,80,100,0.4)', 2.6);
  }
  line(c, dx, dy - 214, dx, dy - 238, '#8a97a5', 5);
  circle(c, dx, dy - 242, 6, '#e86a5a');
  // big glass porthole with scientist
  circle(c, dx, dy - 128, 44, '#bfe9f7');
  c.strokeStyle = '#5a6e82'; c.lineWidth = 7;
  c.beginPath(); c.arc(dx, dy - 128, 44, 0, Math.PI * 2); c.stroke();
  circle(c, dx - 6, dy - 136, 13, '#f2c49b');
  c.beginPath(); c.arc(dx - 6, dy - 140, 13, Math.PI, Math.PI * 2); c.fillStyle = '#4a2e1c'; c.fill();
  rr(c, dx - 22, dy - 122, 32, 30, 8); c.fillStyle = '#f2b04d'; c.fill();
  circle(c, dx + 22, dy - 112, 9, '#7fc4d8');
  ellipse(c, dx - 18, dy - 152, 16, 7, 'rgba(255,255,255,0.55)', -0.5);
  // side portholes
  for (const [px, lit] of [[dx - 82, true], [dx + 82, true], [dx - 82, false], [dx + 82, false]]) {
    const py = lit ? dy - 62 : dy - 24;
    const dark = v.has('porthole') && px === dx + 82 && lit;
    circle(c, px, py, 15, dark ? '#2e4a63' : '#ffe6b0');
    c.strokeStyle = '#5a6e82'; c.lineWidth = 4.4;
    c.beginPath(); c.arc(px, py, 15, 0, Math.PI * 2); c.stroke();
    line(c, px - 15, py, px + 15, py, '#5a6e82', 2.6);
  }
  rr(c, dx - 24, dy - 58, 48, 58, 10); c.fillStyle = '#5a6e82'; c.fill();
  circle(c, dx, dy - 38, 11, '#bfe9f7');
  c.strokeStyle = '#3c4e63'; c.lineWidth = 3.4;
  c.beginPath(); c.arc(dx, dy - 38, 11, 0, Math.PI * 2); c.stroke();
  circle(c, dx + 15, dy - 20, 3.4, '#f2d06b');
  sign(c, dx, dy - 74, 92, 26, v.has('depth') ? 'DEPTH 24m' : 'DEPTH 42m', '#1e3a52', '#bfe9f7', 15);
  // diver, left
  const vx = 108, vy = 250;
  poly(c, [[vx - 52, vy + 6], [vx - 84, vy - 16], [vx - 80, vy + 22]], '#f2b04d');
  poly(c, [[vx - 52, vy + 16], [vx - 82, vy + 38], [vx - 76, vy + 4]], '#e86a5a');
  line(c, vx - 54, vy + 10, vx - 8, vy + 2, '#2e3a55', 15);
  rr(c, vx - 16, vy - 16, 52, 30, 13); c.fillStyle = '#e86a5a'; c.fill();
  rr(c, vx - 8, vy - 30, 34, 15, 7); c.fillStyle = v.has('tank') ? '#b07cc6' : '#c9d4de'; c.fill();
  circle(c, vx + 44, vy - 2, 15, '#f2c49b');
  c.beginPath(); c.arc(vx + 44, vy - 5, 15, Math.PI * 0.9, Math.PI * 2.05); c.fillStyle = '#2e2e38'; c.fill();
  rr(c, vx + 38, vy - 10, 20, 11, 5); c.fillStyle = '#7fc4d8'; c.fill();
  line(c, vx + 28, vy + 10, vx + 56, vy + 26, '#e86a5a', 9);
  circle(c, vx + 62, vy + 28, 6, '#f2d06b');
  if (!v.has('beam')) poly(c, [[vx + 66, vy + 24], [vx + 150, vy + 58], [vx + 146, vy + 6]], 'rgba(255,240,180,0.28)');
  for (let i = 0; i < 5; i++) circle(c, vx + 52 + (i % 2) * 9, vy - 26 - i * 17, 3 + i * 0.9, 'rgba(220,245,255,0.75)');
  // fish school, top right
  const fish = (x, y, s, col, flip = 1) => {
    ellipse(c, x, y, 15 * s, 8 * s, col);
    poly(c, [[x - 13 * s * flip, y], [x - 24 * s * flip, y - 8 * s], [x - 24 * s * flip, y + 8 * s]], shade(col, -28));
    circle(c, x + 8 * s * flip, y - 2 * s, 2 * s, '#123c5c');
    c.beginPath(); c.arc(x + 2 * s * flip, y, 7 * s, -1.1, 1.1);
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2 * s; c.stroke();
  };
  const school = [[452, 84], [492, 66], [528, 90], [470, 116], [514, 128], [552, 62], [430, 124]];
  school.forEach(([x, y], i) => fish(x, y, 0.92, v.has('fish') && i === 3 ? '#b07cc6' : '#f28c3c'));
  fish(160, 110, 1.05, '#4fa8c9', -1); fish(210, 82, 0.85, '#e86a9e', -1); fish(120, 150, 0.8, '#f2d06b', -1);
  // jellyfish
  const jelly = (x, y, s, col) => {
    c.beginPath(); c.arc(x, y, 17 * s, Math.PI, Math.PI * 2);
    c.fillStyle = col; c.fill();
    c.strokeStyle = col; c.lineWidth = 3 * s; c.lineCap = 'round';
    for (const dx2 of [-12, -5, 3, 11]) {
      c.beginPath(); c.moveTo(x + dx2 * s, y + 2);
      c.quadraticCurveTo(x + (dx2 + 5) * s, y + 20 * s, x + dx2 * s, y + 38 * s); c.stroke();
    }
    circle(c, x - 5 * s, y - 7 * s, 2.2 * s, 'rgba(255,255,255,0.85)');
  };
  jelly(520, 196, 1, 'rgba(232,106,158,0.85)');
  jelly(66, 84, 0.8, 'rgba(176,124,198,0.85)');
  if (!v.has('jelly')) jelly(428, 176, 0.72, 'rgba(127,196,216,0.9)');
  // turtle
  if (!v.has('turtle')) {
    const tx = 452, ty2 = 300;
    ellipse(c, tx, ty2, 34, 21, '#57a75e');
    ellipse(c, tx, ty2 - 3, 26, 15, '#3e8e4f');
    for (const [ox, oy] of [[-13, -6], [4, -9], [14, 2], [-4, 4]]) {
      c.beginPath(); c.arc(tx + ox, ty2 + oy, 6.5, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(20,70,40,0.55)'; c.lineWidth = 2; c.stroke();
    }
    circle(c, tx + 40, ty2 - 4, 9, '#7cc48a');
    circle(c, tx + 43, ty2 - 6, 1.8, '#123c5c');
    ellipse(c, tx - 22, ty2 + 18, 13, 6, '#7cc48a', 0.6);
    ellipse(c, tx + 24, ty2 + 17, 13, 6, '#7cc48a', -0.6);
  }
  // coral + seaweed, floor
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, ang, len, w, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      line(c, bx, by, ex, ey, col, w);
      circle(c, ex, ey, w * 0.62, shade(col, 26));
      if (depth > 0) {
        branch(ex, ey, ang - 0.5, len * 0.72, w * 0.72, depth - 1);
        branch(ex, ey, ang + 0.45, len * 0.68, w * 0.72, depth - 1);
      }
    };
    branch(x, y, -Math.PI / 2, 30 * s, 8 * s, 3);
  };
  coral(64, 478, 1.05, v.has('coral') ? '#4fa8c9' : '#e86a9e');
  coral(548, 482, 0.95, '#f28c3c');
  coral(150, 486, 0.7, '#b07cc6');
  for (const [x, h] of [[104, 84], [492, 96], [176, 62], [428, 58], [30, 110], [578, 118]]) {
    c.beginPath(); c.moveTo(x, 492);
    c.quadraticCurveTo(x - 13, 492 - h * 0.55, x + 4, 492 - h);
    c.strokeStyle = '#2e8e6e'; c.lineWidth = 7; c.lineCap = 'round'; c.stroke();
    c.beginPath(); c.moveTo(x + 12, 492);
    c.quadraticCurveTo(x + 24, 492 - h * 0.5, x + 14, 492 - h * 0.82);
    c.strokeStyle = '#3aa87e'; c.lineWidth = 5.5; c.stroke();
  }
  // treasure chest, right floor
  const cx = 486, cy = 452;
  rr(c, cx - 34, cy, 68, 34, 5); c.fillStyle = '#7a4a2b'; c.fill();
  c.strokeStyle = '#54331d'; c.lineWidth = 3; c.stroke();
  if (v.has('chest')) {
    c.save(); c.translate(cx - 34, cy); c.rotate(-0.85);
    rr(c, 0, -20, 68, 20, 9); c.fillStyle = '#96683a'; c.fill(); c.stroke();
    c.restore();
    const r3 = rng(8);
    for (let i = 0; i < 10; i++) circle(c, cx - 26 + r3() * 52, cy - 4 - r3() * 9, 5.5, i % 3 ? '#ffd94d' : '#e86a9e');
    circle(c, cx + 44, cy + 26, 6, '#ffd94d'); circle(c, cx - 46, cy + 28, 5, '#ffd94d');
  } else {
    c.beginPath(); c.arc(cx, cy + 2, 34, Math.PI, Math.PI * 2);
    c.fillStyle = '#96683a'; c.fill(); c.stroke();
  }
  c.fillStyle = '#f2d06b'; c.fillRect(cx - 6, cy - 4, 12, 16);
  circle(c, cx, cy + 4, 3.4, '#54331d');
  // anchor + starfish + shells
  line(c, 128, 408, 128, 462, '#5a6e82', 6);
  c.beginPath(); c.arc(128, 400, 9, 0, Math.PI * 2);
  c.strokeStyle = '#5a6e82'; c.lineWidth = 4.4; c.stroke();
  line(c, 108, 420, 148, 420, '#5a6e82', 5);
  c.beginPath(); c.arc(128, 438, 26, Math.PI * 0.15, Math.PI * 0.85);
  c.strokeStyle = '#5a6e82'; c.lineWidth = 6; c.stroke();
  poly(c, [[102, 452], [92, 436], [112, 440]], '#5a6e82');
  poly(c, [[154, 452], [164, 436], [144, 440]], '#5a6e82');
  if (!v.has('starfish')) {
    const sx = 214, sy = 468;
    c.fillStyle = '#f28c3c';
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 7 : 16;
      const px = sx + Math.cos(a) * rad, py = sy + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
    circle(c, sx, sy, 3, '#c96a24');
  }
  for (const [x, y, col] of [[262, 478, '#f2d8e8'], [356, 482, '#f6e8d8'], [90, 486, '#e8b4a0']]) {
    c.beginPath(); c.arc(x, y, 10, Math.PI, Math.PI * 2); c.fillStyle = col; c.fill();
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) line(c, x, y, x + Math.sin(a) * 10, y - Math.cos(a) * 10, 'rgba(160,110,90,0.6)', 1.8);
  }
  // rising bubble column by the dome
  for (let i = 0; i < 6; i++) {
    const bx = 168 + (i % 2) * 12, by = 420 - i * 34;
    c.beginPath(); c.arc(bx, by, 4 + i, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(220,245,255,0.8)'; c.lineWidth = 2; c.stroke();
  }
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Market at Dawn', place: 'Postcard No. 1 · Easy', par: 90, draw: harbor,
    diffs: [
      { id: 'sail', x: 306, y: 268, r: 44, label: 'the big sail changed colour' },
      { id: 'flag', x: 284, y: 172, r: 30, label: 'the mast flag vanished' },
      { id: 'gull', x: 428, y: 66, r: 28, label: 'a seagull flew away' },
      { id: 'sign', x: 522, y: 348, r: 40, label: 'the fish sign was repainted' },
      { id: 'apples', x: 70, y: 420, r: 42, label: 'the apples turned green' },
      { id: 'boatname', x: 270, y: 326, r: 36, label: 'the boat was renamed' },
      { id: 'cat', x: 282, y: 466, r: 32, label: 'the dock cat slipped off' },
      { id: 'lamp', x: 150, y: 388, r: 30, label: 'the dock lamp went out' },
    ],
  },
  {
    id: 'glasshouse', name: 'Botanical Glasshouse', place: 'Postcard No. 2 · Gentle', par: 105, draw: glasshouse,
    diffs: [
      { id: 'sign', x: 144, y: 322, r: 40, label: 'the orchid sign grew an A' },
      { id: 'butterfly', x: 243, y: 246, r: 30, label: 'the butterfly changed colour' },
      { id: 'can', x: 98, y: 456, r: 34, label: 'the watering can is gone' },
      { id: 'pot', x: 196, y: 448, r: 36, label: 'the pot flowers turned blue' },
      { id: 'basket', x: 302, y: 96, r: 36, label: 'the middle basket bloomed gold' },
      { id: 'hat', x: 452, y: 408, r: 30, label: "the gardener's hat turned red" },
      { id: 'frog', x: 228, y: 402, r: 28, label: 'the fountain frog hopped off' },
      { id: 'bee', x: 512, y: 260, r: 28, label: 'a bee wandered in' },
    ],
  },
  {
    id: 'station', name: 'Night Train Platform', place: 'Postcard No. 3 · Medium', par: 120, draw: station,
    diffs: [
      { id: 'clock', x: 114, y: 176, r: 34, label: 'the station clock jumped ahead' },
      { id: 'board', x: 285, y: 214, r: 42, label: 'the destination board changed' },
      { id: 'passenger', x: 464, y: 320, r: 34, label: 'a passenger left her seat' },
      { id: 'case', x: 213, y: 450, r: 34, label: 'the suitcase changed colour' },
      { id: 'poster', x: 191, y: 312, r: 30, label: 'the poster now says SKI' },
      { id: 'flag', x: 325, y: 428, r: 28, label: "the conductor's flag turned red" },
      { id: 'cat', x: 452, y: 468, r: 32, label: 'the platform cat vanished' },
      { id: 'lamp', x: 540, y: 398, r: 32, label: 'the platform lamp went out' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Village Fair', place: 'Postcard No. 4 · Tricky', par: 135, draw: alpine,
    diffs: [
      { id: 'cabin', x: 486 + Math.cos(2 / 8 * Math.PI * 2 + 0.4) * 86, y: 196 + Math.sin(2 / 8 * Math.PI * 2 + 0.4) * 86 + 8, r: 30, label: 'a ferris cabin turned navy' },
      { id: 'clock', x: 288, y: 272, r: 28, label: 'the church clock moved' },
      { id: 'bunting', x: 140, y: 344, r: 34, label: 'one bunting flag turned black' },
      { id: 'sign', x: 406, y: 406, r: 40, label: 'cocoa became cider' },
      { id: 'balloon', x: 520, y: 400, r: 32, label: 'the pink balloon floated off' },
      { id: 'scarf', x: 92, y: 398, r: 34, label: "the snowman's scarf turned blue" },
      { id: 'star', x: 566, y: 386, r: 28, label: 'the pine-top star is missing' },
      { id: 'sled', x: 222, y: 468, r: 36, label: 'the sled changed colour' },
      { id: 'window', x: 41, y: 300, r: 26, label: 'a chalet window went dark' },
    ],
  },
  {
    id: 'undersea', name: 'Undersea Observatory', place: 'Postcard No. 5 · Expert', par: 150, draw: undersea,
    diffs: [
      { id: 'porthole', x: 384, y: 384, r: 28, label: 'a porthole went dark' },
      { id: 'tank', x: 108, y: 228, r: 34, label: "the diver's tank turned purple" },
      { id: 'fish', x: 470, y: 116, r: 30, label: 'one fish turned purple' },
      { id: 'jelly', x: 428, y: 184, r: 30, label: 'a jellyfish drifted away' },
      { id: 'turtle', x: 452, y: 300, r: 42, label: 'the turtle swam off' },
      { id: 'coral', x: 64, y: 440, r: 40, label: 'the pink coral turned blue' },
      { id: 'chest', x: 486, y: 446, r: 42, label: 'the treasure chest opened' },
      { id: 'depth', x: 302, y: 372, r: 38, label: 'the depth sign changed' },
      { id: 'starfish', x: 214, y: 468, r: 28, label: 'the starfish vanished' },
      { id: 'beam', x: 196, y: 278, r: 38, label: "the diver's torch went out" },
    ],
  },
];
