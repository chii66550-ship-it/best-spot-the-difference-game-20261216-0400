// Postcard Pairs — a spot-the-difference game played on five illustrated
// postcards. Click either card of a pair to ring a difference on both.
// Keyboard: arrows move the reticle, Enter guesses, H hint, R restart,
// P pause, M menu, 1-5 pick a postcard, N next card after a win.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { rr, circle, ellipse, line, text, rng } from './draw.js';
import { sfx } from './audio.js';

const W = 1280, H = 720;
const PANELS = [{ x: 24, y: 106 }, { x: 652, y: 106 }];
const canvas = document.getElementById('game');
const c = canvas.getContext('2d');

const INK = '#173a4d';
const CREAM = '#fdf6e3';
const CORAL = '#ff5a4e';
const GOLD = '#f2b04d';
const TEAL = '#1d6e7e';

const game = {
  screen: 'menu', // menu | play | pause | win
  sceneIndex: 0,
  found: new Map(), // diff id -> {at, order}
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  combo: 0,
  bestCombo: 0,
  score: 0,
  startedAt: 0,
  elapsedBase: 0,
  penalty: 0,
  message: 'Click a spot where the two postcards disagree.',
  messageAt: 0,
  particles: [],
  missMarks: [],
  hint: null, // {diff, until}
  reticle: { x: PANEL_W / 2, y: PANEL_H / 2, on: false },
  shakeUntil: 0,
  winAt: 0,
  winBonus: 0,
  stars: 0,
  mouse: { x: -99, y: -99 },
  buttons: [],
  progress: loadProgress(),
};

function loadProgress() {
  try {
    const raw = localStorage.getItem('postcard-pairs-v1');
    if (raw) return JSON.parse(raw);
  } catch { /* private mode */ }
  return { stars: [0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0] };
}

function saveProgress() {
  try { localStorage.setItem('postcard-pairs-v1', JSON.stringify(game.progress)); } catch { /* ignore */ }
}

const scene = () => SCENES[game.sceneIndex];
const remaining = () => scene().diffs.length - game.found.size;

function elapsed(now = performance.now()) {
  if (game.screen === 'play') return game.elapsedBase + (now - game.startedAt) / 1000 + game.penalty;
  return game.elapsedBase + game.penalty;
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function startScene(index) {
  game.sceneIndex = index;
  game.found = new Map();
  game.mistakes = 0;
  game.hintsLeft = 3;
  game.hintsUsed = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.score = 0;
  game.penalty = 0;
  game.elapsedBase = 0;
  game.startedAt = performance.now();
  game.particles = [];
  game.missMarks = [];
  game.hint = null;
  game.reticle.on = false;
  game.message = `${scene().diffs.length} differences hide on this card. Good hunting!`;
  game.messageAt = performance.now();
  game.screen = 'play';
}

function burst(px, py, now) {
  const r = rng((now | 0) + px);
  for (const panel of PANELS) {
    for (let i = 0; i < 16; i++) {
      const a = r() * Math.PI * 2, sp = 40 + r() * 130;
      game.particles.push({
        x: panel.x + px, y: panel.y + py,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 46,
        born: now, life: 620 + r() * 380,
        col: [CORAL, GOLD, '#57a75e', '#4fa8c9', '#e86a9e'][i % 5],
        rad: 2.4 + r() * 3.4,
      });
    }
  }
}

function markFound(diff, now, silent = false) {
  game.found.set(diff.id, { at: silent ? now - 900 : now, order: game.found.size + 1 });
  game.combo += 1;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.score += 100 + Math.min(150, 25 * (game.combo - 1));
  game.message = `Found — ${diff.label}!`;
  game.messageAt = now;
  if (!silent) {
    burst(diff.x, diff.y, now);
    sfx.find(game.combo - 1);
  }
  if (remaining() === 0) finishScene(now);
}

function finishScene(now) {
  game.elapsedBase = elapsed(now);
  game.winBonus = Math.max(0, Math.round((scene().par - game.elapsedBase) * 5));
  game.score += game.winBonus;
  game.stars = 1
    + (game.elapsedBase <= scene().par ? 1 : 0)
    + (game.mistakes <= 2 && game.hintsUsed === 0 ? 1 : 0);
  const i = game.sceneIndex;
  game.progress.stars[i] = Math.max(game.progress.stars[i] || 0, game.stars);
  game.progress.best[i] = Math.max(game.progress.best[i] || 0, game.score);
  saveProgress();
  game.winAt = now;
  game.screen = 'win';
  sfx.win();
  for (const d of scene().diffs) burst(d.x, d.y, now + Math.random() * 120);
}

function guess(px, py) {
  if (game.screen !== 'play') return;
  const now = performance.now();
  const diffs = scene().diffs;
  let best = null, bestDist = Infinity;
  for (const d of diffs) {
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < bestDist) { bestDist = dist; best = d; }
  }
  if (best && bestDist <= best.r + 12) {
    if (game.found.has(best.id)) {
      game.message = 'That one is already ringed — keep looking.';
      game.messageAt = now;
      sfx.click();
      return;
    }
    markFound(best, now);
    return;
  }
  game.mistakes += 1;
  game.combo = 0;
  game.score = Math.max(0, game.score - 30);
  game.missMarks.push({ x: px, y: py, at: now });
  game.shakeUntil = now + 260;
  game.message = 'No difference there — the cards agree. (-30)';
  game.messageAt = now;
  sfx.miss();
}

function useHint() {
  if (game.screen !== 'play' || game.hintsLeft <= 0) return;
  const open = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!open.length) return;
  const diff = open[(Math.random() * open.length) | 0];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.penalty += 10;
  game.score = Math.max(0, game.score - 50);
  game.hint = { diff, until: performance.now() + 2400 };
  game.message = 'Hint ringed — it cost 10 seconds and 50 points.';
  game.messageAt = performance.now();
  sfx.hint();
}

function pauseToggle() {
  if (game.screen === 'play') {
    game.elapsedBase = elapsed();
    game.screen = 'pause';
  } else if (game.screen === 'pause') {
    game.startedAt = performance.now();
    game.screen = 'play';
  }
}

/* ---------------- rendering ---------------- */

function background(now) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#14425c');
  g.addColorStop(0.6, '#17536b');
  g.addColorStop(1, '#1d6e7e');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  const r = rng(2026);
  c.fillStyle = 'rgba(253,246,227,0.07)';
  for (let i = 0; i < 130; i++) {
    c.beginPath();
    c.arc(r() * W, r() * H, 1.4 + r() * 2.6, 0, Math.PI * 2);
    c.fill();
  }
  // stamp perforation frame around the whole board
  c.strokeStyle = 'rgba(253,246,227,0.35)';
  c.lineWidth = 3;
  c.setLineDash([2, 11]);
  c.lineCap = 'round';
  rr(c, 9, 9, W - 18, H - 18, 16);
  c.stroke();
  c.setLineDash([]);
}

function header(now) {
  text(c, 'POSTCARD PAIRS', 30, 34, 31, CREAM, 'left', 800);
  text(c, 'spot the difference · five illustrated cards', 31, 60, 14.5, '#bfe0ea', 'left', 600, 'Verdana, sans-serif');
  const sc = scene();
  text(c, `${sc.place} — ${sc.name}`, 31, 84, 16.5, GOLD, 'left', 700);

  // big remaining counter pill, centre
  const px = W / 2 - 168, py = 14, pw = 336, ph = 78;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.35)';
  c.shadowBlur = 14; c.shadowOffsetY = 4;
  rr(c, px, py, pw, ph, 39);
  c.fillStyle = remaining() === 0 ? '#57a75e' : CORAL;
  c.fill();
  c.restore();
  rr(c, px + 5, py + 5, pw - 10, ph - 10, 34);
  c.strokeStyle = 'rgba(255,255,255,0.65)';
  c.lineWidth = 2.4;
  c.setLineDash([7, 6]);
  c.stroke();
  c.setLineDash([]);
  const left = remaining();
  text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT TO FIND`, W / 2, py + 32, left === 0 ? 34 : 37, '#ffffff', 'center', 800, 'Verdana, sans-serif');
  text(c, `${game.found.size} of ${sc.diffs.length} differences ringed`, W / 2, py + 62, 15, 'rgba(255,255,255,0.92)', 'center', 600, 'Verdana, sans-serif');

  // score / time / combo, right
  text(c, `SCORE ${game.score}`, W - 30, 30, 25, CREAM, 'right', 800, 'Verdana, sans-serif');
  const t = elapsed(now);
  text(c, `TIME ${fmtTime(t)}  ·  PAR ${fmtTime(sc.par)}`, W - 30, 58, 16.5,
    t > sc.par ? '#ffb3ab' : '#bfe0ea', 'right', 700, 'Verdana, sans-serif');
  const comboTxt = game.combo >= 2 ? `COMBO x${game.combo}  ·  ` : '';
  text(c, `${comboTxt}MISSES ${game.mistakes}`, W - 30, 84, 15.5, GOLD, 'right', 700, 'Verdana, sans-serif');
}

function panelFrame(panel) {
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 20; c.shadowOffsetY = 7;
  rr(c, panel.x - 7, panel.y - 7, PANEL_W + 14, PANEL_H + 14, 14);
  c.fillStyle = '#fffdf4';
  c.fill();
  c.restore();
}
function panelTab(panel, label) {
  rr(c, panel.x + 12, panel.y + 10, 118, 26, 8);
  c.fillStyle = 'rgba(29,110,126,0.92)';
  c.fill();
  text(c, label, panel.x + 71, panel.y + 23.5, 14, '#ffffff', 'center', 800, 'Verdana, sans-serif');
}

function drawPanel(panel, variant, now) {
  c.save();
  rr(c, panel.x, panel.y, PANEL_W, PANEL_H, 8);
  c.clip();
  c.translate(panel.x, panel.y);
  scene().draw(c, variant);
  // found rings
  for (const d of scene().diffs) {
    const hit = game.found.get(d.id);
    if (!hit) continue;
    const age = Math.min(1, (now - hit.at) / 380);
    const ease = 1 - Math.pow(1 - age, 3);
    const rad = (d.r + 4) * (0.4 + 0.6 * ease) + Math.sin(age * Math.PI) * 7;
    c.beginPath(); c.arc(d.x, d.y, rad, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 10; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, rad, 0, Math.PI * 2);
    c.strokeStyle = CORAL; c.lineWidth = 5.5; c.stroke();
    const bx = d.x + rad * 0.72, by = d.y - rad * 0.72;
    circle(c, bx, by, 12.5, CORAL);
    c.strokeStyle = '#fff'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(bx, by, 12.5, 0, Math.PI * 2); c.stroke();
    text(c, String(hit.order), bx, by + 0.5, 14, '#fff', 'center', 800, 'Verdana, sans-serif');
  }
  // hint pulse
  if (game.hint && now < game.hint.until && game.screen === 'play') {
    const d = game.hint.diff;
    const phase = ((now / 620) % 1);
    for (const off of [0, 0.5]) {
      const p = (phase + off) % 1;
      c.beginPath(); c.arc(d.x, d.y, 14 + p * (d.r + 30), 0, Math.PI * 2);
      c.strokeStyle = `rgba(242,176,77,${0.95 * (1 - p)})`;
      c.lineWidth = 5;
      c.stroke();
    }
    circle(c, d.x, d.y, 5, GOLD);
  }
  // miss marks
  game.missMarks = game.missMarks.filter((m) => now - m.at < 750);
  for (const m of game.missMarks) {
    const a = 1 - (now - m.at) / 750;
    c.strokeStyle = `rgba(60,60,70,${0.85 * a})`;
    c.lineWidth = 5; c.lineCap = 'round';
    line(c, m.x - 11, m.y - 11, m.x + 11, m.y + 11, `rgba(60,60,70,${0.85 * a})`, 5);
    line(c, m.x + 11, m.y - 11, m.x - 11, m.y + 11, `rgba(60,60,70,${0.85 * a})`, 5);
  }
  // keyboard reticle
  if (game.reticle.on && game.screen === 'play') {
    const { x, y } = game.reticle;
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2);
    c.strokeStyle = INK; c.lineWidth = 2.6; c.setLineDash([6, 5]); c.stroke(); c.setLineDash([]);
    circle(c, x, y, 3, CORAL);
  }
  c.restore();
}

function button(x, y, w, h, label, action, opts = {}) {
  const hover = game.mouse.x >= x && game.mouse.x <= x + w && game.mouse.y >= y && game.mouse.y <= y + h;
  const disabled = !!opts.disabled;
  rr(c, x, y, w, h, h / 2);
  c.fillStyle = disabled ? 'rgba(253,246,227,0.16)'
    : opts.primary ? (hover ? '#ff7268' : CORAL)
      : opts.dark ? (hover ? '#2a8598' : TEAL)
        : hover ? 'rgba(253,246,227,0.32)' : 'rgba(253,246,227,0.20)';
  c.fill();
  c.strokeStyle = disabled ? 'rgba(253,246,227,0.25)' : 'rgba(253,246,227,0.65)';
  c.lineWidth = 2;
  c.stroke();
  text(c, label, x + w / 2, y + h / 2 + 0.5, opts.size || 16.5,
    disabled ? 'rgba(253,246,227,0.45)' : '#ffffff', 'center', 800, 'Verdana, sans-serif');
  if (!disabled) game.buttons.push({ x, y, w, h, action });
}

function footer(now) {
  const y = 622;
  button(24, y, 150, 46, `HINT (${game.hintsLeft})`, useHint, { disabled: game.hintsLeft <= 0 || game.screen !== 'play' });
  button(186, y, 118, 46, game.screen === 'pause' ? 'RESUME' : 'PAUSE', pauseToggle,
    { disabled: game.screen !== 'play' && game.screen !== 'pause' });
  button(316, y, 132, 46, 'RESTART', () => startScene(game.sceneIndex));
  button(460, y, 104, 46, 'MENU', () => { game.screen = 'menu'; });
  button(576, y, 118, 46, sfx.muted ? 'SOUND OFF' : 'SOUND ON', () => sfx.toggleMute(), { size: 14.5 });

  // par-time pressure bar
  const bx = 24, by = 684, bw = 670;
  rr(c, bx, by, bw, 14, 7);
  c.fillStyle = 'rgba(253,246,227,0.22)';
  c.fill();
  const frac = Math.min(1, elapsed(now) / scene().par);
  if (frac > 0) {
    rr(c, bx, by, Math.max(14, bw * frac), 14, 7);
    c.fillStyle = frac < 0.65 ? '#57a75e' : frac < 0.9 ? GOLD : CORAL;
    c.fill();
  }
  text(c, 'beat the par time for a bonus', bx + bw + 14, by + 7, 13.5, '#bfe0ea', 'left', 600, 'Verdana, sans-serif');

  // message + found pips, right block
  const fresh = now - game.messageAt < 2600;
  text(c, game.message, W - 28, 638, 17, fresh ? GOLD : CREAM, 'right', 700);
  const diffs = scene().diffs;
  const pipR = 13, gap = 34;
  const startX = W - 28 - (diffs.length - 1) * gap;
  diffs.forEach((d, i) => {
    const x = startX + i * gap, y2 = 676;
    const hit = game.found.get(d.id);
    circle(c, x, y2, pipR, hit ? CORAL : 'rgba(253,246,227,0.18)');
    c.strokeStyle = 'rgba(253,246,227,0.7)'; c.lineWidth = 2;
    c.beginPath(); c.arc(x, y2, pipR, 0, Math.PI * 2); c.stroke();
    text(c, hit ? String(hit.order) : '?', x, y2 + 0.5, 14, '#fff', 'center', 800, 'Verdana, sans-serif');
  });
}

function particles(now) {
  game.particles = game.particles.filter((p) => now - p.born < p.life);
  for (const p of game.particles) {
    const t = (now - p.born) / 1000;
    const a = 1 - (now - p.born) / p.life;
    c.globalAlpha = Math.max(0, a);
    circle(c, p.x + p.vx * t, p.y + p.vy * t + 150 * t * t, p.rad, p.col);
    c.globalAlpha = 1;
  }
}

function starPath(x, y, rad, filled) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const r = i % 2 ? rad * 0.45 : rad;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath();
  c.fillStyle = filled ? GOLD : 'rgba(23,58,77,0.18)';
  c.fill();
  c.strokeStyle = filled ? '#c98a2e' : 'rgba(23,58,77,0.35)';
  c.lineWidth = 2.4;
  c.stroke();
}

function menuScreen(now) {
  text(c, 'POSTCARD PAIRS', W / 2, 74, 58, CREAM, 'center', 800);
  text(c, 'Two postcards arrive from every trip — and somebody has retouched one of them.',
    W / 2, 118, 19, '#d7eef5', 'center', 600, 'Verdana, sans-serif');
  text(c, 'Ring every difference before the par time runs out. Pick a card:',
    W / 2, 146, 17, GOLD, 'center', 700, 'Verdana, sans-serif');

  const cardW = 228, cardH = 330, gap = 18;
  const totalW = SCENES.length * cardW + (SCENES.length - 1) * gap;
  SCENES.forEach((sc, i) => {
    const x = (W - totalW) / 2 + i * (cardW + gap), y = 186;
    const hover = game.mouse.x >= x && game.mouse.x <= x + cardW && game.mouse.y >= y && game.mouse.y <= y + cardH;
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.4)';
    c.shadowBlur = hover ? 26 : 14; c.shadowOffsetY = hover ? 10 : 5;
    rr(c, x, y - (hover ? 6 : 0), cardW, cardH, 14);
    c.fillStyle = '#fffdf4';
    c.fill();
    c.restore();
    const top = y - (hover ? 6 : 0);
    c.save();
    rr(c, x + 9, top + 9, cardW - 18, 171, 8);
    c.clip();
    c.translate(x + 9, top + 9);
    c.scale((cardW - 18) / PANEL_W, 171 / PANEL_H);
    sc.draw(c, new Set());
    c.restore();
    text(c, sc.place, x + cardW / 2, top + 202, 13.5, TEAL, 'center', 800, 'Verdana, sans-serif');
    text(c, sc.name, x + cardW / 2, top + 228, 19.5, INK, 'center', 800);
    text(c, `${sc.diffs.length} differences · par ${fmtTime(sc.par)}`, x + cardW / 2, top + 254, 14.5, '#5a7a8a', 'center', 600, 'Verdana, sans-serif');
    for (let s = 0; s < 3; s++) starPath(x + cardW / 2 - 34 + s * 34, top + 288, 14, (game.progress.stars[i] || 0) > s);
    if (game.progress.best[i]) {
      text(c, `best ${game.progress.best[i]}`, x + cardW / 2, top + 314, 13.5, '#8aa4b2', 'center', 700, 'Verdana, sans-serif');
    }
    game.buttons.push({ x, y: top, w: cardW, h: cardH, action: () => startScene(i) });
  });

  text(c, 'Mouse: click either card to ring a difference   ·   Keys: arrows + Enter, H hint, R restart, P pause, 1–5 choose card',
    W / 2, 566, 16, '#d7eef5', 'center', 600, 'Verdana, sans-serif');
  text(c, 'Wrong guesses cost 30 points. Hints cost 50 points and 10 seconds. Fast finishes earn a time bonus.',
    W / 2, 596, 15, '#9fc6d4', 'center', 600, 'Verdana, sans-serif');
  void now;
}

function overlayCard(w, h) {
  c.fillStyle = 'rgba(10,34,48,0.55)';
  c.fillRect(0, 0, W, H);
  const x = (W - w) / 2, y = (H - h) / 2;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.5)';
  c.shadowBlur = 34; c.shadowOffsetY = 12;
  rr(c, x, y, w, h, 22);
  c.fillStyle = '#fffdf4';
  c.fill();
  c.restore();
  rr(c, x + 8, y + 8, w - 16, h - 16, 16);
  c.strokeStyle = 'rgba(29,110,126,0.45)';
  c.lineWidth = 2.4;
  c.setLineDash([8, 6]);
  c.stroke();
  c.setLineDash([]);
  return { x, y };
}

function winScreen(now) {
  const { x, y } = overlayCard(640, 544);
  const cx = W / 2;
  text(c, 'POSTCARD COMPLETE!', cx, y + 54, 38, INK, 'center', 800);
  text(c, `${scene().name} — every difference ringed`, cx, y + 90, 17.5, TEAL, 'center', 700, 'Verdana, sans-serif');
  const pop = Math.min(1, (now - game.winAt) / 700);
  for (let s = 0; s < 3; s++) {
    const local = Math.max(0, Math.min(1, pop * 1.6 - s * 0.3));
    starPath(cx - 76 + s * 76, y + 148, 30 * (0.5 + 0.5 * local) + (s === 1 ? 6 : 0), game.stars > s);
  }
  const stats = [
    ['Time', `${fmtTime(game.elapsedBase)}  (par ${fmtTime(scene().par)})`],
    ['Score', `${game.score}${game.winBonus ? `  incl. +${game.winBonus} time bonus` : ''}`],
    ['Best combo', `x${game.bestCombo}`],
    ['Misses / hints', `${game.mistakes} / ${game.hintsUsed}`],
  ];
  stats.forEach(([k, val], i) => {
    const sy = y + 206 + i * 36;
    text(c, k, cx - 190, sy, 17, '#5a7a8a', 'left', 700, 'Verdana, sans-serif');
    text(c, val, cx + 190, sy, 18, INK, 'right', 800, 'Verdana, sans-serif');
    if (i < stats.length - 1) line(c, cx - 190, sy + 18, cx + 190, sy + 18, 'rgba(23,58,77,0.14)', 1.6);
  });
  text(c, 'What was retouched:', cx, y + 366, 15, TEAL, 'center', 800, 'Verdana, sans-serif');
  const labels = scene().diffs.map((d) => d.label);
  labels.forEach((label, i) => {
    const col = i % 2, row = (i / 2) | 0;
    text(c, `• ${label}`, x + 52 + col * 292, y + 390 + row * 21, 13.5, '#41606f', 'left', 600, 'Verdana, sans-serif');
  });
  const by = y + 544 - 66;
  const last = game.sceneIndex >= SCENES.length - 1;
  button(cx - 262, by, 218, 50, last ? 'BACK TO MENU' : 'NEXT POSTCARD ▸',
    () => (last ? (game.screen = 'menu') : startScene(game.sceneIndex + 1)),
    { primary: true, size: 17 });
  button(cx - 28, by, 140, 50, 'REPLAY', () => startScene(game.sceneIndex), { dark: true });
  button(cx + 128, by, 134, 50, 'MENU', () => { game.screen = 'menu'; }, { dark: true });
}

function pauseScreen() {
  const { y } = overlayCard(460, 300);
  text(c, 'PAUSED', W / 2, y + 72, 42, INK, 'center', 800);
  text(c, 'The postcards are waiting, face down.', W / 2, y + 118, 16.5, TEAL, 'center', 600, 'Verdana, sans-serif');
  button(W / 2 - 190, y + 158, 180, 50, 'RESUME', pauseToggle, { primary: true });
  button(W / 2 + 10, y + 158, 180, 50, 'MENU', () => { game.screen = 'menu'; }, { dark: true });
  text(c, 'P or Esc to resume', W / 2, y + 248, 14.5, '#8aa4b2', 'center', 600, 'Verdana, sans-serif');
}

function frame(now) {
  game.buttons = [];
  c.save();
  if (now < game.shakeUntil) {
    const k = (game.shakeUntil - now) / 260;
    c.translate(Math.sin(now / 16) * 5 * k, Math.cos(now / 13) * 3 * k);
  }
  background(now);
  if (game.screen === 'menu') {
    menuScreen(now);
  } else {
    header(now);
    panelFrame(PANELS[0]);
    panelFrame(PANELS[1]);
    drawPanel(PANELS[0], new Set(), now);
    drawPanel(PANELS[1], new Set(scene().diffs.map((d) => d.id)), now);
    panelTab(PANELS[0], 'ORIGINAL');
    panelTab(PANELS[1], 'RETOUCHED');
    footer(now);
    particles(now);
    if (game.screen === 'pause') pauseScreen();
    if (game.screen === 'win') winScreen(now);
  }
  c.restore();
  requestAnimationFrame(frame);
}

/* ---------------- input ---------------- */

function toGame(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) / rect.width * W,
    y: (ev.clientY - rect.top) / rect.height * H,
  };
}

canvas.addEventListener('pointermove', (ev) => { game.mouse = toGame(ev); });
canvas.addEventListener('pointerdown', (ev) => {
  const p = toGame(ev);
  game.mouse = p;
  for (let i = game.buttons.length - 1; i >= 0; i--) {
    const b = game.buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      sfx.click();
      b.action();
      return;
    }
  }
  if (game.screen === 'play') {
    for (const panel of PANELS) {
      const px = p.x - panel.x, py = p.y - panel.y;
      if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) {
        game.reticle.x = px; game.reticle.y = py;
        guess(px, py);
        return;
      }
    }
  }
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key;
  if (k >= '1' && k <= '5') { startScene(Number(k) - 1); return; }
  switch (k) {
    case 'ArrowLeft': case 'ArrowRight': case 'ArrowUp': case 'ArrowDown': {
      ev.preventDefault();
      if (game.screen !== 'play') return;
      const step = ev.shiftKey ? 42 : 15;
      game.reticle.on = true;
      if (k === 'ArrowLeft') game.reticle.x -= step;
      if (k === 'ArrowRight') game.reticle.x += step;
      if (k === 'ArrowUp') game.reticle.y -= step;
      if (k === 'ArrowDown') game.reticle.y += step;
      game.reticle.x = Math.max(8, Math.min(PANEL_W - 8, game.reticle.x));
      game.reticle.y = Math.max(8, Math.min(PANEL_H - 8, game.reticle.y));
      break;
    }
    case 'Enter': case ' ':
      ev.preventDefault();
      if (game.screen === 'menu') startScene(0);
      else if (game.screen === 'win') {
        if (game.sceneIndex < SCENES.length - 1) startScene(game.sceneIndex + 1);
        else game.screen = 'menu';
      } else if (game.screen === 'play') {
        game.reticle.on = true;
        guess(game.reticle.x, game.reticle.y);
      }
      break;
    case 'h': case 'H': useHint(); break;
    case 'r': case 'R': if (game.screen !== 'menu') startScene(game.sceneIndex); break;
    case 'p': case 'P': case 'Escape': pauseToggle(); break;
    case 'm': case 'M': game.screen = 'menu'; break;
    case 'n': case 'N':
      if (game.screen === 'win' && game.sceneIndex < SCENES.length - 1) startScene(game.sceneIndex + 1);
      break;
    case 's': case 'S': sfx.toggleMute(); break;
    default: break;
  }
});

/* Showcase mode for screenshots and demos: ?demo=<scene 1-5>,<found>,<seconds>[,win]
   e.g. ?demo=1,4,37 opens card 1 with four differences already ringed. */
function applyDemo() {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  const [sceneNo, foundNo, seconds, mode] = (q.get('demo') || '').split(',');
  const idx = Math.max(0, Math.min(SCENES.length - 1, (parseInt(sceneNo, 10) || 1) - 1));
  startScene(idx);
  const now = performance.now();
  const n = Math.max(0, Math.min(scene().diffs.length, parseInt(foundNo, 10) || 0));
  for (let i = 0; i < n; i++) {
    if (i === n - 1 && mode !== 'win' && n === scene().diffs.length) break;
    markFound(scene().diffs[i], now, true);
  }
  const secs = parseFloat(seconds) || 0;
  if (game.screen === 'win') {
    // Re-derive bonus and stars from the staged time, not the instant finish.
    game.score -= game.winBonus;
    game.elapsedBase = secs;
    game.winBonus = Math.max(0, Math.round((scene().par - secs) * 5));
    game.score += game.winBonus;
    game.stars = 1 + (secs <= scene().par ? 1 : 0) + 1;
    game.winAt = now - 1200;
  } else {
    game.elapsedBase = secs;
    game.startedAt = now;
  }
  game.message = remaining() > 0
    ? `${remaining()} more to find on this card.`
    : game.message;
}

applyDemo();
requestAnimationFrame(frame);
