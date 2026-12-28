{
  // a row of Hilbert curves, joined end to end into one line
  const canvas = document.querySelector('#line'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let shown = calm ? 1 : 0, raf = 0;
  const draw = () => {
    const [cx, w, h] = fitCanvas(canvas), count = Math.round(w / h), one = hilbert(4), pts = [];
    for (let i = 0; i < count; i++) for (const [x, y] of one) pts.push([(i + x) / count, y]);
    cx.clearRect(0, 0, w, h);
    if (shown > 0) drawCurve(cx, pts, { w, h, width: h / 16 * .3, to: shown });
  };
  if (!calm) {
    const t0 = performance.now(), tick = now => {
      const u = Math.min(1, Math.max(0, (now - t0) / 2600)); shown = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
      draw(); if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  const resized = new ResizeObserver(draw); resized.observe(canvas);

  // search and filter
  const q = document.querySelector('#q'), chips = [...document.querySelectorAll('.chips button')], parts = [...document.querySelectorAll('.part')], none = document.querySelector('#none');
  const text = new Map([...document.querySelectorAll('.part li')].map(li => [li, `${li.closest('.group').querySelector('h3').textContent} ${li.textContent}`.toLowerCase()]));
  let part = '';
  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean); let any = false;
    for (const s of parts) {
      let inPart = false;
      for (const g of s.querySelectorAll('.group')) {
        let inGroup = false;
        for (const li of g.querySelectorAll('li')) { const ok = (!part || part === s.id) && words.every(w => text.get(li).includes(w)); li.hidden = !ok; inGroup ||= ok; }
        g.hidden = !inGroup; inPart ||= inGroup;
      }
      s.hidden = !inPart; any ||= inPart;
    }
    none.hidden = any;
    chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.part === part));
  };
  const toList = () => { const main = document.querySelector('main'); if (main.getBoundingClientRect().top < 0) main.scrollIntoView({ block: 'start' }); };
  q.addEventListener('input', () => { apply(); toList(); });
  chips.forEach(b => b.addEventListener('click', () => { part = b.dataset.part; apply(); toList(); }));
  document.querySelector('#clear').addEventListener('click', () => { q.value = ''; part = ''; apply(); q.focus(); });
}
