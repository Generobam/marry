// Scroll position drives a few CSS variables; styles.css decides what they look like.
// Without JavaScript, or with reduced motion, every variable falls back to its finished state.
export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// 0 when `top` sits at `from` (fraction of the viewport height), 1 when it reaches `to`.
export const enterProgress = (scroll, view, top, from, to) =>
  clamp((scroll + from * view - top) / ((from - to) * view));

// -1 when the element is about to enter from below, 0 when centred, 1 when it has left above.
export const crossProgress = (scroll, view, top, height) =>
  clamp((scroll + view / 2 - top - height / 2) / ((view + height) / 2), -1, 1);

// 0 as the pinned scene approaches, 1 shortly before it is released.
export const pinProgress = (scroll, view, top, height) => {
  const start = top - view * .45;
  const end = top + Math.max(0, height - view) * .8;
  return clamp((scroll - start) / Math.max(1, end - start));
};

const enter = (from, to) => (scroll, view, top) => enterProgress(scroll, view, top, from, to);
const scenes = [
  ['.cover', '--leave', (scroll, view, top, height) => clamp((scroll - top) / height)],
  ['.ink-line', '--ink-in', enter(.9, .62)],
  ['.theme', '--open', enter(1, .4)],
  ['.steps', '--open', pinProgress],
  ['.profiles', '--meet', enter(.95, .3)],
  ['.profile', '--cross', crossProgress],
  ['.schedule', '--draw', enter(.92, .5)],
  ['.calendar', '--days', enter(.88, .32)],
  ['.postcard', '--land', enter(1, .42)],
  ['.postcard', '--cross', crossProgress],
  ['.pond', '--open', enter(1, .2)],
  ['.pond', '--cross', crossProgress],
];

// Text between <br>s becomes its own line, so the letter is inked in as it is read.
function splitLines(paragraph) {
  for (const node of [...paragraph.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
    const line = document.createElement('span');
    line.className = 'ink-line';
    node.replaceWith(line);
    line.append(node);
  }
}

// offsetTop ignores transforms, so moving an element never feeds back into its own progress.
function pageTop(node) {
  let top = 0;
  for (let current = node; current; current = current.offsetParent) top += current.offsetTop;
  return top;
}

export function startScrollMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  document.querySelectorAll('.letter > p, .theme p').forEach(splitLines);
  const tracks = scenes.flatMap(([selector, name, progress]) =>
    [...document.querySelectorAll(selector)].map(node => ({ node, name, progress, value: null, top: 0, height: 0 })));
  let view = 1; let frame = 0; let last = 0; let stale = true;

  // An open dialog fixes the body in place, which reports a scroll position of 0.
  const locked = () => getComputedStyle(document.body).position === 'fixed';
  function measure() {
    view = root.clientHeight; // stable while mobile browser bars collapse
    for (const track of tracks) { track.top = pageTop(track.node); track.height = track.node.offsetHeight; }
    stale = false;
  }
  function draw(now) {
    frame = 0;
    if (reduced.matches || locked()) { last = 0; return; }
    if (stale) measure();
    const ease = last ? 1 - Math.exp(-(now - last) / 80) : 1;
    last = now;
    let moving = false;
    for (const track of tracks) {
      const target = track.progress(scrollY, view, track.top, track.height);
      if (track.value === target) continue;
      const next = track.value === null ? target : track.value + (target - track.value) * ease;
      track.value = Math.abs(target - next) < .001 ? target : next;
      track.node.style.setProperty(track.name, track.value.toFixed(4));
      if (track.value !== target) moving = true;
    }
    if (moving) request(); else last = 0;
  }
  function request() {
    if (frame) return;
    // The first frame after a pause eases from a normal frame length instead of jumping.
    if (!last && tracks[0].value !== null) last = performance.now() - 16;
    frame = requestAnimationFrame(draw);
  }
  function remeasure() { stale = true; request(); }

  const toggle = () => { root.classList.toggle('scroll-motion', !reduced.matches); remeasure(); };
  reduced.addEventListener('change', toggle);
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', remeasure);
  new ResizeObserver(remeasure).observe(document.body);
  toggle();
}
