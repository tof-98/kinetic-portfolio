import $ from 'jquery';

// Bar scroll + active nav link
function initScrollSpy() {
  const $bar = $('#bar');
  if (!$bar.length) return;
  const $links = $('.bar nav a');
  const ids = ['about', 'work', 'stack', 'experience', 'contact'];
  const onScroll = () => {
    $bar.toggleClass('stuck', window.scrollY > 40);
    const y = window.scrollY + window.innerHeight * 0.35;
    let cur = '';
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= y) cur = id;
    });
    $links.each(function () {
      $(this).toggleClass('on', $(this).attr('href') === '#' + cur);
    });
  };
  $(window).on('scroll', onScroll);
  onScroll();
}

// Scroll reveal for the main blocks: rise + unblur, staggered among siblings,
// replayed on every pass. Elements that left by the top edge drop back in from
// above. These elements leave the one-shot .rv reveal below, so each element
// is driven by exactly one of the two systems.
const MOTION_SEL =
  '.shead, .kw-c, .kw-side, .mode, .trait, .commit, .cw, .stack-coda, #contact h2, .c-actions';

function initMotionReveal() {
  const els = Array.from(document.querySelectorAll<HTMLElement>(MOTION_SEL));
  els.forEach((el) => {
    let i = 0;
    for (let s = el.previousElementSibling; s; s = s.previousElementSibling) {
      if (s.matches(MOTION_SEL)) i++;
    }
    el.style.setProperty('--mg-i', String(Math.min(i, 5)));
    el.classList.remove('rv');
    el.classList.add('mg-r');
  });
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('mg-on'));
    return;
  }
  // Reveal at >=15% visible; reset only once fully off-screen, so nothing
  // ever visibly disappears.
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting && e.intersectionRatio >= 0.15) {
          el.classList.add('mg-on');
        } else if (!e.isIntersecting) {
          el.classList.remove('mg-on');
          el.dataset.mgFrom = e.boundingClientRect.top < 0 ? 'above' : 'below';
        }
      }),
    { threshold: [0, 0.15] },
  );
  els.forEach((el) => io.observe(el));
}

// Reveal observer
function initReveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          $(e.target).addClass('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
  $('.rv:not(.in)').each(function () {
    io.observe(this);
  });
}

initScrollSpy();
initMotionReveal();
initReveal();
