/*
 * The home page's background film, drawn entirely in code (no footage, no third-party art): light-painted brush
 * strokes find their way across a dark canvas, settle into the shapes of a poster, become the lines of a house, then
 * drift apart as light. Every movement repeats exactly once per loop, so the last frame runs into the first.
 *
 * `draw(ctx, frame)` paints one frame on a 1920 × 1080 design (any canvas size: it scales); `make()` renders every
 * frame, encodes H.264 with WebCodecs and writes an MP4 with the studio's own MP4 writer. tools/film/make.mjs runs it
 * in Chrome. Copyright Geeth LLC.
 */
import { Mp4Writer } from './mp4-writer.js';

export const W = 1920, H = 1080, FPS = 30, SECONDS = 24, FRAMES = FPS * SECONDS;
const TAU = Math.PI * 2;

// ---- Small tools
function seeded(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const smoother = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
/** How far an element that lives from `start` for `span` (both in loops) is through its life at loop time `p`, or -1. */
const life = (p, start, span) => { const d = (((p - start) % 1) + 1) % 1; return d < span ? d / span : -1; };
/** Rises over the first `a`, holds, falls over the last `a` of a life. */
const envelope = (x, a = 0.2) => (x < 0 ? 0 : Math.min(ease(x / a), ease((1 - x) / a)));

const INK = ['#ff7a59', '#ffc65c', '#4fd1c5', '#8f84ff', '#ff8fb8', '#f6efe4', '#6ec3ff'];

/** A smooth direction field, built from waves so it needs no noise tables. */
function field(x, y, k) {
  return (
    Math.sin(x * 0.0021 + k * 1.3) * 1.4 +
    Math.cos(y * 0.0027 - k * 0.7) * 1.1 +
    Math.sin((x + y) * 0.0013 + k * 2.1) * 0.9 +
    Math.cos((x - y) * 0.0031 + k) * 0.5
  );
}

// ---- What is in the film, made once
const rnd = seeded(20261229);
const COUNT = 34;
const strokes = Array.from({ length: COUNT }, (_, i) => {
  const k = rnd() * 6;
  let x = rnd() * W * 1.1 - W * 0.05, y = rnd() * H * 1.1 - H * 0.05;
  const path = [];
  const step = 9, n = 150 + Math.floor(rnd() * 110);
  for (let j = 0; j < n; j++) {
    path.push([x, y]);
    const a = field(x, y, k);
    x += Math.cos(a) * step; y += Math.sin(a) * step;
  }
  return {
    path,
    color: INK[i % INK.length],
    width: 4 + rnd() * 15,
    // Strokes belong to the first half of the loop and its last moments, so they meet across the seam.
    start: (i / COUNT) * 0.5 - 0.14 + rnd() * 0.04,
    span: 0.22 + rnd() * 0.1,
  };
});
const blooms = Array.from({ length: 9 }, (_, i) => ({
  x: W * (0.25 + rnd() * 0.7), y: H * (0.15 + rnd() * 0.75), r: 260 + rnd() * 420,
  color: INK[(i * 3) % INK.length], start: 0.12 + (i / 9) * 0.5, span: 0.3 + rnd() * 0.12,
}));
const motes = Array.from({ length: 520 }, () => ({
  x: rnd() * W, y: rnd() * H, size: 0.6 + rnd() * 2.4, speed: 1 + Math.floor(rnd() * 3),
  sway: 20 + rnd() * 70, phase: rnd() * TAU, color: INK[Math.floor(rnd() * INK.length)],
}));

// The poster: circles, an arc, a triangle and a grid of dots, drawn on as lines.
const poster = [
  { kind: 'circle', x: 1290, y: 470, r: 250, color: '#ffc65c', start: 0.3, span: 0.3, width: 3 },
  { kind: 'circle', x: 1470, y: 640, r: 140, color: '#ff7a59', start: 0.33, span: 0.28, width: 3 },
  { kind: 'arc', x: 1150, y: 700, r: 330, a0: Math.PI * 1.05, a1: Math.PI * 1.95, color: '#4fd1c5', start: 0.35, span: 0.27, width: 2 },
  { kind: 'poly', points: [[1000, 820], [1240, 380], [1480, 820]], color: '#8f84ff', start: 0.37, span: 0.25, width: 2 },
];

// The house: a two-storey gable front in perspective, with its plan below.
const houseLines = [
  // ground and walls
  [[880, 880], [1760, 880]],
  [[1000, 880], [1000, 560]], [[1460, 880], [1460, 560]], [[1460, 560], [1640, 620]], [[1640, 620], [1640, 860]], [[1460, 880], [1640, 860]],
  // roof
  [[960, 575], [1230, 360]], [[1230, 360], [1500, 575]], [[1230, 360], [1420, 410]], [[1420, 410], [1680, 625]], [[1500, 575], [1680, 625]],
  [[960, 575], [1500, 575]],
  // windows and door
  [[1060, 640], [1170, 640]], [[1170, 640], [1170, 740]], [[1170, 740], [1060, 740]], [[1060, 740], [1060, 640]],
  [[1290, 640], [1400, 640]], [[1400, 640], [1400, 740]], [[1400, 740], [1290, 740]], [[1290, 740], [1290, 640]],
  [[1195, 880], [1195, 770]], [[1195, 770], [1265, 770]], [[1265, 770], [1265, 880]],
  [[1200, 470], [1260, 470]], [[1260, 470], [1260, 530]], [[1260, 530], [1200, 530]], [[1200, 530], [1200, 470]],
  [[1500, 650], [1600, 680]], [[1600, 680], [1600, 760]], [[1600, 760], [1500, 740]], [[1500, 740], [1500, 650]],
];

// Film grain, made once and moved about each frame; the layer the strokes are drawn on.
let grain = null, layer = null;
function makeGrain() {
  const g = new OffscreenCanvas(512, 512);
  const c = g.getContext('2d');
  const img = c.createImageData(512, 512);
  const r = seeded(7);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(r() * 255);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  c.putImageData(img, 0, 0);
  return g;
}

// ---- One frame
function drawStroke(ctx, s, x) {
  const grow = Math.min(1, x / 0.55), fade = x < 0.7 ? 1 : 1 - ease((x - 0.7) / 0.3);
  const head = Math.floor(grow * (s.path.length - 1));
  const tail = Math.floor(Math.max(0, (x - 0.45) / 0.55) * (s.path.length - 1));
  if (head - tail < 2) return;
  // Solid on a layer of its own, so the overlaps of its pieces never show; it thins away rather than fading.
  ctx.strokeStyle = s.color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = 1;
  const piece = 6;
  for (let j = tail; j < head; j += piece) {
    const u = (j + piece / 2 - tail) / (head - tail);
    const taper = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.7;
    ctx.lineWidth = Math.max(0.5, s.width * (0.15 + 0.85 * taper) * fade);
    ctx.beginPath();
    ctx.moveTo(s.path[j][0], s.path[j][1]);
    for (let k = j + 1; k <= Math.min(head, j + piece); k++) ctx.lineTo(s.path[k][0], s.path[k][1]);
    ctx.stroke();
  }
}

function drawShape(ctx, s, x) {
  const on = smoother(Math.min(1, x / 0.45)), a = envelope(x, 0.18);
  if (a <= 0) return;
  ctx.globalAlpha = 0.9 * a;
  ctx.strokeStyle = s.color;
  ctx.lineWidth = s.width;
  ctx.beginPath();
  if (s.kind === 'circle') ctx.arc(s.x, s.y, s.r, -Math.PI / 2, -Math.PI / 2 + TAU * on);
  else if (s.kind === 'arc') ctx.arc(s.x, s.y, s.r, s.a0, s.a0 + (s.a1 - s.a0) * on);
  else {
    const pts = [...s.points, s.points[0]];
    const total = pts.length - 1, upto = on * total;
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= total && i - 1 < upto; i++) {
      const f = Math.min(1, upto - (i - 1));
      ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f);
    }
  }
  ctx.stroke();
}

export function draw(ctx, frame) {
  const p = (frame % FRAMES) / FRAMES;
  const scale = ctx.canvas.width / W;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;

  // A deep, slowly breathing dark.
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0b0a12');
  bg.addColorStop(1, '#151021');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(1300 + Math.sin(p * TAU) * 160, 420 + Math.cos(p * TAU) * 90, 0, 1300, 420, 1100);
  glow.addColorStop(0, 'rgba(255, 140, 90, 0.16)');
  glow.addColorStop(0.5, 'rgba(120, 90, 255, 0.07)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // The camera drifts and breathes, and is back where it began at the end of the loop.
  const zoom = 1.04 + Math.sin(p * TAU) * 0.025;
  ctx.translate(W / 2 + Math.sin(p * TAU) * 30, H / 2 + Math.sin(p * TAU * 2) * 14);
  ctx.scale(zoom, zoom);
  ctx.rotate(Math.sin(p * TAU) * 0.012);
  ctx.translate(-W / 2, -H / 2);

  // Light: colour washes bloom like paint in water.
  ctx.globalCompositeOperation = 'lighter';
  for (const b of blooms) {
    const x = life(p, b.start, b.span);
    if (x < 0) continue;
    const r = b.r * (0.55 + 0.45 * ease(x));
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
    g.addColorStop(0, b.color + '30');
    g.addColorStop(0.6, b.color + '12');
    g.addColorStop(1, b.color + '00');
    ctx.globalAlpha = envelope(x, 0.3);
    ctx.fillStyle = g;
    ctx.fillRect(b.x - r, b.y - r, r * 2, r * 2);
  }

  // Brush strokes of light: drawn on a layer, laid down twice - blurred for the glow, then sharp.
  layer ||= new OffscreenCanvas(ctx.canvas.width, ctx.canvas.height);
  if (layer.width !== ctx.canvas.width) { layer.width = ctx.canvas.width; layer.height = ctx.canvas.height; }
  const lc = layer.getContext('2d');
  lc.setTransform(1, 0, 0, 1, 0, 0);
  lc.clearRect(0, 0, layer.width, layer.height);
  lc.setTransform(ctx.getTransform());
  for (const s of strokes) {
    const x = life(p, s.start, s.span);
    if (x >= 0) drawStroke(lc, s, x);
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.7;
  ctx.filter = `blur(${Math.round(16 * scale)}px)`;
  ctx.drawImage(layer, 0, 0);
  ctx.filter = 'none';
  ctx.globalAlpha = 0.9;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();

  // The poster.
  ctx.lineCap = 'round';
  for (const s of poster) {
    const x = life(p, s.start, s.span);
    if (x >= 0) drawShape(ctx, s, x);
  }
  const dots = life(p, 0.36, 0.26);
  if (dots >= 0) {
    ctx.fillStyle = '#f6efe4';
    for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) {
      const d = smoother(Math.min(1, dots / 0.4 - (i + j) * 0.04));
      if (d <= 0) continue;
      ctx.globalAlpha = 0.6 * d * envelope(dots, 0.2);
      ctx.beginPath();
      ctx.arc(820 + i * 46, 270 + j * 46, 3.2 * d, 0, TAU);
      ctx.fill();
    }
  }

  // The house, drawn line by line, its walls lit from within.
  const house = life(p, 0.52, 0.3);
  if (house >= 0) {
    const a = envelope(house, 0.16);
    const lit = ease((house - 0.35) / 0.3) * a;
    if (lit > 0) {
      ctx.globalAlpha = 0.22 * lit;
      ctx.fillStyle = '#ffc65c';
      ctx.fillRect(1060, 640, 110, 100);
      ctx.fillRect(1290, 640, 110, 100);
      ctx.fillRect(1200, 470, 60, 60);
      ctx.globalAlpha = 0.12 * lit;
      ctx.fillStyle = '#ff7a59';
      ctx.beginPath();
      ctx.moveTo(1460, 560); ctx.lineTo(1640, 620); ctx.lineTo(1640, 860); ctx.lineTo(1460, 880); ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#f6efe4';
    ctx.lineWidth = 2.2;
    const drawn = smoother(Math.min(1, house / 0.5)) * houseLines.length;
    for (let i = 0; i < houseLines.length && i < drawn; i++) {
      const f = Math.min(1, drawn - i);
      const [[x1, y1], [x2, y2]] = houseLines[i];
      ctx.globalAlpha = 0.85 * a;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f);
      ctx.stroke();
    }
    // A measuring line, as in a drawing.
    ctx.globalAlpha = 0.5 * a * ease((house - 0.25) / 0.2);
    ctx.strokeStyle = '#4fd1c5';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(1000, 920); ctx.lineTo(1460, 920);
    ctx.moveTo(1000, 908); ctx.lineTo(1000, 932); ctx.moveTo(1460, 908); ctx.lineTo(1460, 932);
    ctx.stroke();
  }

  // Motes of light, drifting on a loop of their own.
  const drift = Math.max(0.25, envelope(life(p, 0.7, 0.42), 0.25));
  for (const m of motes) {
    const t = p * TAU * m.speed + m.phase;
    const x = m.x + Math.sin(t) * m.sway, y = ((m.y - p * H * m.speed) % H + H) % H;
    ctx.globalAlpha = drift * (0.35 + 0.35 * Math.sin(t * 2));
    ctx.fillStyle = m.color;
    ctx.fillRect(x, y, m.size, m.size);
  }

  // Lens: vignette and grain.
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  grain ||= makeGrain();
  const r = seeded(frame + 1);
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = ctx.createPattern(grain, 'repeat');
  ctx.translate(-Math.floor(r() * 512), -Math.floor(r() * 512));
  ctx.fillRect(0, 0, W + 512, H + 512);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
}

/** Renders the film at `width` × `height` into an MP4; returns its bytes and a still of `posterFrame` as WebP. */
export async function make(width, height, bitrate, posterFrame = 0, onProgress = () => {}) {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d');
  const codec = height > 720 ? 'avc1.640028' : 'avc1.64001f';
  const config = { codec, width, height, bitrate, framerate: FPS, latencyMode: 'quality', avc: { format: 'avc' } };
  const support = await VideoEncoder.isConfigSupported(config);
  if (!support.supported) throw new Error(`This browser cannot encode ${codec} at ${width}x${height}`);
  const writer = new Mp4Writer({ video: { codec: 'avc', codecString: codec, width, height, fps: FPS } });
  let failed = null;
  const encoder = new VideoEncoder({ output: (chunk, meta) => writer.addVideoChunk(chunk, meta), error: (e) => (failed = e) });
  encoder.configure(config);
  let poster = null;
  for (let i = 0; i < FRAMES; i++) {
    draw(ctx, i);
    if (i === posterFrame) poster = await canvas.convertToBlob({ type: 'image/webp', quality: 0.82 });
    const frame = new VideoFrame(canvas, { timestamp: Math.round((i * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
    encoder.encode(frame, { keyFrame: i % (FPS * 2) === 0 });
    frame.close();
    while (encoder.encodeQueueSize > 8) await new Promise((r) => setTimeout(r, 1));
    if (failed) throw failed;
    if (i % 30 === 0) onProgress(i / FRAMES);
  }
  await encoder.flush();
  encoder.close();
  if (failed) throw failed;
  return { video: new Uint8Array(await writer.finish().arrayBuffer()), poster: new Uint8Array(await poster.arrayBuffer()) };
}
