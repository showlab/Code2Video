// The function that draws Hilbert's curve in the film "Space-filling Curves".
const hilbert = n => {
  if (!n) return [[.5, .5]];
  const q = hilbert(n - 1);
  return [
    ...q.map(([x, y]) => [y / 2, x / 2]),
    ...q.map(([x, y]) => [x / 2, y / 2 + .5]),
    ...q.map(([x, y]) => [x / 2 + .5, y / 2 + .5]),
    ...q.map(([x, y]) => [1 - y / 2, .5 - x / 2])];
};

// the colours of the film; a little darker on a white page
const hue = (k, light) => `oklch(${(light ? .64 : .74) + .05 * Math.sin(k * 6.283)} ${light ? .17 : .155} ${28 + k * 318})`;

// Draws points (0..1, y up) in a box of a canvas, up to the share `to` of the way:
// first the line in one stroke, then the colours on top of it, so no joints show.
const drawCurve = (cx, pts, { x = 0, y = 0, w, h, width, to = 1, light = false }) => {
  const n = pts.length - 1, end = n * to, step = Math.max(1, Math.floor(n / 600));
  const at = i => {
    const a = Math.min(Math.floor(i), n - 1), u = i - a, [p, q] = [pts[a], pts[a + 1]];
    return [x + (p[0] + (q[0] - p[0]) * u) * w, y + (1 - p[1] - (q[1] - p[1]) * u) * h];
  };
  const stroke = (from, till) => {
    cx.beginPath(); cx.moveTo(...at(from));
    for (let j = Math.floor(from) + 1; j < till; j++) cx.lineTo(...at(j));
    cx.lineTo(...at(till)); cx.stroke();
  };
  cx.lineCap = cx.lineJoin = 'round'; cx.strokeStyle = '#fff'; cx.lineWidth = width;
  stroke(0, end);
  cx.globalCompositeOperation = 'source-atop'; cx.lineWidth = width * 1.5;
  for (let i = 0; i < end; i += step) { cx.strokeStyle = hue((i + step / 2) / n, light); stroke(i, Math.min(i + step, end)); }
  cx.globalCompositeOperation = 'source-over';
};

const fitCanvas = c => {
  const r = Math.min(devicePixelRatio || 1, 2), b = c.getBoundingClientRect();
  c.width = Math.round(b.width * r); c.height = Math.round(b.height * r);
  return [c.getContext('2d'), c.width, c.height, r];
};
