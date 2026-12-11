/* ==========================================================================
   SHINECORTINAS — ATELIER JS DAS PÁGINAS INTERNAS
   Header dinâmico (transparente → pedra) + Menu de tela cheia + Reveal calmo
   ========================================================================== */
(function () {
  'use strict';

  function track(ev, params) {
    var payload = Object.assign({ pagina: location.pathname }, params || {});
    try {
      if (window.zaraz && typeof window.zaraz.track === 'function') {
        window.zaraz.track(ev, payload);
        return;
      }
    } catch (_) {}
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: ev }, payload));
    } catch (_) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    var header = document.getElementById('a-header');
    var hero = document.querySelector('.sl-hero');
    var hasDarkHero = Boolean(hero && !hero.classList.contains('sl-hero--light'));

    if (!hasDarkHero) {
      document.body.classList.add('has-solid-header');
      if (header) header.classList.add('is-solid');
    } else {
      var syncHeader = function () {
        if (!header || !hero) return;
        var threshold = Math.max(70, hero.offsetHeight - 90);
        header.classList.toggle('is-solid', window.scrollY > threshold);
      };
      syncHeader();
      window.addEventListener('scroll', syncHeader, { passive: true });
    }

    /* Menu de tela cheia */
    var overlay = document.getElementById('a-menu-overlay');
    function setMenu(open) {
      if (!overlay) return;
      overlay.classList.toggle('is-open', open);
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) track('shine_menu_aberto', {});
    }

    document.querySelectorAll('[data-open-menu]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMenu(true); });
    });
    document.querySelectorAll('[data-close-menu]').forEach(function (btn) {
      btn.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') setMenu(false);
    });

    /* Reveal suave nas seções .sl-reveal */
    var reveals = document.querySelectorAll('.sl-reveal');
    if (reveals.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  });
})();
