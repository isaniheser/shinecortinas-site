/* ==========================================================================
   SHINECORTINAS — ATELIER ARCHITETTURA JS
   Header dinâmico · Estudo tátil de luz · Cinema overlay · Menu tela cheia
   ========================================================================== */
(function () {
  'use strict';

  var NUMBER = '5524993298763';

  function track(ev, params) {
    var payload = Object.assign({ pagina: location.pathname }, params || {});
    try {
      if (window.zaraz && typeof window.zaraz.track === 'function') {
        window.zaraz.track(ev, payload);
        return;
      }
    } catch (e) {}
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: ev }, payload));
    } catch (e) {}
  }

  function waHref(text) {
    return 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text);
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* 1. Hero fade settle */
    var hero = document.getElementById('top');
    if (hero) {
      requestAnimationFrame(function () { hero.classList.add('is-ready'); });
    }

    /* 2. Header transparente → pedra sólida após passar o hero */
    var header = document.getElementById('a-header');
    function syncHeader() {
      if (!header || !hero) return;
      var threshold = Math.max(80, hero.offsetHeight - 100);
      header.classList.toggle('is-solid', window.scrollY > threshold);
    }
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });

    /* 3. Reveal editorial calmo */
    var reveals = document.querySelectorAll('.a-reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }

    /* 4. ESTUDO TÁTIL DE LUZ (arrastar na foto ou tocar nos 3 modos) */
    var stage = document.getElementById('a-light-stage');
    var shade = document.getElementById('a-light-shade');
    var readout = document.getElementById('a-light-readout-text');
    var modeBtns = document.querySelectorAll('[data-light-mode]');

    var MODES = {
      voil: {
        pct: 86,
        text: '<strong>Toque de Linho + Forro Translúcido:</strong> trama leve de caimento fluido que suaviza a luz direta, preserva a claridade natural da sala e garante privacidade durante o dia.'
      },
      semi: {
        pct: 48,
        text: '<strong>Semi Blackout 70%:</strong> cria penumbra acolhedora para salas de estar e leitura, suavizando o brilho intenso sem escurecer completamente o ambiente.'
      },
      total: {
        pct: 0,
        text: '<strong>Blackout 100%:</strong> escuro absoluto (breu real) com bloqueio total da passagem de luz pelo material mesmo em tons claros e redução térmica medida de 5 a 6 °C.'
      }
    };

    function applySplit(pct, animate) {
      if (!stage) return;
      var clamped = Math.max(0, Math.min(100, pct));
      stage.classList.toggle('is-animating', Boolean(animate));
      stage.style.setProperty('--split', clamped + '%');

      // Quanto mais para a esquerda (0% = totalmente fechado), mais escuro até breu total (1.00)
      var closedRatio = (100 - clamped) / 100;
      var alpha;
      if (closedRatio >= 0.88) {
        alpha = 0.995; // breu total 100%
      } else if (closedRatio >= 0.40) {
        alpha = 0.62 + ((closedRatio - 0.40) / 0.48) * 0.375;
      } else {
        alpha = 0.16 + (closedRatio / 0.40) * 0.46;
      }
      if (shade) shade.style.background = 'rgba(2, 4, 3, ' + alpha.toFixed(3) + ')';
      stage.style.setProperty('--glow', Math.max(0, 1 - closedRatio * 1.15).toFixed(2));

      var activeKey = closedRatio < 0.34 ? 'voil' : closedRatio < 0.78 ? 'semi' : 'total';
      modeBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-light-mode') === activeKey);
      });
      if (readout && MODES[activeKey]) {
        readout.innerHTML = MODES[activeKey].text;
      }
    }

    if (stage) {
      applySplit(50, false);
      var dragging = false;
      function updateFromClientX(clientX) {
        var rect = stage.getBoundingClientRect();
        var pct = ((clientX - rect.left) / rect.width) * 100;
        applySplit(pct, false);
      }
      stage.addEventListener('pointerdown', function (ev) {
        dragging = true;
        stage.classList.remove('is-animating');
        try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
        updateFromClientX(ev.clientX);
      });
      stage.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        updateFromClientX(ev.clientX);
      });
      stage.addEventListener('pointerup', function () {
        if (dragging) {
          dragging = false;
          track('shine_estudo_luz', { acao: 'arraste' });
        }
      });
      stage.addEventListener('pointercancel', function () { dragging = false; });

      modeBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-light-mode');
          if (!MODES[key]) return;
          applySplit(MODES[key].pct, true);
          track('shine_estudo_luz', { modo: key });
        });
      });
    }

    /* 5. DEPOIMENTOS REAIS DO GOOGLE (SELETOR 01 / 03) */
    var REVIEWS = [
      {
        text: '"Atendimento ágil, entrega rápida e cortinas impecáveis. Senhor Isani empresário sério. Fiz uma escolha errada e ele resolveu meu problema sem nenhuma burocracia! Espetacular!"',
        author: 'Marcio Rocha'
      },
      {
        text: '"EXCELÊNCIA! Desde a visita técnica inicial, passando pelo orçamento, cumprimento de prazo de entrega, instalação e pós venda, tudo feito com muita excelência, empatia e compromisso."',
        author: 'Amanda Rocha da Silva'
      },
      {
        text: '"Essa já é a segunda vez que escolho a empresa, e novamente fiquei muito satisfeita com o atendimento, cuidado e qualidade do serviço prestado. As cortinas ficaram impecáveis."',
        author: 'Marcio Soares'
      }
    ];
    var revIdx = 0;
    var qText = document.getElementById('a-quote-text');
    var qAuthor = document.getElementById('a-quote-author');
    var qCount = document.getElementById('a-quote-count');

    function renderReview() {
      var r = REVIEWS[revIdx];
      if (qText) qText.textContent = r.text;
      if (qAuthor) qAuthor.textContent = r.author;
      if (qCount) qCount.textContent = '0' + (revIdx + 1) + ' / 0' + REVIEWS.length;
    }
    var prevBtn = document.getElementById('a-quote-prev');
    var nextBtn = document.getElementById('a-quote-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { revIdx = (revIdx - 1 + REVIEWS.length) % REVIEWS.length; renderReview(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { revIdx = (revIdx + 1) % REVIEWS.length; renderReview(); });

    /* 6. MENU DE TELA CHEIA */
    var menuOverlay = document.getElementById('a-menu-overlay');
    function setMenu(open) {
      if (!menuOverlay) return;
      menuOverlay.classList.toggle('is-open', open);
      menuOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) track('shine_menu_aberto', {});
    }
    document.querySelectorAll('[data-open-menu]').forEach(function (b) {
      b.addEventListener('click', function () { setMenu(true); });
    });
    document.querySelectorAll('[data-close-menu]').forEach(function (b) {
      b.addEventListener('click', function () { setMenu(false); });
    });

    /* 7. CINEMA OVERLAY (VÍDEOS REAIS DAS OBRAS DENTRO DO SITE) */
    var cinema = document.getElementById('a-cinema');
    var cinemaTitle = document.getElementById('a-cinema-title');
    var cinemaFrame = document.getElementById('a-cinema-frame');
    var cinemaWa = document.getElementById('a-cinema-wa');

    function closeCinema() {
      if (!cinema) return;
      cinema.classList.remove('is-open');
      if (cinemaFrame) cinemaFrame.innerHTML = '';
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-video-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vid = btn.getAttribute('data-video-id');
        var title = btn.getAttribute('data-video-title') || 'Obra real ShineCortinas';
        var msg = btn.getAttribute('data-video-wa') || 'Olá! Assisti ao vídeo de uma obra da Shine e quero planejar meu projeto sob medida.';
        if (cinemaTitle) cinemaTitle.textContent = title;
        if (cinemaFrame) {
          var cleanId = String(vid || '').replace(/[^a-zA-Z0-9_-]/g, '');
          cinemaFrame.innerHTML = '<iframe src="https://customer-zheg6rb9ddhx9h8y.cloudflarestream.com/' + cleanId + '/iframe?autoplay=true&muted=false&preload=true" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;" allowfullscreen title="' + title.replace(/"/g, '&quot;') + '"></iframe>';
        }
        if (cinemaWa) {
          cinemaWa.href = waHref(msg);
          cinemaWa.setAttribute('data-wa-raw-text', msg);
        }
        if (cinema) cinema.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        track('shine_video_play', { titulo: title });
      });
    });

    document.querySelectorAll('[data-close-cinema]').forEach(function (b) {
      b.addEventListener('click', closeCinema);
    });
    if (cinema) {
      cinema.addEventListener('click', function (ev) { if (ev.target === cinema) closeCinema(); });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { setMenu(false); closeCinema(); }
    });
  });
})();
