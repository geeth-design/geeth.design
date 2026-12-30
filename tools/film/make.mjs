/*
 * Makes the home page's background film: public/film/digital-art-1080.mp4, digital-art-720.mp4 and digital-art.webp
 * (its first frame, shown until the film plays). Renders film.js in Chrome, then plays each file back in a <video> to
 * prove it loads, has the right size and length, isn't blank, and joins its end to its start without a jump.
 *
 *   npm i --no-save playwright-core   (once; uses the Chrome already installed)
 *   node tools/film/make.mjs
 */
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '../../public/film');
const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? 'playwright-core');

const types = { '.js': 'text/javascript', '.html': 'text/html', '.mp4': 'video/mp4' };
const files = new Map();
const server = createServer(async (req, res) => {
  const name = req.url.split('?')[0];
  try {
    const body = Buffer.from(files.get(name) ?? (await readFile(join(here, name === '/' ? 'page.html' : name))));
    const type = types[extname(name)] ?? 'text/html';
    // Video needs byte ranges to seek.
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
    if (range) {
      const start = range[1] ? Number(range[1]) : 0, end = range[2] ? Number(range[2]) : body.length - 1;
      res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${body.length}`, 'content-length': end - start + 1 });
      res.end(body.subarray(start, end + 1));
      return;
    }
    res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': body.length });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
files.set('/page.html', '<!doctype html><meta charset="utf-8"><title>film</title><body style="margin:0;background:#000">');
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
page.on('console', (m) => console.log('  page:', m.text()));
await page.goto(`${base}/page.html`);
await mkdir(out, { recursive: true });

const sizes = [
  { name: 'digital-art-1080.mp4', width: 1920, height: 1080, bitrate: 3_000_000 },
  { name: 'digital-art-720.mp4', width: 1280, height: 720, bitrate: 1_700_000 },
];
let failures = 0;
for (const size of sizes) {
  const started = Date.now();
  const made = await page.evaluate(async ({ width, height, bitrate }) => {
    const film = await import('/film.js');
    const { video, poster } = await film.make(width, height, bitrate, 0, (p) => p > 0 && Math.round(p * 100) % 25 === 0 && console.log(`${width}x${height} ${Math.round(p * 100)}%`));
    const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
    return { video: b64(video), poster: b64(poster), frames: film.FRAMES, fps: film.FPS };
  }, size);
  const video = Buffer.from(made.video, 'base64');
  await writeFile(join(out, size.name), video);
  if (size.width === 1920) await writeFile(join(out, 'digital-art.webp'), Buffer.from(made.poster, 'base64'));
  files.set(`/${size.name}`, video);
  console.log(`${size.name}: ${(video.length / 1e6).toFixed(2)} MB, made in ${((Date.now() - started) / 1000).toFixed(0)} s`);

  // Play it back for real.
  const check = await page.evaluate(async ({ name, frames, fps }) => {
    const v = document.createElement('video');
    v.muted = true;
    v.style.width = '320px';
    document.body.append(v);
    v.src = `/${name}`;
    await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error('video error ' + v.error?.code)); });
    const c = new OffscreenCanvas(160, 90), x = c.getContext('2d', { willReadFrequently: true });
    const grab = async (t) => {
      // Wait until the frame at t is really on screen before reading it.
      await new Promise((ok) => { v.requestVideoFrameCallback(() => ok()); v.currentTime = t; setTimeout(ok, 3000); });
      x.drawImage(v, 0, 0, 160, 90);
      return x.getImageData(0, 0, 160, 90).data;
    };
    const stats = (d) => { let sum = 0, sq = 0; for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; sum += l; sq += l * l; } const n = d.length / 4, m = sum / n; return { mean: m, spread: Math.sqrt(sq / n - m * m) }; };
    const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); return s / (a.length / 4) / 3; };
    const times = [0.05, 4, 8, 12, 16, 20];
    const shots = [];
    for (const t of times) shots.push(await grab(t));
    // The join is judged on the drawing itself (seeking to a video's very last frame isn't exact).
    const film = await import('/film.js');
    const one = (i) => { const k = new OffscreenCanvas(160, 90), kx = k.getContext('2d', { willReadFrequently: true }); film.draw(kx, i); return kx.getImageData(0, 0, 160, 90).data; };
    const first = one(0), last = one(frames - 1), second = one(1);
    return {
      width: v.videoWidth, height: v.videoHeight, duration: v.duration,
      looks: shots.map(stats).map((s) => `${s.mean.toFixed(0)}±${s.spread.toFixed(0)}`),
      moves: shots.slice(1).map((s, i) => diff(s, shots[i]).toFixed(1)),
      seam: diff(last, first).toFixed(2), step: diff(first, second).toFixed(2),
    };
  }, { name: size.name, frames: made.frames, fps: made.fps });
  await page.evaluate(() => document.querySelector('video')?.remove());
  const ok = check.width === size.width && check.height === size.height && Math.abs(check.duration - made.frames / made.fps) < 0.1 &&
    check.looks.every((l) => Number(l.split('±')[1]) > 4) && check.moves.every((m) => Number(m) > 1) && Number(check.seam) < Number(check.step) * 3 + 1;
  if (!ok) failures++;
  console.log(`  ${ok ? 'ok' : 'FAILED'}: ${check.width}x${check.height}, ${check.duration.toFixed(2)} s; brightness±detail ${check.looks.join(' ')}; change between samples ${check.moves.join(' ')}; end→start ${check.seam} vs one frame ${check.step}`);
}
await browser.close();
server.close();
process.exit(failures ? 1 : 0);
