export function initCrayonDraw() {
  const paths = document.querySelectorAll('.crayon-path');
  if (!paths.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  paths.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = prefersReduced ? 0 : length;
  });

  if (prefersReduced) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('crayon-path--drawn');
        }
      });
    },
    { threshold: 0.3 }
  );

  paths.forEach((path) => observer.observe(path));
}

export function initCrayonHover() {
  const canHover = window.matchMedia('(hover: hover)').matches;

  document.querySelectorAll('[data-crayon-hover]').forEach((el) => {
    if (canHover) {
      el.addEventListener('mouseenter', () => el.classList.add('crayon-hover--active'));
      el.addEventListener('mouseleave', () => el.classList.remove('crayon-hover--active'));
      return;
    }

    el.addEventListener('touchstart', () => {
      el.classList.add('crayon-hover--active');
      window.setTimeout(() => el.classList.remove('crayon-hover--active'), 900);
    }, { passive: true });
  });
}