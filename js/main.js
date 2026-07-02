import { renderPage } from './render.js';
import { initCrayonDraw, initCrayonHover } from './crayon.js';
import { initCorridor } from './corridor.js';
import { initFogEvolving } from './fog.js';
import { initHorror } from './horror.js';

function initNav() {
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = [...navLinks].map((link) => document.getElementById(link.getAttribute('href')?.slice(1)));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.filter(Boolean).forEach((section) => observer.observe(section));
}

document.addEventListener('DOMContentLoaded', () => {
  renderPage();
  initCrayonDraw();
  initCrayonHover();
  initCorridor();
  initFogEvolving();
  initHorror();
  initNav();
});