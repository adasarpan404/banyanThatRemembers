export function initHorror() {
  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateDread() {
    const depth = window.scrollY / (document.body.scrollHeight - window.innerHeight || 1);
    root.style.setProperty('--dread', Math.min(depth * 1.4, 1).toFixed(3));
    document.body.classList.toggle('horror--deep', depth > 0.35);
    document.body.classList.toggle('horror--witnessed', depth > 0.72);
  }

  window.addEventListener('scroll', updateDread, { passive: true });
  updateDread();

  if (prefersReduced) return;

  const flicker = () => {
    document.body.classList.add('horror--flicker');
    window.setTimeout(() => document.body.classList.remove('horror--flicker'), 120);
  };

  const scheduleFlicker = () => {
    window.setTimeout(() => {
      if (Math.random() > 0.55) flicker();
      scheduleFlicker();
    }, 12000 + Math.random() * 18000);
  };

  scheduleFlicker();

  const canHover = window.matchMedia('(hover: hover)').matches;

  document.querySelectorAll('[data-crayon-hover]').forEach((el) => {
    if (canHover) {
      el.addEventListener('mouseenter', () => el.classList.add('horror--watching'));
      el.addEventListener('mouseleave', () => el.classList.remove('horror--watching'));
      return;
    }

    el.addEventListener('touchstart', () => {
      el.classList.add('horror--watching');
      window.setTimeout(() => el.classList.remove('horror--watching'), 1200);
    }, { passive: true });
  });
}