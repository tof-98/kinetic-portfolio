// Stack "core wall": one row per domain, every core skill visible. Focus
// auto-cycles while the wall is on screen, the page is visible and the user is
// not hovering or focusing it; the focused domain's other skills show below
// the rows and its name becomes the ghost word. Markup comes from Stack.astro.

const CYCLE_MS = 2500;
const FADE_MS = 150; // matches the .cw-ghost swap-out transition

function initCoreWall(wall: HTMLElement) {
  const list = wall.querySelector<HTMLElement>('.cw-rows')!;
  const ghost = wall.querySelector<HTMLElement>('.cw-ghost')!;
  const rows = Array.from(wall.querySelectorAll<HTMLButtonElement>('.cw-row'));
  const panels = Array.from(wall.querySelectorAll<HTMLElement>('.cw-x'));
  const progs = rows.map((r) => r.querySelector<HTMLElement>('.cw-prog')!);
  if (!rows.length) return;

  let cur = 0;
  let ghostTimer = 0;
  function select(i: number, focus = false) {
    if (i === cur) return;
    cur = i;
    rows.forEach((r, k) => {
      r.setAttribute('aria-selected', String(k === i));
      r.tabIndex = k === i ? 0 : -1;
    });
    panels.forEach((p, k) => p.classList.toggle('on', k === i));
    progs.forEach((p) => p.style.setProperty('--p', '0'));
    if (focus) rows[i].focus();

    wall.classList.add('is-swap');
    clearTimeout(ghostTimer);
    ghostTimer = window.setTimeout(() => {
      ghost.textContent = rows[i].dataset.ghost ?? '';
      wall.classList.remove('is-swap');
    }, FADE_MS);
  }

  // ---- auto-cycle ----
  let visible = false;
  let hovered = false;
  let focused = false;
  let t0 = 0;
  let elapsed = 0;
  let raf = 0;
  const running = () => visible && !hovered && !focused && !document.hidden;
  function restart() {
    t0 = 0;
    elapsed = 0;
    progs.forEach((p) => p.style.setProperty('--p', '0'));
  }
  function tick(now: number) {
    raf = 0;
    if (!running()) {
      wall.classList.add('is-paused');
      return;
    }
    wall.classList.remove('is-paused');
    if (!t0) t0 = now - elapsed;
    elapsed = now - t0;
    progs[cur].style.setProperty(
      '--p',
      String(Math.min(elapsed / CYCLE_MS, 1)),
    );
    if (elapsed >= CYCLE_MS) {
      restart();
      select((cur + 1) % rows.length);
    }
    raf = requestAnimationFrame(tick);
  }
  function wake() {
    if (!raf) {
      t0 = 0;
      raf = requestAnimationFrame(tick);
    }
  }

  wall.addEventListener('pointerenter', () => (hovered = true));
  wall.addEventListener('pointerleave', () => {
    hovered = false;
    wake();
  });
  wall.addEventListener('focusin', () => (focused = true));
  wall.addEventListener('focusout', (e) => {
    if (wall.contains(e.relatedTarget as Node | null)) return;
    focused = false;
    wake();
  });
  document.addEventListener('visibilitychange', wake);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (es) => {
        visible = es[0].isIntersecting;
        if (visible) wake();
      },
      { threshold: 0.3 },
    ).observe(wall);
  } else {
    visible = true;
  }

  // ---- input ----
  const canHover = matchMedia('(hover: hover)').matches;
  rows.forEach((r, i) => {
    const pick = () => {
      if (i === cur) return;
      restart();
      select(i);
    };
    r.addEventListener('click', pick);
    if (canHover) r.addEventListener('pointerenter', pick);
  });
  list.addEventListener('keydown', (e) => {
    const n = rows.length;
    let to: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = (cur + 1) % n;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
      to = (cur - 1 + n) % n;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to !== null) {
      e.preventDefault();
      restart();
      select(to, true);
    }
  });

  wake();
}

const wall = document.querySelector<HTMLElement>('.cw');
if (wall) initCoreWall(wall);
