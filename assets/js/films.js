// Player, chapters and the live curve in the films section of the homepage.
{
  const FILMS = {
    hanoi: { title: 'The Tower of Hanoi', about: 'How a hard puzzle hides an easy one.', colors: ['#40261c', '#120d0c', '#f0c04a'], end: 177,
      chapters: [[0, 'Opening'], [19.3, 'Small cases'], [37.8, 'The key idea'], [69.7, 'Counting the moves'], [95.8, 'A hidden counter'], [122.1, 'The map of the puzzle'], [148.1, 'Sixty-four discs'], [166, 'Closing']] },
    euler: { title: 'Euler’s Formula', about: 'Why walking in a circle leads to −1.', colors: ['#1d2456', '#0b0e1e', '#f3dc84'], end: 165,
      chapters: [[0, 'Opening'], [18.4, 'Growth as motion'], [60.9, 'The role of i'], [92, 'Half a turn'], [108.7, 'Euler’s formula'], [129.5, 'A second check'], [152, 'Closing']] },
    curves: { title: 'Space-filling Curves', about: 'How a line can cover a square.', colors: ['#262a38', '#0c0c11', '#7fd8e8'], end: 162,
      chapters: [[0, 'Opening'], [22.2, 'Building the curve'], [50.1, 'How long is it?'], [64.7, 'The limit'], [96.7, 'Why nothing is missed'], [121, 'Why it is useful'], [145.3, 'Closing']] },
    llm: { title: 'Large Language Models', about: 'What happens between your question and the next word.', colors: ['#1c3b2e', '#0a1210', '#8fe3b8'], end: 167,
      chapters: [[0, 'Opening'], [16.3, 'Predicting the next word'], [41.4, 'Words become vectors'], [61.9, 'Attention'], [93.3, 'Layer after layer'], [114.8, 'Where the knowledge comes from'], [155.5, 'Closing']] },
    determinant: { title: 'The Determinant', about: 'How much does a matrix scale area?', colors: ['#17414a', '#0b161b', '#f0dc82'], end: 145,
      chapters: [[0, 'Opening'], [18.3, 'Scaling area'], [53.5, 'Where ad − bc comes from'], [77.1, 'When it is zero'], [94.6, 'When it is negative'], [112.5, 'Three dimensions'], [124.4, 'One move after another'], [135.6, 'Closing']] },
    fourier: { title: 'Pure Fourier Series', about: 'Building any shape from spinning circles.', colors: ['#3d2049', '#0f0a14', '#ffd27a'], end: 187,
      chapters: [[0, 'Opening'], [14.9, 'Adding circles'], [44.8, 'Fourier’s idea'], [63.6, 'Finding each arrow'], [95.7, 'Drawing with circles'], [124.7, 'Pure Fourier series'], [173.8, 'Closing']] },
  };
  const $ = s => document.querySelector(s), box = $('#films'), video = $('#film-video'), list = $('#film-chapters');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let now = null;

  const start = () => { $('.screen').classList.add('on'); video.controls = true; video.play().catch(() => {}); };

  const select = id => {
    if (id === now) return;
    now = id;
    const f = FILMS[id];
    video.pause(); video.controls = false; $('.screen').classList.remove('on');
    video.poster = `./assets/films/${id}.webp`;
    video.innerHTML = '';
    video.src = `./assets/films/${id}.mp4`;
    video.append(Object.assign(document.createElement('track'), { kind: 'captions', srclang: 'en', label: 'English', src: `./assets/films/${id}.vtt` }));
    video.setAttribute('aria-label', f.title);
    $('#film-title').textContent = f.title; $('#film-about').textContent = f.about;
    $('.screen .play').setAttribute('aria-label', `Play ${f.title}`);
    ['--ground', '--deep', '--acc'].forEach((v, i) => box.style.setProperty(v, f.colors[i]));
    list.replaceChildren(...f.chapters.map(([t, name]) => {
      const li = document.createElement('li'), b = document.createElement('button'), time = document.createElement('span');
      b.type = 'button'; time.textContent = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
      b.append(time, name); li.append(b);
      // a hair after the cut, so that the first frame shown is already the new chapter
      b.addEventListener('click', () => { video.currentTime = t && t + .05; start(); mark(); });
      return li;
    }));
    document.querySelectorAll('.reel a').forEach(a => a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };

  const mark = () => {
    const { chapters, end } = FILMS[now], t = video.currentTime, on = $('.screen').classList.contains('on');
    [...list.children].forEach(({ firstChild: b }, i) => {
      const [a, z] = [chapters[i][0], chapters[i + 1]?.[0] ?? end];
      if (on && t >= a && t < z || on && i === chapters.length - 1 && t >= z) { b.setAttribute('aria-current', 'true'); b.style.setProperty('--p', Math.min(1, (t - a) / (z - a))); } else b.removeAttribute('aria-current');
    });
  };
  ['timeupdate', 'seeking', 'seeked', 'play'].forEach(e => video.addEventListener(e, mark));
  $('.screen .play').addEventListener('click', start);

  document.querySelectorAll('.reel a').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); const id = a.hash.slice(1);
    select(id); history.replaceState(null, '', a.hash); start();
    $('.stage').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
  }));

  // links from the README, such as .../Code2Video/#euler or #then-and-now: go there at once, and
  // again when images and fonts have moved the page, unless the visitor has started to use it
  let used = false;
  const fresh = performance.getEntriesByType('navigation')[0]?.type === 'navigate';
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, () => { used = true; }, { once: true, passive: true }));
  const fromHash = behavior => {
    const id = location.hash.slice(1), goal = FILMS[id] ? box : id && document.getElementById(id);
    if (FILMS[id] && id !== now) select(id);
    if (goal && behavior) goal.scrollIntoView({ behavior });
  };
  const arrive = () => { if (!used) fromHash(fresh && 'instant'); };
  select('hanoi'); arrive();
  addEventListener('hashchange', () => fromHash('auto'));
  addEventListener('load', () => { arrive(); document.fonts.ready.then(arrive); });

  // then and now: two silent clips of the same length, on the same idea
  const pair = [$('#then-video'), $('#now-video')], tabs = [...document.querySelectorAll('.tabs button')];
  let seen = false;
  const play = () => { if (!calm) Promise.all(pair.map(v => v.readyState > 2 || new Promise(ok => v.addEventListener('canplay', ok, { once: true })))).then(() => { if (seen) pair.forEach(v => { v.currentTime = 0; v.play().catch(() => {}); }); }); };
  const compare = b => {
    const id = b.dataset.id;
    tabs.forEach(t => t.setAttribute('aria-pressed', t === b));
    pair.forEach((v, i) => { const y = 2025 + i; v.pause(); v.poster = `./assets/then-now/${id}-${y}.webp`; v.src = `./assets/then-now/${id}-${y}.mp4`; v.controls = calm; v.setAttribute('aria-label', `${b.textContent}, ${i ? 'December 2026' : 'October 2025'}`); if (!calm) { v.preload = 'auto'; v.load(); } });
    const idea = b.dataset.idea; $('#then-idea').textContent = idea[0].toLowerCase() + idea.slice(1);
    $('#then-film').hash = id; play();
  };
  tabs.forEach(b => b.addEventListener('click', () => compare(b)));
  const watch = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === seen) return;
    seen = e.isIntersecting;
    if (!seen) pair.forEach(v => v.pause()); else if (!pair[0].getAttribute('src')) compare(tabs[0]); else play();
  }, { rootMargin: '120px' });
  watch.observe($('.pair'));

  // the dots: a name on hover or focus
  const dots = $('#growth-dots'), tip = $('#growth-tip');
  const point = e => {
    const a = e.target.closest?.('a'); tip.hidden = !a; if (!a) return;
    tip.textContent = a.dataset.t;
    const box = tip.parentElement.getBoundingClientRect(), d = a.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = `${Math.max(0, Math.min(box.width - w, d.left - box.left + d.width / 2 - w / 2))}px`; tip.style.top = `${d.top - box.top - tip.offsetHeight - 8}px`;
  };
  ['pointerover', 'focusin'].forEach(e => dots.addEventListener(e, point));
  ['pointerleave', 'focusout'].forEach(e => dots.addEventListener(e, () => { tip.hidden = true; }));

  // the live curve
  const canvas = $('#curve'), range = $('#curve-step'), say = $('#curve-say');
  const draw = () => {
    const n = +range.value, [cx, w, h] = fitCanvas(canvas), pad = w * .02;
    drawCurve(cx, hilbert(n), { x: pad, y: pad, w: w - 2 * pad, h: h - 2 * pad, width: Math.max(w / 2 ** n * .3, w * .004) });
    $('#curve-n').textContent = `Step ${n}`;
    say.textContent = `${(4 ** n).toLocaleString('en')} small squares. The line is ${((4 ** n - 1) / 2 ** n).toFixed(1)} times as long as a side.`;
  };
  range.addEventListener('input', draw);
  const teaser = $('#teaser-curve');
  const drawTeaser = () => { const [cx, w, h] = fitCanvas(teaser), p = w * .02; drawCurve(cx, hilbert(5), { x: p, y: p, w: w - 2 * p, h: h - 2 * p, width: w * .013, light: true }); };
  const redraw = new ResizeObserver(() => { draw(); drawTeaser(); });
  redraw.observe(canvas); redraw.observe(teaser);
}
