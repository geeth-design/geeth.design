/**
 * The house of the home page, drawn by hand on a canvas in real perspective (© 2026 Geeth LLC): a plan on a grid, the
 * walls rising from it, the roof coming down and a camera flying around. `p` (0 to 1) is how far the visitor has
 * scrolled. No library: points are projected here and the faces painted from far to near.
 */
export interface Palette { ink: string; faint: string; accent: string; second: string; panel: string; page: string }

type P3 = [number, number, number];
type P2 = [number, number];
interface Face { pts: P3[]; fill: string; stroke: string; alpha: number; depth?: number }

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => { const c = clamp(t); return c * c * (3 - 2 * c); };
const part = (p: number, from: number, to: number) => ease((p - from) / (to - from));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Walls of the plan in feet, [x1, z1, x2, z2]; z grows toward the front. Gaps are doors. */
const WALLS: [number, number, number, number][] = [
  [-20, -13, 20, -13], [-20, 13, -3, 13], [3, 13, 20, 13], [-20, -13, -20, 13], [20, -13, 20, 13],
  [-3, -13, -3, -3], [-3, 2, -3, 13], [7, -13, 7, -2], [7, 3, 7, 13], [-20, 1, -12, 1], [-8, 1, -3, 1], [7, 0, 11, 0], [15, 0, 20, 0],
];
const WINDOWS: [number, number, number, number][] = [
  [-16, 13.2, -8, 13.2], [8, 13.2, 16, 13.2], [-15, -13.2, -8, -13.2], [10, -13.2, 16, -13.2],
  [-20.2, -10, -20.2, -4], [-20.2, 4, -20.2, 10], [20.2, -10, 20.2, -4], [20.2, 4, 20.2, 10],
];
const ROOMS: [string, number, number][] = [['Living', -11.5, 8], ['Bedroom', -11.5, -6], ['Kitchen', 13.5, 7], ['Bath', 13.5, -7], ['Hall', 2, 0]];
const TREES: [number, number, number][] = [[-30, 14, 9], [-28, -14, 7], [29, -10, 10], [31, 16, 6], [-12, -24, 8]];
const HEIGHT = 9;

export function drawScene(ctx: CanvasRenderingContext2D, width: number, height: number, p: number, time: number, colors: Palette): void {
  ctx.clearRect(0, 0, width, height);
  const wide = width > height * 1.05;

  // The camera: from over the plan, down to the walls, then once around the house.
  const tilt = part(p, 0.1, 0.34);
  const orbit = part(p, 0.6, 1);
  const pitch = (mix(mix(56, 66, part(p, 0.04, 0.18)), 31, tilt) - 9 * part(p, 0.7, 0.86) + 6 * part(p, 0.9, 1)) * (Math.PI / 180);
  const yaw = (mix(-28, 0, part(p, 0.04, 0.2)) + 34 * tilt + 318 * orbit + Math.sin(time / 5200) * 2.5) * (Math.PI / 180);
  const distance = mix(wide ? 104 : 112, wide ? 92 : 104, tilt) + 10 * Math.sin(Math.PI * orbit);
  const focal = Math.min(width * (wide ? 0.98 : 1.35), height * 1.5);
  // Beside the words on a wide screen; above them on a tall one.
  const centerX = wide ? width * mix(0.7, 0.66, orbit) : width / 2;
  const centerY = wide ? height * 0.53 : height * mix(0.24, 0.32, part(p, 0.04, 0.2));

  const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
  const view = ([x, y, z]: P3): P3 => {
    const rx = x * cy - z * sy, rz = x * sy + z * cy, ry = y - 3;
    return [rx, ry * cp - rz * sp, distance - ry * sp - rz * cp];
  };
  const project = (point: P3): P2 => {
    const [x, y, depth] = view(point);
    const k = focal / Math.max(8, depth);
    return [centerX + x * k, centerY - y * k];
  };
  const path = (pts: P3[], close: boolean) => {
    ctx.beginPath();
    pts.forEach((point, i) => { const [x, y] = project(point); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    if (close) ctx.closePath();
  };
  const line = (pts: P3[], color: string, weight: number, alpha = 1) => {
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = weight; path(pts, false); ctx.stroke();
  };
  const faces = (list: Face[]) => {
    for (const face of list) face.depth = face.pts.reduce((sum, point) => sum + view(point)[2], 0) / face.pts.length;
    list.sort((a, b) => b.depth! - a.depth!);
    for (const face of list) {
      path(face.pts, true);
      ctx.globalAlpha = 1; ctx.fillStyle = colors.panel; ctx.fill();
      ctx.globalAlpha = face.alpha; ctx.fillStyle = face.fill; ctx.fill();
      ctx.globalAlpha = 0.85; ctx.strokeStyle = face.stroke; ctx.lineWidth = 1; ctx.stroke();
    }
  };
  ctx.lineJoin = ctx.lineCap = 'round';

  // The ground: a drawing grid that fades with distance.
  for (let i = -60; i <= 60; i += 6) {
    const alpha = 0.2 * (1 - Math.abs(i) / 72);
    line([[i, 0, -48], [i, 0, 48]], colors.accent, 1, alpha);
    if (Math.abs(i) <= 48) line([[-60, 0, i], [60, 0, i]], colors.accent, 1, alpha);
  }

  // The plan on the ground, with the door swings, the room names and a dimension.
  const rise = part(p, 0.17, 0.38);
  for (const [x1, z1, x2, z2] of WALLS) line([[x1, 0, z1], [x2, 0, z2]], colors.ink, mix(4, 2, rise));
  for (const [hx, hz, r, from] of [[-3, 13, 6, -90], [-3, -3, 5, 0], [7, -2, 5, 0], [-12, 1, 4, 0]] as const) {
    const arc: P3[] = Array.from({ length: 10 }, (_, i) => {
      const a = ((from + i * 10) * Math.PI) / 180;
      return [hx + Math.cos(a) * r, 0, hz + Math.sin(a) * r];
    });
    line([[hx, 0, hz], ...arc], colors.accent, 1.2, 1 - rise * 0.6);
  }
  const notes = 1 - part(p, 0.46, 0.58);
  if (notes > 0.02) {
    line([[-20, 0, 18], [20, 0, 18]], colors.faint, 1, notes);
    for (const x of [-20, 20]) line([[x, 0, 16.5], [x, 0, 19.5]], colors.faint, 1, notes);
    ctx.textAlign = 'center';
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.globalAlpha = notes; ctx.fillStyle = colors.faint;
    const [dx, dy] = project([0, 0, 20.5]);
    ctx.fillText('40\' 0"', dx, dy + 6);
  }

  for (const [x, z, h] of TREES) {
    line([[x, 0, z], [x, h * 0.4, z]], colors.faint, 1.5);
    const [tx, ty] = project([x, h * 0.65, z]);
    ctx.globalAlpha = 0.16; ctx.fillStyle = colors.second;
    ctx.beginPath(); ctx.arc(tx, ty, (h * 0.38 * focal) / Math.max(8, view([x, h, z])[2]), 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.7; ctx.strokeStyle = colors.second; ctx.lineWidth = 1; ctx.stroke();
  }

  // The walls rise, in short pieces so that the far ones are painted first.
  if (rise > 0.01) {
    const h = HEIGHT * rise;
    const list: Face[] = [];
    for (const [x1, z1, x2, z2] of WALLS) {
      const pieces = Math.max(1, Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 5));
      for (let i = 0; i < pieces; i++) {
        const a: P2 = [mix(x1, x2, i / pieces), mix(z1, z2, i / pieces)];
        const b: P2 = [mix(x1, x2, (i + 1) / pieces), mix(z1, z2, (i + 1) / pieces)];
        list.push({ pts: [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]]], fill: colors.accent, stroke: colors.ink, alpha: x1 === x2 ? 0.2 : 0.11 });
      }
    }
    for (const [x1, z1, x2, z2] of WINDOWS) {
      list.push({ pts: [[x1, h * 0.35, z1], [x2, h * 0.35, z2], [x2, h * 0.78, z2], [x1, h * 0.78, z1]], fill: colors.accent, stroke: colors.accent, alpha: 0.3 + 0.55 * part(p, 0.62, 0.8) });
    }
    faces(list);
  }

  // Room names lie over the floor until the roof covers them.
  if (notes > 0.02) {
    ctx.textAlign = 'center'; ctx.font = '600 13px system-ui, sans-serif'; ctx.fillStyle = colors.ink;
    for (const [name, x, z] of ROOMS) {
      const [rx, ry] = project([x, 0.2, z]);
      ctx.globalAlpha = notes; ctx.fillText(name, rx, ry);
    }
  }

  // The roof comes down from above and lands.
  const roof = part(p, 0.42, 0.62);
  if (roof > 0.01) {
    const lift = (1 - roof) * 30, eave = HEIGHT + lift, ridge = eave + 8;
    const L = -22, R = 22, B = -15, F = 15;
    const list: Face[] = [];
    const strips = 8;
    for (let i = 0; i < strips; i++) {
      const a = mix(L, R, i / strips), b = mix(L, R, (i + 1) / strips);
      list.push({ pts: [[a, eave, F], [b, eave, F], [b, ridge, 0], [a, ridge, 0]], fill: colors.second, stroke: colors.second, alpha: 0.3 });
      list.push({ pts: [[a, eave, B], [b, eave, B], [b, ridge, 0], [a, ridge, 0]], fill: colors.second, stroke: colors.second, alpha: 0.2 });
    }
    for (const x of [-20, 20]) list.push({ pts: [[x, eave, 13], [x, eave, -13], [x, ridge - 1, 0]], fill: colors.accent, stroke: colors.ink, alpha: 0.14 });
    faces(list);
    line([[L, ridge, 0], [R, ridge, 0]], colors.ink, 2, roof);
  }

  // The flight: the path of the camera around the house, and the little drone on it.
  const flight = part(p, 0.62, 0.72);
  if (flight > 0.01) {
    const at = (u: number): P3 => [Math.sin(u * Math.PI * 2) * 34, 19 + Math.sin(u * Math.PI * 4) * 4, Math.cos(u * Math.PI * 2) * 29];
    ctx.setLineDash([7, 9]);
    line(Array.from({ length: 73 }, (_, i) => at((i / 72) * flight)), colors.accent, 2, 0.9);
    ctx.setLineDash([]);
    const u = (orbit * 0.9 + (time / 26000) * (1 - orbit)) % 1;
    const here = at(u);
    const [x, y] = project(here);
    const k = (focal / Math.max(8, view(here)[2])) * 0.9;
    ctx.globalAlpha = flight;
    ctx.strokeStyle = colors.ink; ctx.fillStyle = colors.panel; ctx.lineWidth = 2;
    for (const [ax, ay] of [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]] as const) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ax * k, y + ay * k); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + ax * k, y + ay * k, k * 0.55, k * 0.22, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(x, y, k * 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = colors.accent; ctx.beginPath(); ctx.arc(x, y, k * 0.16, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
