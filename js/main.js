/**
 * main.js — Portfolio Alejandro Rodríguez
 * Scroll-triggered reveal para secciones y elementos de contenido.
 * Las animaciones del hero (.reveal .d1-.d5) las maneja CSS directamente.
 */

(function () {
  'use strict';

  // Elementos que se revelan al hacer scroll
  const SCROLL_TARGETS = [
    '.section-head',
    '.about-pull',
    '.about-body',
    '.project',
    '.timeline-item',
    '.stack-col',
    '.edu-block',
    '.cert-block',
    '.stats',
  ].join(', ');

  function initScrollReveal() {
    const elements = document.querySelectorAll(SCROLL_TARGETS);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // sólo se anima una vez
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elements.forEach((el) => {
      el.classList.add('scroll-reveal');
      observer.observe(el);
    });
  }

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollReveal);
  } else {
    initScrollReveal();
  }
})();
