// Motion for the app drawings, loaded on every page from src/layouts/Base.astro.
// - A Lightning ring's pink arc grows from empty to its length (balance against threshold plus reserve) each time
//   the ring scrolls into view, and empties again once it has left the screen.
// - Vault cards, the drawings beside "Inside the app", the capsules block and the security table rows fade up as they
//   come into view, one after another.
// The HTML already shows the finished state, so visitors with scripts off, or who ask for less motion, see it as is.

const REVEAL = '.vault-card, .show-item, .caps-home, .sec-table tr';
const FILL_MS = 1400;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  initRings();
  initReveal();
}

function initRings(): void {
  const frames = new Map<Element, number>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const arc = entry.target.querySelector('.app-ring-arc');
        if (!arc) continue;
        const ring = entry.target as HTMLElement;
        cancelAnimationFrame(frames.get(ring) ?? 0);
        if (entry.intersectionRatio >= 0.5) {
          grow(ring, arc, frames);
        } else if (!entry.isIntersecting) {
          arc.setAttribute('stroke-dashoffset', ring.dataset.arc ?? '0');
        }
      }
    },
    { threshold: [0, 0.5] },
  );
  for (const ring of document.querySelectorAll<HTMLElement>('.app-ring[data-arc]')) {
    const arc = ring.querySelector('.app-ring-arc');
    if (!arc) continue;
    ring.dataset.offset = arc.getAttribute('stroke-dashoffset') ?? '0';
    arc.setAttribute('stroke-dashoffset', ring.dataset.arc ?? '0');
    io.observe(ring);
  }
}

// From wherever the arc is now (empty, or part way if it was cut short) to its full length.
function grow(ring: HTMLElement, arc: Element, frames: Map<Element, number>): void {
  const from = Number(arc.getAttribute('stroke-dashoffset'));
  const to = Number(ring.dataset.offset);
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / FILL_MS);
    arc.setAttribute('stroke-dashoffset', (from + (to - from) * ease(t)).toFixed(2));
    if (t < 1) frames.set(ring, requestAnimationFrame(step));
  };
  frames.set(ring, requestAnimationFrame(step));
}

function initReveal(): void {
  // Only what is still below the screen gets hidden, so nothing already in view blinks while the page loads.
  const items = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
  );
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        const delay = n++ * 90;
        el.style.transitionDelay = `${delay}ms`;
        el.classList.add('in');
        // Hand the element back to its own styles (hover and so on) once it has arrived.
        window.setTimeout(() => {
          el.classList.remove('reveal', 'in');
          el.style.transitionDelay = '';
        }, delay + 900);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  for (const el of items) {
    el.classList.add('reveal');
    io.observe(el);
  }
}
