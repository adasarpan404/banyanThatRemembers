export function initFogEvolving() {
  const section = document.getElementById('fog');
  if (!section) return;

  const images = section.querySelectorAll('.fog__stage');
  const paragraphs = section.querySelectorAll('.fog__passage > p');
  if (!images.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function update() {
    const rect = section.getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.5), 0), 1);

    const stageIndex = Math.min(Math.floor(progress * images.length), images.length - 1);

    images.forEach((img, i) => {
      img.classList.toggle('fog__stage--active', i === stageIndex);
      if (!prefersReduced) {
        img.style.opacity = i === stageIndex ? 1 : 0;
      }
    });

    paragraphs.forEach((p, i) => {
      const pProgress = (progress * paragraphs.length) - i;
      p.classList.toggle('fog__passage--visible', pProgress > 0.2);
      if (!prefersReduced && pProgress > 0.2) {
        const crayonIntensity = Math.min(pProgress, 1);
        p.style.setProperty('--crayon-intensity', crayonIntensity);
      }
    });
  }

  if (prefersReduced) {
    images[images.length - 1]?.classList.add('fog__stage--active');
    paragraphs.forEach((p) => p.classList.add('fog__passage--visible'));
    return;
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}