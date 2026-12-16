// Shared drawing helpers for Postcard Pairs. Every scene is painted with
// these small primitives so the two panels of a pair stay pixel-identical
// except for the deliberate differences a scene asks for.

/** Deterministic RNG so scattered props land in the same place on both panels. */
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function circle(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, color, w = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke();
}

export function vgrad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

export function text(c, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  c.fillStyle = color;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function cloud(c, x, y, s, color = 'rgba(255,255,255,0.92)') {
  c.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 22], [-24, 6, 16], [24, 6, 17], [-8, -9, 15], [12, -7, 14]]) {
    c.beginPath();
    c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    c.fill();
  }
  c.fillRect(x - 34 * s, y, 68 * s, 12 * s);
}

export function sun(c, x, y, r, color = '#ffd94d') {
  const g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,220,110,0.55)');
  g.addColorStop(1, 'rgba(255,220,110,0)');
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r * 2.6, 0, Math.PI * 2); c.fill();
  circle(c, x, y, r, color);
  circle(c, x, y, r * 0.82, '#ffe98a');
}

export function tree(c, x, y, s, leaf = '#3e8e4f', trunk = '#7a4a2b') {
  c.fillStyle = trunk;
  c.fillRect(x - 4 * s, y - 34 * s, 8 * s, 34 * s);
  for (const [dx, dy, r, col] of [[0, -62, 30, leaf], [-24, -44, 21, leaf], [24, -44, 21, leaf], [0, -46, 24, shade(leaf, 18)]]) {
    circle(c, x + dx * s, y + dy * s, r * s, col);
  }
}

export function pine(c, x, y, s, color = '#2c6e57') {
  c.fillStyle = '#6b4226';
  c.fillRect(x - 3.5 * s, y - 16 * s, 7 * s, 16 * s);
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (86 - i * 24) * s, bot = y - (34 - i * 20) * s;
    poly(c, [[x - w / 2, bot], [x + w / 2, bot], [x, top]], i === 1 ? shade(color, 14) : color);
  }
}

/** Lighten (amt>0) or darken a #rrggbb colour. */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v) => Math.max(0, Math.min(255, v));
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return `rgb(${r},${g},${b})`;
}

/** A little postcard person: head, body, legs; optional hat and bag. */
export function person(c, x, y, s, o = {}) {
  const skin = o.skin || '#f2c49b', top = o.top || '#c9503c', pants = o.pants || '#33526e';
  line(c, x, y - 26 * s, x - 7 * s, y, pants, 6 * s);
  line(c, x, y - 26 * s, x + 7 * s, y, pants, 6 * s);
  rr(c, x - 9 * s, y - 52 * s, 18 * s, 30 * s, 7 * s);
  c.fillStyle = top; c.fill();
  line(c, x - 8 * s, y - 46 * s, x - 15 * s, y - 28 * s, top, 5.5 * s);
  line(c, x + 8 * s, y - 46 * s, x + (o.armUp ? 16 : 15) * s, y - (o.armUp ? 58 : 28) * s, top, 5.5 * s);
  circle(c, x, y - 62 * s, 9.5 * s, skin);
  if (o.hair) { c.beginPath(); c.arc(x, y - 64 * s, 9.5 * s, Math.PI, Math.PI * 2); c.fillStyle = o.hair; c.fill(); }
  if (o.hat) {
    ellipse(c, x, y - 69 * s, 14 * s, 3.6 * s, o.hat);
    rr(c, x - 8 * s, y - 80 * s, 16 * s, 11 * s, 3 * s);
    c.fillStyle = o.hat; c.fill();
  }
  if (o.bag) {
    rr(c, x + 12 * s, y - 30 * s, 13 * s, 15 * s, 3 * s);
    c.fillStyle = o.bag; c.fill();
    line(c, x + 15 * s, y - 30 * s, x + 18 * s, y - 38 * s, shade('#8a8a8a', 0), 2 * s);
  }
  circle(c, x - 3.2 * s, y - 62 * s, 1.3 * s, '#333');
  circle(c, x + 3.2 * s, y - 62 * s, 1.3 * s, '#333');
}

export function lamp(c, x, y, s, lit = true, post = '#2e3a45') {
  c.fillStyle = post;
  c.fillRect(x - 2.5 * s, y - 78 * s, 5 * s, 78 * s);
  c.fillRect(x - 9 * s, y - 6 * s, 18 * s, 6 * s);
  if (lit) {
    const g = c.createRadialGradient(x, y - 88 * s, 2, x, y - 88 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,214,110,0.75)');
    g.addColorStop(1, 'rgba(255,214,110,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(x, y - 88 * s, 34 * s, 0, Math.PI * 2); c.fill();
  }
  rr(c, x - 8 * s, y - 100 * s, 16 * s, 22 * s, 4 * s);
  c.fillStyle = lit ? '#ffe29a' : '#9fb4c0'; c.fill();
  c.strokeStyle = post; c.lineWidth = 2.4 * s; c.stroke();
  poly(c, [[x - 11 * s, y - 100 * s], [x + 11 * s, y - 100 * s], [x, y - 112 * s]], post);
}

export function sign(c, x, y, w, h, label, bg = '#fff6e0', fg = '#5a3a1e', size = 17) {
  rr(c, x - w / 2, y - h / 2, w, h, 5);
  c.fillStyle = bg; c.fill();
  c.strokeStyle = shade('#8a6a45', 0); c.lineWidth = 2.5; c.stroke();
  text(c, label, x, y + 1, size, fg);
}

export function awning(c, x, y, w, h, colA, colB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? colB : colA;
    c.beginPath();
    c.moveTo(x + i * sw, y);
    c.lineTo(x + (i + 1) * sw, y);
    c.lineTo(x + (i + 1) * sw + 5, y + h);
    c.lineTo(x + i * sw + 5, y + h);
    c.closePath(); c.fill();
    c.beginPath();
    c.arc(x + i * sw + sw / 2 + 5, y + h, sw / 2, 0, Math.PI);
    c.fill();
  }
}

export function bunting(c, x1, y1, x2, y2, sag, colors, flags = 9, skip = -1, recolor = -1, recolorTo = '#fff') {
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.strokeStyle = 'rgba(60,45,30,0.65)';
  c.lineWidth = 2;
  c.stroke();
  for (let i = 0; i < flags; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / flags;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    poly(c, [[px - 9, py], [px + 9, py], [px, py + 20]], i === recolor ? recolorTo : colors[i % colors.length]);
  }
}

export function flowers(c, seed, x, y, w, h, n, colors) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const fx = x + r() * w, fy = y + r() * h, col = colors[(r() * colors.length) | 0];
    line(c, fx, fy, fx, fy - 7, '#3e8e4f', 1.6);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(c, fx + Math.cos(a) * 3.4, fy - 9 + Math.sin(a) * 3.4, 2.8, col);
    }
    circle(c, fx, fy - 9, 2.2, '#ffd94d');
  }
}

export function grassTufts(c, seed, x, y, w, h, n, color = '#4d9a55') {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const gx = x + r() * w, gy = y + r() * h;
    for (const dx of [-4, 0, 4]) line(c, gx, gy, gx + dx, gy - 9 - r() * 5, color, 1.7);
  }
}

export function cobbles(c, seed, x, y, w, h, n, color = 'rgba(90,75,60,0.28)') {
  const r = rng(seed);
  c.strokeStyle = color;
  c.lineWidth = 1.6;
  for (let i = 0; i < n; i++) {
    c.beginPath();
    c.ellipse(x + r() * w, y + r() * h, 9 + r() * 13, 4.5 + r() * 4, 0, 0, Math.PI * 2);
    c.stroke();
  }
}

export function bird(c, x, y, s, color = '#33526e') {
  c.beginPath();
  c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = color;
  c.lineWidth = 2.2 * s;
  c.lineCap = 'round';
  c.stroke();
}

export function cat(c, x, y, s, color = '#3c3c46') {
  ellipse(c, x, y - 8 * s, 15 * s, 9 * s, color);
  circle(c, x + 14 * s, y - 15 * s, 8 * s, color);
  poly(c, [[x + 8 * s, y - 20 * s], [x + 11 * s, y - 29 * s], [x + 14 * s, y - 20 * s]], color);
  poly(c, [[x + 15 * s, y - 20 * s], [x + 19 * s, y - 29 * s], [x + 21 * s, y - 19 * s]], color);
  c.beginPath();
  c.arc(x - 16 * s, y - 12 * s, 9 * s, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = color; c.lineWidth = 3.4 * s; c.lineCap = 'round'; c.stroke();
  circle(c, x + 16.5 * s, y - 15 * s, 1.4 * s, '#ffd94d');
}

export function clockFace(c, x, y, r, hour, minute) {
  circle(c, x, y, r, '#fffaf0');
  c.strokeStyle = '#4a3826'; c.lineWidth = 3.4;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(c, x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82,
      x + Math.sin(a) * r * 0.93, y - Math.cos(a) * r * 0.93, '#4a3826', i % 3 ? 1.6 : 2.8);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = minute / 60 * Math.PI * 2;
  line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, '#333', 4);
  line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, '#333', 2.8);
  circle(c, x, y, 3.4, '#c9503c');
}

export function balloon(c, x, y, s, color) {
  ellipse(c, x, y, 15 * s, 18 * s, color);
  ellipse(c, x - 5 * s, y - 6 * s, 4.5 * s, 7 * s, 'rgba(255,255,255,0.45)', -0.4);
  poly(c, [[x - 3 * s, y + 17 * s], [x + 3 * s, y + 17 * s], [x, y + 22 * s]], shade(color.startsWith('#') ? color : '#c9503c', -25));
  c.beginPath();
  c.moveTo(x, y + 22 * s);
  c.quadraticCurveTo(x + 6 * s, y + 38 * s, x, y + 54 * s);
  c.strokeStyle = 'rgba(70,55,40,0.7)'; c.lineWidth = 1.6; c.stroke();
}

export function crate(c, x, y, w, h, fill) {
  rr(c, x, y, w, h, 3);
  c.fillStyle = '#a9743f'; c.fill();
  c.strokeStyle = '#7d5327'; c.lineWidth = 2; c.stroke();
  line(c, x, y + h / 2, x + w, y + h / 2, '#7d5327', 2);
  if (fill) {
    const r = rng(x * 7 + y);
    for (let i = 0; i < 7; i++) circle(c, x + 9 + i * (w - 18) / 6, y - 3 + (r() - 0.5) * 4, 6.5, fill);
  }
}
