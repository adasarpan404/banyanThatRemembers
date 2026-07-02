export function initCorridor() {
  const corridor = document.getElementById('corridor');
  if (!corridor) return;

  const track = corridor.querySelector('.corridor__track');
  const progressBar = document.getElementById('corridor-progress-bar');
  const doorCount = document.getElementById('corridor-door-count');
  const hint = corridor.querySelector('.corridor__hint');
  const captions = corridor.querySelectorAll('.corridor__caption');
  const doors = corridor.querySelectorAll('.corridor__door');
  const images = corridor.querySelectorAll('.corridor__image');
  const fog = corridor.querySelector('.corridor__fog');
  const panels = corridor.querySelectorAll('.corridor__panel');

  if (!track) return;

  const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqMobile = window.matchMedia('(max-width: 767px)');

  let mode = null;
  let onScroll = null;
  let onResize = null;

  function isStacked() {
    return mqReduced.matches || mqMobile.matches;
  }

  function setHint() {
    if (!hint) return;
    hint.textContent = isStacked() ? 'scroll to walk ↓' : 'scroll to walk →';
  }

  function countMarkedDoors() {
    return [...doors].filter((door) => door.classList.contains('corridor__door--scribbled')).length;
  }

  function updateReduced() {
    doors.forEach((door) => door.classList.add('corridor__door--scribbled'));
    captions.forEach((cap, i) => cap.classList.toggle('corridor__caption--active', i === captions.length - 1));
    if (progressBar) progressBar.style.width = '100%';
    if (doorCount) doorCount.textContent = String(doors.length);
  }

  function updateStacked() {
    const panelList = [...panels];
    let best = { idx: 0, ratio: 0 };

    panelList.forEach((panel, idx) => {
      const rect = panel.getBoundingClientRect();
      const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const ratio = rect.height > 0 ? visible / rect.height : 0;
      if (ratio > best.ratio) best = { idx, ratio };
    });

    const progress = panelList.length > 1
      ? (best.idx + best.ratio * 0.85) / (panelList.length - 0.15)
      : best.ratio;
    const clampedProgress = Math.min(Math.max(progress, 0), 1);

    corridor.style.setProperty('--corridor-progress', clampedProgress.toFixed(3));
    track.style.transform = 'none';

    if (best.idx === 0) {
      const panel = panelList[0];
      const rect = panel.getBoundingClientRect();
      const scrolledThrough = Math.min(
        Math.max(1 - rect.bottom / (rect.height + window.innerHeight * 0.35), 0),
        1
      );
      doors.forEach((door, i) => {
        const threshold = (i + 0.5) / doors.length;
        door.classList.toggle('corridor__door--scribbled', scrolledThrough > threshold);
      });
    } else {
      doors.forEach((door) => door.classList.add('corridor__door--scribbled'));
    }

    if (doorCount) doorCount.textContent = String(countMarkedDoors());
    if (progressBar) {
      progressBar.style.width = `${clampedProgress * 100}%`;
      progressBar.parentElement?.setAttribute('aria-valuenow', String(Math.round(clampedProgress * 100)));
    }

    captions.forEach((cap, i) => {
      const visible = i === best.idx;
      cap.classList.toggle('corridor__caption--active', visible);
      cap.style.opacity = visible ? '1' : '0';
    });

    images.forEach((image, i) => {
      const offset = Math.max(0, Math.min(1, (best.idx + best.ratio * 0.5) - i));
      const scale = 1.02 + offset * 0.05;
      image.style.transform = `scale(${scale})`;
    });

    if (fog) fog.style.opacity = String(0.1 + clampedProgress * 0.25);

    corridor.classList.toggle('corridor--walking', clampedProgress > 0.06);
    corridor.classList.toggle('corridor--deep', best.idx >= 1);
    corridor.classList.toggle('corridor--at-end', best.idx === panelList.length - 1 && best.ratio > 0.45);
  }

  function updateHorizontal() {
    const rect = corridor.getBoundingClientRect();
    const scrollable = corridor.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
    const progress = scrolled / scrollable;
    const panelCount = captions.length;
    const panelProgress = progress * panelCount;
    const activePanel = Math.min(Math.floor(panelProgress), panelCount - 1);
    const panelLocal = panelProgress - activePanel;

    corridor.style.setProperty('--corridor-progress', progress.toFixed(3));

    const maxShift = track.scrollWidth - window.innerWidth;
    track.style.transform = `translate3d(${-progress * maxShift}px, 0, 0)`;

    doors.forEach((door, i) => {
      const threshold = (i + 0.6) / (doors.length + 1.5);
      door.classList.toggle('corridor__door--scribbled', progress > threshold);
    });

    if (doorCount) doorCount.textContent = String(countMarkedDoors());
    if (progressBar) {
      progressBar.style.width = `${progress * 100}%`;
      progressBar.parentElement?.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    }

    captions.forEach((cap, i) => {
      const visible = i === activePanel;
      cap.classList.toggle('corridor__caption--active', visible);
      cap.style.opacity = visible ? String(1 - panelLocal * 0.35) : '0';
    });

    images.forEach((image, i) => {
      const offset = Math.max(0, Math.min(1, panelProgress - i));
      const scale = 1.04 + offset * 0.06;
      image.style.transform = `scale(${scale})`;
    });

    if (fog) fog.style.opacity = String(0.15 + progress * 0.45);

    corridor.classList.toggle('corridor--walking', progress > 0.04);
    corridor.classList.toggle('corridor--deep', progress > 0.55);
    corridor.classList.toggle('corridor--at-end', progress > 0.94);
  }

  function teardown() {
    if (onScroll) {
      window.removeEventListener('scroll', onScroll);
      onScroll = null;
    }
    if (onResize) {
      window.removeEventListener('resize', onResize);
      onResize = null;
    }
    corridor.classList.remove('corridor--stacked');
    track.style.transform = '';
    images.forEach((image) => { image.style.transform = ''; });
    if (fog) fog.style.opacity = '';
  }

  function setup() {
    teardown();
    setHint();

    const stacked = isStacked();

    if (mqReduced.matches) {
      corridor.classList.toggle('corridor--stacked', stacked);
      updateReduced();
      return;
    }

    corridor.classList.toggle('corridor--stacked', stacked);
    onScroll = stacked ? updateStacked : updateHorizontal;
    onResize = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
  }

  mqReduced.addEventListener('change', setup);
  mqMobile.addEventListener('change', setup);
  setup();
}