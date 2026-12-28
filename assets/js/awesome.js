{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // two Hilbert curves (four on a phone), joined into one line
  const canvas = $('#line'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let shown = calm ? 1 : 0;
  const draw = () => {
    const [cx, w, h] = fitCanvas(canvas), count = Math.max(1, Math.round(w / h)), pts = [];
    for (let i = 0; i < count; i++) for (const [x, y] of hilbert(4)) pts.push([(i + x) / count, y]);
    cx.clearRect(0, 0, w, h);
    if (shown > 0) drawCurve(cx, pts, { w, h, width: h / 16 * .34, to: shown, light: true });
  };
  if (!calm) {
    const t0 = performance.now(), tick = now => {
      const u = Math.min(1, Math.max(0, (now - t0) / 2200)); shown = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
      draw(); if (u < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  const resized = new ResizeObserver(draw); resized.observe(canvas);

  // the menu: marks where you are
  const menu = $('#menu'), button = $('#menu-button'), links = new Map($$('#menu ul a').map(a => [a.hash.slice(1), a]));
  const stops = $$('.part, .group').filter(e => links.has(e.id));
  let here = null, waiting = false;
  const spy = () => {
    waiting = false;
    let now = null;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2; // the last group cannot reach the top
    for (const e of stops) if (!e.hidden && e.offsetHeight && (end || e.getBoundingClientRect().top < 140)) now = e.id;
    if (now === here) return;
    links.get(here)?.removeAttribute('aria-current'); here = now;
    const a = links.get(now); if (!a) return;
    a.setAttribute('aria-current', 'true');
    const m = menu.getBoundingClientRect(), b = a.getBoundingClientRect();
    if (b.top < m.top + 30) menu.scrollTop -= m.top + 30 - b.top; else if (b.bottom > m.bottom - 30) menu.scrollTop += b.bottom - m.bottom + 30;
  };
  const later = () => { if (!waiting) { waiting = true; requestAnimationFrame(spy); } };
  addEventListener('scroll', later, { passive: true }); addEventListener('resize', later); spy();
  const open = on => { menu.classList.toggle('open', on); button.setAttribute('aria-expanded', on); };
  button.addEventListener('click', () => open(!menu.classList.contains('open')));

  // search: hides what does not match and updates the counts in the menu
  const q = $('#q'), none = $('#none'), map = $('.map'), rows = $$('.group > ul > li');
  const text = new Map(rows.map(li => [li, `${li.closest('.part').querySelector('h2').textContent} ${li.closest('.group').querySelector('h3')?.textContent ?? ''} ${li.textContent}`.toLowerCase()]));
  const count = (id, n) => { const a = links.get(id); if (a) { a.querySelector('.n').textContent = n; a.classList.toggle('off', !n); } };
  const apply = () => {
    const words = q.value.toLowerCase().split(/\s+/).filter(Boolean); let all = 0;
    for (const li of rows) li.hidden = !words.every(w => text.get(li).includes(w));
    for (const s of $$('.part')) {
      let inPart = 0;
      for (const g of s.querySelectorAll('.group')) { const n = g.querySelectorAll('li:not([hidden])').length; g.hidden = !n; count(g.id, n); inPart += n; }
      s.hidden = !inPart; count(s.id, inPart); all += inPart;
    }
    none.hidden = all > 0; map.hidden = words.length > 0;
    later();
  };
  q.addEventListener('input', () => { open(false); apply(); scrollTo({ top: q.value ? Math.max(0, $('header').offsetHeight - 20) : 0 }); });
  $('#clear').addEventListener('click', () => { q.value = ''; apply(); q.focus(); });
  // a link in the menu always leads somewhere, also during a search
  menu.addEventListener('click', e => {
    const a = e.target.closest('ul a'); if (!a) return;
    open(false);
    const goal = document.getElementById(a.hash.slice(1)); if (goal.hidden) { q.value = ''; apply(); }
  });
}
