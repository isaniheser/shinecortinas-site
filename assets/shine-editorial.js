/* ==========================================================================
   SHINECORTINAS — EDITORIAL CLEAN JS (BENTO 4+4, CONSULTOR, GAVETAS E ZARAZ)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_FAVS = 'shine.favoritos';
  var STORAGE_JOURNEY = 'shine.jornada';
  var NUMBER = '5524993298763';

  var saved = new Set();
  var activeGroup = 'all';
  var visibleLimit = 4;
  var currentCaseId = null;
  var diagState = { room: 'estar', vao: 'cortineiro' };

  var journey = { consultor: null, obras: [], videos: [], artigos: [] };

  function loadState() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_FAVS) || '[]');
      if (Array.isArray(raw)) raw.forEach(function (id) { if (id) saved.add(String(id)); });
    } catch (e) {}
    try {
      var j = JSON.parse(sessionStorage.getItem(STORAGE_JOURNEY) || 'null');
      if (j && typeof j === 'object') {
        if (j.consultor) journey.consultor = j.consultor;
        if (Array.isArray(j.obras)) journey.obras = j.obras.slice(-4);
        if (Array.isArray(j.videos)) journey.videos = j.videos.slice(-3);
      }
    } catch (e) {}
    window.shineJourney = journey;
  }

  function saveState() {
    window.shineJourney = journey;
    try { localStorage.setItem(STORAGE_FAVS, JSON.stringify(Array.from(saved))); } catch (e) {}
    try { sessionStorage.setItem(STORAGE_JOURNEY, JSON.stringify(journey)); } catch (e) {}
  }

  function track(eventName, params) {
    var payload = Object.assign({ pagina: location.pathname }, params || {});
    try {
      if (window.zaraz && typeof window.zaraz.track === 'function') {
        window.zaraz.track(eventName, payload);
        return;
      }
    } catch (e) {}
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
    } catch (e) {}
  }

  function waUrl(text) {
    return 'https://wa.me/' + NUMBER + '?text=' + encodeURIComponent(text);
  }

  /* ---------- CATÁLOGO DE OBRAS REAIS E SOLUÇÕES ---------- */
  var CASES = {
    duplo: {
      kicker: 'Obra real · Volta Redonda',
      title: 'Hall de pé-direito duplo em Wave',
      img: '/hall-wave-volta-redonda-800.avif?v=2',
      videoId: 'c9058bc905c6e533b7a31c6013677fbe',
      videoTitle: 'Volta Redonda · Acabamento de bainha a 1 cm do piso',
      prob: 'Um vão alto de entrada pedia escala do teto ao piso, sem deixar a onda perder o desenho nem pesar no ambiente.',
      sol: 'Cortina Prega Wave em tecido encorpado de 170 g/m² confeccionado sob medida no ateliê, com caimento uniforme e bainha ajustada a 1 cm do piso.',
      pageUrl: '/cortina-wave/',
      pageLabel: 'Ver detalhes sobre Cortina Wave',
      wa: 'Olá! Vi o projeto de pé-direito duplo em Volta Redonda no site da Shine e quero planejar um projeto sob medida.'
    },
    resende_real: {
      kicker: 'Obra real · Motorização',
      title: 'Cortina Wave motorizada sob medida',
      img: '/poster-cortina-motorizada-wave-resende.avif',
      videoId: 'bf8afe030678afeb1e9bb2ebc369d4c4',
      videoTitle: 'Cortina Wave Motorizada em movimento',
      prob: 'Vão amplo e pesado onde abrir a cortina manualmente todos os dias forçava o trilho e desorganizava o tecido.',
      sol: 'Trilho motorizado silencioso com acionamento por controle remoto, Alexa e toque leve no tecido, com garantia de até 5 anos.',
      pageUrl: '/cortina-motorizada/',
      pageLabel: 'Ver detalhes sobre Cortina Motorizada',
      wa: 'Olá! Vi a Cortina Wave Motorizada no site da Shine e quero planejar um projeto sob medida.'
    },
    madeira: {
      kicker: 'Obra real · Barra Mansa',
      title: 'Persiana horizontal de madeira 50 mm',
      img: '/madeira-sq.avif',
      videoId: 'e5cbe78a24295d14cfa224fbc07fe627',
      videoTitle: 'Barra Mansa · Persiana Horizontal de Madeira 50 mm',
      prob: 'O ambiente precisava controlar a luz direta sem perder o calor visual e a imponência da arquitetura.',
      sol: 'Persiana horizontal em lâminas de 50 mm feita sob medida para o vão, instalada pela equipe própria da Shine.',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre Persianas Sob Medida',
      wa: 'Olá! Vi a Persiana de Madeira 50 mm instalada em Barra Mansa e quero planejar um projeto parecido.'
    },
    solar: {
      kicker: 'Solução sob medida · Varanda',
      title: 'Persiana Rolô Tela Solar corta-calor',
      img: '/tela-solar-sq.avif',
      videoId: '43fabc4ce7fc6528fc8a1594bad09a96',
      videoTitle: 'Persiana Rolô Screen Motorizada em funcionamento',
      prob: 'Sol forte aquecendo a varanda gourmet e gerando ofuscamento, mas sem querer fechar completamente a vista externa.',
      sol: 'Persiana Rolô em Tela Solar com fibra de vidro, que filtra raios UV e reduz o calor em até cerca de 11 °C preservando a vista.',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre Tela Solar',
      wa: 'Olá! Vi a Persiana Rolô Tela Solar no site da Shine e quero planejar o projeto da minha varanda.'
    },
    wave: {
      kicker: 'Solução sob medida · Sala de estar',
      title: 'Cortina Wave em toque de linho',
      img: '/cortina-sob-medida.avif',
      prob: 'A sala parecia inacabada e a claridade direta incomodava no sofá durante a tarde.',
      sol: 'Cortina Wave nas proporções 2:1 a 3:1 em tecido encorpado acima de 170 g/m² com toque de linho e forro translúcido independente.',
      pageUrl: '/cortina-wave/',
      pageLabel: 'Ver detalhes sobre Cortina Wave',
      wa: 'Olá! Vi a Cortina Wave para sala no site da Shine e quero planejar um projeto sob medida.'
    },
    blackout: {
      kicker: 'Solução sob medida · Quarto e Sala de TV',
      title: 'Cortina de tecido com Blackout 100%',
      img: '/blackouts-tecnicos.avif',
      prob: 'A claridade da manhã atrapalhava o descanso e o calor da tarde aquecia demais o quarto.',
      sol: 'Cortina decorativa à frente combinada com forro Blackout 100% que veda a luz mesmo em tons claros e reduz de 5 a 6 °C no ambiente.',
      pageUrl: '/blackout-e-forros/',
      pageLabel: 'Ver detalhes sobre Blackout e Forros',
      wa: 'Olá! Vi a solução de Blackout 100% no site da Shine e quero planejar para o meu quarto ou sala de TV.'
    },
    bainha: {
      kicker: 'Obra real · Volta Redonda',
      title: 'Ajuste de bainha a 1 cm do piso',
      img: '/poster-ajuste-bainha-em-casa-alfaiataria.avif',
      videoId: 'c9058bc905c6e533b7a31c6013677fbe',
      videoTitle: 'Ajuste de bainha com acabamento de alfaiataria',
      prob: 'Pisos e tetos raramente são 100% nivelados. Cortinas prontas acabam arrastando de um lado e ficando curtas do outro.',
      sol: 'Medição a laser em múltiplos pontos e acabamento de alfaiataria com bainha proporcional ao pé-direito, finalizada a 1 cm do piso.',
      pageUrl: '/metodo/',
      pageLabel: 'Conhecer o método do ateliê',
      wa: 'Olá! Vi o acabamento de bainha a 1 cm do piso no site da Shine e quero planejar meu projeto.'
    },
    pregamacho: {
      kicker: 'Alfaiataria sob medida · Sala clássica',
      title: 'Prega Fêmea, Prega Macho e Franzida',
      img: '/linha-puro-800.avif?v=2',
      prob: 'Ambientes clássicos ou integrados que pedem volume elegante e acabamento artesanal do teto ao chão.',
      sol: 'Confecção própria no ateliê com tecidos encorpados e maleáveis, alinhados com o estofado e o tapete do ambiente.',
      pageUrl: '/cortinas/',
      pageLabel: 'Ver modelos de Cortinas Sob Medida',
      wa: 'Olá! Vi os modelos de alfaiataria no site da Shine e quero planejar as cortinas da minha casa.'
    },
    motor: {
      kicker: 'Automação · Controle e Alexa',
      title: 'Automação silenciosa para grandes vãos',
      img: '/automacao-sq.avif',
      videoId: 'bf8afe030678afeb1e9bb2ebc369d4c4',
      videoTitle: 'Automação de cortinas em pé-direito duplo',
      prob: 'Janelas amplas ou pé-direito duplo que exigem conforto diário e durabilidade mecânica.',
      sol: 'Motores elétricos ou a bateria (mediante consulta), integração com Alexa e Google Home e garantia de até 5 anos.',
      pageUrl: '/cortina-motorizada/',
      pageLabel: 'Ver detalhes sobre Automação',
      wa: 'Olá! Quero saber mais sobre cortina ou persiana motorizada sob medida para minha casa.'
    },
    aluminio: {
      kicker: 'Solução sob medida · Cozinha e Escritório',
      title: 'Persiana Horizontal 50 mm e 16 mm',
      img: '/persiana-motorizada-sq.avif',
      prob: 'Áreas com umidade, vapor ou necessidade de controle fino de reflexo em telas.',
      sol: 'Lâminas sob medida em 50 mm (imponência para escritórios) ou 16 mm (praticidade e fácil limpeza para banheiros e cozinhas).',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre Persianas',
      wa: 'Olá! Quero planejar persianas horizontais sob medida com a equipe da Shine.'
    },
    mostruario: {
      kicker: 'Atendimento em domicílio · Equipe própria',
      title: 'Escolha dos tecidos na luz real da sua sala',
      img: '/poster-experiencia-tecidos-alfaiataria.avif',
      videoId: '77a0dba5ef28b998dc81c346352e9a2f',
      videoTitle: 'Experiência de escolha de tecidos em domicílio',
      prob: 'Na tela do celular ou dentro de uma loja com iluminação artificial, o tecido nunca parece igual ao que ficará na sua janela.',
      sol: 'Levamos o mostruário selecionado até a sua casa após o alinhamento inicial para você sentir a gramatura e ver o tom na luz real.',
      pageUrl: '/metodo/',
      pageLabel: 'Ver como funciona o atendimento',
      wa: 'Olá! Quero conversar com um especialista da Shine para planejar meu projeto sob medida.'
    },
    lavagem: {
      kicker: 'Manutenção · Exclusivo cortinas de tecido',
      title: 'Lavagem e secagem vertical de cortinas',
      img: '/lavagem-vertical-cortinas-800.avif',
      prob: 'Lavanderias comuns amassam, encolhem o tecido e fazem a cortina perder o caimento original.',
      sol: 'Retiramos e reinstalamos em casa (Volta Redonda, Barra Mansa, Pinheiral e região), lavamos na vertical, revisamos deslizantes e ajustamos bainha se necessário.',
      pageUrl: '/lavagem-de-cortinas/',
      pageLabel: 'Ver detalhes sobre Lavagem Vertical',
      wa: 'Olá! Quero solicitar uma avaliação de lavagem vertical para minhas cortinas de tecido.'
    }
  };

  /* ---------- CONSULTOR DO ISANI ---------- */
  var ROOMS = {
    estar: {
      label: 'Sala de Estar',
      img: '/cortina-sob-medida.avif',
      title: 'Cortina Wave em tecido encorpado',
      quote: '"Na sala de estar, a cortina funciona como pano de fundo e precisa conversar com o estofado ou o tapete. Indico tecido acima de 170 g/m² com toque de linho (até 10% de linho ou 100% poliéster que imita linho), que desce alinhado e não amarrota fácil."',
      pageUrl: '/cortina-wave/',
      pageLabel: 'Ver detalhes técnicos sobre Cortina Wave'
    },
    tv: {
      label: 'Sala de TV',
      img: '/blackouts-tecnicos.avif',
      title: 'Cortina de tecido com Blackout 100%',
      quote: '"Na maioria das salas de TV prefiro cortina de tecido em vez de persiana rolô, porque veda muito melhor nas laterais e melhora a acústica. No blackout 100%, até um tecido branco ou areia bloqueia totalmente a luz e reduz de 5 a 6 °C no ambiente."',
      pageUrl: '/blackout-e-forros/',
      pageLabel: 'Ver detalhes sobre Blackout 100% e 70%'
    },
    quarto: {
      label: 'Quarto e Suíte',
      img: '/linha-puro-800.avif?v=2',
      title: 'Voil ou Toque de Linho + Forro Blackout',
      quote: '"Para dormir no escuro real sem pesar a decoração durante o dia, combinamos cortina decorativa à frente com forro blackout 100% atrás (ou 70% se você preferir penumbra suave). Quando solicitado, usamos trilho triplo com transpasse central de 15 cm."',
      pageUrl: '/blackout-e-forros/',
      pageLabel: 'Ver detalhes sobre forros para quarto'
    },
    varanda: {
      label: 'Varanda Gourmet',
      img: '/tela-solar-sq.avif',
      title: 'Persiana Rolô em Tela Solar (Screen)',
      quote: '"Na varanda você quer cortar o sol forte sem abrir mão da vista. As persianas com fibra de vidro, como a Screen e a Pinpoint, filtram os raios UV e chegam a reduzir até cerca de 11 °C no ambiente, com acabamento limpo e sob medida."',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre Tela Solar'
    },
    office: {
      label: 'Escritório',
      img: '/madeira-sq.avif',
      title: 'Persiana Horizontal 50 mm ou Double Vision',
      quote: '"Para escritórios sofisticados, a Horizontal de Madeira 50 mm traz imponência e controle preciso de reflexo na tela. Se a proposta for mais contemporânea, a Double Vision ou a Romana entregam privacidade e conforto visual o dia inteiro."',
      pageUrl: '/persianas/',
      pageLabel: 'Ver modelos para escritório'
    },
    cozinha: {
      label: 'Cozinha',
      img: '/persiana-motorizada-sq.avif',
      title: 'Rolô Tela Solar ou Horizontal de Alumínio',
      quote: '"Na cozinha o segredo é escolher material lavável que não acumule gordura nem perca o alinhamento. A Rolô Tela Solar 5% ou a Horizontal de Alumínio resolvem a claridade com manutenção simples."',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre persianas sob medida'
    },
    banheiro: {
      label: 'Banheiro',
      img: '/persiana-motorizada-sq.avif',
      title: 'Rolô ou Horizontal de Alumínio 16 mm',
      quote: '"Em áreas com vapor e umidade constante, indicamos Persiana Rolô ou Horizontal de Alumínio de 16 mm. São materiais resistentes, que secam rápido e mantêm a privacidade sem estragar com o tempo."',
      pageUrl: '/persianas/',
      pageLabel: 'Ver detalhes sobre persianas para áreas úmidas'
    }
  };

  var VAOS = {
    cortineiro: {
      label: 'Com cortineiro de gesso',
      title: 'No seu cortineiro de gesso:',
      text: 'Pedimos vão livre mínimo de 15 × 15 cm para a onda correr livre (18 a 20 cm para cortina dupla com forro), com bainha ajustada a 1 cm do piso.'
    },
    semgesso: {
      label: 'Sem gesso (parede ou teto)',
      title: 'Sem cortineiro de gesso:',
      text: 'Para vãos acima de 2,00 m de largura, indico o Tubo Suíço (trilho disfarçado de varão). A cortina desliza por baixo sem travar no suporte central.'
    },
    duplo: {
      label: 'Pé-direito duplo',
      title: 'Em pé-direito duplo:',
      text: 'Indico motorização sem pensar duas vezes. O trilho motorizado protege o tecido do peso, aceita abertura manual na falta de luz e tem garantia de até 5 anos.'
    }
  };

  var BLOG = {
    cortineiro: {
      kicker: 'Guia de obra · Por Isani Oliveira',
      title: 'Qual a medida ideal do cortineiro de gesso para Cortina Wave?',
      url: '/blog/altura-ideal-da-cortina/',
      html: '<p><strong>1. Mínimo técnico (15 × 15 cm):</strong> para a Cortina Wave correr livre nas proporções 2:1, 2,5:1 ou 3:1 sem amassar no vidro, pedimos no mínimo 15 cm de profundidade por 15 cm de altura interna.</p><p><strong>2. Trilho duplo com forro:</strong> deixe entre 18 e 20 cm de largura livre. Caso o forro traseiro também seja Wave, são necessários 11 cm de distância entre os trilhos.</p><p><strong>3. Bainha:</strong> a barra ideal termina a 1 cm do piso, com bainha proporcional à altura do pé-direito.</p>',
      wa: 'Olá! Li o guia sobre medidas de cortineiro no site da Shine e quero tirar uma dúvida sobre a minha obra.'
    },
    forros: {
      kicker: 'Guia técnico · Por Isani Oliveira',
      title: 'Blackout 100%, 70% ou Forro Translúcido: qual escolher?',
      url: '/blog/tipos-de-forro-para-cortina/',
      html: '<p><strong>Forro translúcido:</strong> dá privacidade diurna e protege o tecido decorativo (gabardine, tergal, cetim, microfibra).</p><p><strong>Blackout 70% (semi blackout):</strong> deixa o ambiente em penumbra. Nele, cores mais claras deixam passar mais claridade que tons escuros.</p><p><strong>Blackout 100%:</strong> bloqueia totalmente a passagem de luz pelo material mesmo em branco ou areia, com redução térmica medida de 5 a 6 °C.</p>',
      wa: 'Olá! Li o guia sobre forros e blackout no site da Shine e quero planejar as cortinas da minha casa.'
    },
    motorizada: {
      kicker: 'Automação · Por Isani Oliveira',
      title: 'Cortina motorizada elétrica ou a bateria: o que prever?',
      url: '/blog/por-que-escolher-cortina-motorizada/',
      html: '<p><strong>Trilho motorizado de tecido:</strong> pode ser aberto manualmente se acabar a energia e conta com função de toque leve (um pequeno puxão aciona o motor automaticamente).</p><p><strong>Motor a bateria:</strong> disponível para alguns modelos mediante consulta, com carga média de 6 meses conforme o uso, ideal quando não há ponto elétrico pronto.</p><p><strong>Garantia:</strong> até 5 anos nos projetos motorizados instalados pela equipe própria da Shine.</p>',
      wa: 'Olá! Li o guia de cortina motorizada no site da Shine e quero planejar um projeto sob medida.'
    }
  };

  /* ---------- RENDER BENTO PROGRESSIVO (4 POR VEZ) ---------- */
  function renderGrid() {
    var tiles = Array.prototype.slice.call(document.querySelectorAll('#e-cases-grid .e-tile'));
    var matched = tiles.filter(function (el) {
      if (activeGroup === 'all') return true;
      var cats = (el.getAttribute('data-cat') || '').split(/\s+/);
      return cats.indexOf(activeGroup) !== -1;
    });

    tiles.forEach(function (el) {
      el.classList.add('is-hidden');
      el.classList.remove('bento-0', 'bento-1', 'bento-2', 'bento-3');
    });

    var shown = matched.slice(0, visibleLimit);
    shown.forEach(function (el, idx) {
      el.classList.remove('is-hidden');
      el.classList.add('bento-' + (idx % 4));
    });

    var countEl = document.getElementById('e-bento-count');
    if (countEl) {
      countEl.textContent = 'Mostrando ' + shown.length + ' de ' + matched.length + ' projetos';
    }

    var moreBtn = document.getElementById('e-load-more');
    var lessBtn = document.getElementById('e-show-less');
    if (moreBtn) {
      var remaining = matched.length - shown.length;
      if (remaining > 0) {
        moreBtn.style.display = 'inline-flex';
        moreBtn.textContent = 'Ver mais projetos (+' + Math.min(4, remaining) + ')';
      } else {
        moreBtn.style.display = 'none';
      }
    }
    if (lessBtn) {
      lessBtn.style.display = (shown.length > 4) ? 'inline-flex' : 'none';
    }
  }

  function syncSavedUI() {
    var count = saved.size;
    document.querySelectorAll('.e-tile').forEach(function (tile) {
      var id = tile.getAttribute('data-id');
      var btn = tile.querySelector('.e-tile__heart');
      if (btn) btn.classList.toggle('is-saved', saved.has(id));
    });

    var sheetSave = document.getElementById('e-sheet-save');
    if (sheetSave && currentCaseId) {
      var isS = saved.has(currentCaseId);
      sheetSave.classList.toggle('is-saved', isS);
      sheetSave.textContent = isS ? 'Salvo nas referências' : 'Salvar referência';
    }

    var hdrSaved = document.getElementById('e-header-saved');
    var hdrCount = document.getElementById('e-header-saved-count');
    if (hdrSaved && hdrCount) {
      hdrSaved.classList.toggle('has-items', count > 0);
      hdrCount.textContent = count === 1 ? '1 salvo' : count + ' salvos';
    }

    var tabBadge = document.getElementById('e-tab-count');
    if (tabBadge) {
      tabBadge.textContent = String(count);
      tabBadge.classList.toggle('is-zero', count === 0);
    }

    var menuSaved = document.getElementById('e-menu-saved');
    if (menuSaved) {
      menuSaved.textContent = 'Minhas referências (' + count + ')';
    }

    var bar = document.getElementById('e-saved-bar');
    var barText = document.getElementById('e-saved-text');
    var barWa = document.getElementById('e-saved-wa');
    if (bar && barText && barWa) {
      bar.classList.toggle('is-visible', count > 0);
      if (count > 0) {
        var names = Array.from(saved).map(function (id) { return CASES[id] ? CASES[id].title : id; });
        barText.textContent = names.slice(0, 3).join(' · ') + (names.length > 3 ? ' (+' + (names.length - 3) + ')' : '');
        barWa.href = waUrl('Olá! Salvei estas referências no site da Shine e quero planejar meu projeto sob medida: ' + names.join(', ') + '.');
        barWa.setAttribute('data-wa-raw-text', 'Olá! Salvei estas referências no site da Shine e quero planejar meu projeto sob medida: ' + names.join(', ') + '.');
      }
    }
  }

  function toggleSave(id) {
    if (!id) return;
    if (saved.has(id)) {
      saved.delete(id);
    } else {
      saved.add(id);
      track('shine_favorito', { obra_id: id });
    }
    saveState();
    syncSavedUI();
  }

  /* ---------- CONSULTOR DO ISANI ---------- */
  function renderConsultor() {
    var r = ROOMS[diagState.room] || ROOMS.estar;
    var v = VAOS[diagState.vao] || VAOS.cortineiro;

    document.querySelectorAll('[data-diag-room]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-diag-room') === diagState.room);
    });
    document.querySelectorAll('[data-diag-vao]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-diag-vao') === diagState.vao);
    });

    var tag = document.getElementById('e-diag-tag');
    var img = document.getElementById('e-diag-img');
    var title = document.getElementById('e-diag-title');
    var quote = document.getElementById('e-diag-quote');
    var vaoLabel = document.getElementById('e-diag-vao-label');
    var vaoText = document.getElementById('e-diag-vao-text');
    var link = document.getElementById('e-diag-link');
    var wa = document.getElementById('e-diag-wa');

    if (tag) tag.textContent = r.label + ' · ' + v.label;
    if (img) img.src = r.img;
    if (title) title.textContent = r.title;
    if (quote) quote.textContent = r.quote;
    if (vaoLabel) vaoLabel.textContent = v.title + ' ';
    if (vaoText) vaoText.textContent = v.text;
    if (link) { link.href = r.pageUrl; link.textContent = r.pageLabel; }
    if (wa) {
      var msg = 'Olá! Usei o Consultor do Isani no site da Shine para ' + r.label + ' (' + v.label + ': ' + r.title + ') e quero planejar meu projeto sob medida.';
      wa.href = waUrl(msg);
      wa.setAttribute('data-wa-raw-text', msg);
    }
  }

  /* ---------- MODAIS (GAVETAS) ---------- */
  function lockBody() {
    var open = document.querySelector('.e-modal.is-open');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function closeAllModals() {
    document.querySelectorAll('.e-modal.is-open').forEach(function (m) { m.classList.remove('is-open'); });
    var vbox = document.getElementById('e-video-box');
    if (vbox) vbox.innerHTML = '';
    lockBody();
  }

  function openCase(id) {
    var item = CASES[id];
    if (!item) return;
    currentCaseId = id;

    document.getElementById('e-sheet-img').src = item.img;
    document.getElementById('e-sheet-kicker').textContent = item.kicker;
    document.getElementById('e-sheet-title').textContent = item.title;
    document.getElementById('e-sheet-prob').textContent = item.prob;
    document.getElementById('e-sheet-sol').textContent = item.sol;

    var link = document.getElementById('e-sheet-link');
    link.href = item.pageUrl;
    link.textContent = item.pageLabel + ' →';

    var wa = document.getElementById('e-sheet-wa');
    wa.href = waUrl(item.wa);
    wa.setAttribute('data-wa-raw-text', item.wa);

    var vbtn = document.getElementById('e-sheet-video-btn');
    if (item.videoId) {
      vbtn.style.display = 'inline-flex';
      vbtn.onclick = function () {
        closeAllModals();
        openVideo(item.videoTitle || item.title, item.videoId, item.wa);
      };
    } else {
      vbtn.style.display = 'none';
      vbtn.onclick = null;
    }

    if (journey.obras.indexOf(item.title) === -1) {
      journey.obras.push(item.title);
      if (journey.obras.length > 4) journey.obras.shift();
      saveState();
    }
    track('shine_obra_aberta', { obra_id: id, titulo: item.title });
    syncSavedUI();
    document.getElementById('e-case-modal').classList.add('is-open');
    lockBody();
  }

  function openVideo(title, videoId, waText) {
    document.getElementById('e-video-title').textContent = title;
    var box = document.getElementById('e-video-box');
    box.innerHTML = '<iframe src="https://iframe.videodelivery.net/' + encodeURIComponent(videoId) + '?autoplay=true&preload=true" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;" allowfullscreen title="' + title.replace(/"/g, '&quot;') + '"></iframe>';

    var wa = document.getElementById('e-video-wa');
    var msg = waText || 'Olá! Assisti ao vídeo de obra real no site da Shine e quero planejar um projeto sob medida.';
    wa.href = waUrl(msg);
    wa.setAttribute('data-wa-raw-text', msg);

    if (journey.videos.indexOf(title) === -1) {
      journey.videos.push(title);
      if (journey.videos.length > 3) journey.videos.shift();
      saveState();
    }
    track('shine_video_play', { titulo: title });
    document.getElementById('e-video-modal').classList.add('is-open');
    lockBody();
  }

  function openBlog(key) {
    var art = BLOG[key];
    if (!art) return;
    document.getElementById('e-blog-kicker').textContent = art.kicker;
    document.getElementById('e-blog-title').textContent = art.title;
    document.getElementById('e-blog-body').innerHTML = art.html;
    document.getElementById('e-blog-full').href = art.url;
    var wa = document.getElementById('e-blog-wa');
    wa.href = waUrl(art.wa);
    wa.setAttribute('data-wa-raw-text', art.wa);
    track('shine_blog_leitura', { artigo: key });
    document.getElementById('e-blog-modal').classList.add('is-open');
    lockBody();
  }

  function openMenu() {
    track('shine_menu_aberto', {});
    document.getElementById('e-menu-modal').classList.add('is-open');
    lockBody();
  }

  /* ---------- EVENT LISTENERS ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    loadState();
    renderGrid();
    renderConsultor();
    syncSavedUI();

    document.querySelectorAll('#e-filters .e-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGroup = btn.getAttribute('data-group') || 'all';
        visibleLimit = 4;
        document.querySelectorAll('#e-filters .e-pill').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderGrid();
      });
    });

    var moreBtn = document.getElementById('e-load-more');
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        visibleLimit += 4;
        renderGrid();
        track('shine_ver_mais', { limite: visibleLimit, grupo: activeGroup });
      });
    }

    var lessBtn = document.getElementById('e-show-less');
    if (lessBtn) {
      lessBtn.addEventListener('click', function () {
        visibleLimit = 4;
        renderGrid();
        var sec = document.getElementById('portfolio');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
    }

    document.querySelectorAll('#e-cases-grid .e-tile').forEach(function (tile) {
      var id = tile.getAttribute('data-id');
      tile.addEventListener('click', function () { openCase(id); });
      tile.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openCase(id); }
      });
      var heart = tile.querySelector('.e-tile__heart');
      if (heart) {
        heart.addEventListener('click', function (ev) {
          ev.stopPropagation();
          toggleSave(id);
        });
      }
    });

    document.querySelectorAll('[data-diag-room]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        diagState.room = btn.getAttribute('data-diag-room');
        journey.consultor = diagState.room + ':' + diagState.vao;
        saveState();
        renderConsultor();
        track('shine_consultor', { ambiente: diagState.room, vao: diagState.vao });
      });
    });

    document.querySelectorAll('[data-diag-vao]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        diagState.vao = btn.getAttribute('data-diag-vao');
        journey.consultor = diagState.room + ':' + diagState.vao;
        saveState();
        renderConsultor();
        track('shine_consultor', { ambiente: diagState.room, vao: diagState.vao });
      });
    });

    var heroPlay = document.getElementById('e-hero-play');
    if (heroPlay) {
      heroPlay.addEventListener('click', function () {
        openVideo(
          'Obra real · Cortina Wave Motorizada',
          'bf8afe030678afeb1e9bb2ebc369d4c4',
          'Olá! Assisti ao vídeo da Cortina Wave Motorizada na abertura do site da Shine e quero planejar meu projeto sob medida.'
        );
      });
    }

    document.querySelectorAll('[data-open-blog]').forEach(function (btn) {
      btn.addEventListener('click', function () { openBlog(btn.getAttribute('data-open-blog')); });
    });

    var sheetSave = document.getElementById('e-sheet-save');
    if (sheetSave) sheetSave.addEventListener('click', function () { toggleSave(currentCaseId); });

    document.querySelectorAll('[data-open-menu]').forEach(function (btn) {
      btn.addEventListener('click', openMenu);
    });

    document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.e-modal').forEach(function (modal) {
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeAllModals();
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeAllModals();
    });
  });
})();
