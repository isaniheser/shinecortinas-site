// Gerador Oficial da Home — Atelier Architettura (Poliform · Kvadrat · Rimadesio)
// Preserva 100% do SEO, Schema JSON-LD, links internos e velocidade mobile 100/100.
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FOUNDED_YEAR,
  CURRENT_YEAR,
  YEARS_ACTIVE,
  GOOGLE_RATING,
  GOOGLE_RATING_PT,
  GOOGLE_REVIEWS,
  TODAY_BR,
  JS_V
} from './partials.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'index.html');
const BASE = 'https://www.shinecortinas.com';
const TODAY = TODAY_BR;

const ATELIER_FONTS =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';

const AREA_SERVED = [
  'Volta Redonda',
  'Barra Mansa',
  'Pinheiral',
  'Resende',
  'Porto Real',
  'Itatiaia',
  'Penedo',
  'Visconde de Mauá',
  'Maromba',
  'Piraí',
  'Barra do Piraí',
  'Valença',
  'Vassouras',
  'Paulo de Frontin',
  'Miguel Pereira',
  'Sul Fluminense'
];

const SAME_AS = [
  'https://www.instagram.com/shinecortinas/',
  'https://www.facebook.com/shinecortinas',
  'https://www.youtube.com/@shinecortinas',
  'https://www.tiktok.com/@shinecortinas',
  'https://www.pinterest.com/shinecortinas'
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BASE}/#org`,
      name: 'ShineCortinas',
      url: `${BASE}/`,
      logo: `${BASE}/logo-shine.png`,
      foundingDate: String(FOUNDED_YEAR),
      sameAs: SAME_AS,
      founder: { '@id': `${BASE}/#isani` },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+5524993298763',
          contactType: 'customer service',
          areaServed: 'BR',
          availableLanguage: 'Portuguese'
        }
      ],
      areaServed: AREA_SERVED
    },
    {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      '@id': `${BASE}/#biz`,
      name: 'ShineCortinas',
      url: `${BASE}/`,
      image: `${BASE}/hall-wave-volta-redonda.avif`,
      telephone: '+5524993298763',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Volta Redonda',
        addressRegion: 'RJ',
        addressCountry: 'BR'
      },
      areaServed: AREA_SERVED,
      parentOrganization: { '@id': `${BASE}/#org` },
      sameAs: SAME_AS,
      priceRange: '$$',
      review: [
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Marcio Rocha' },
          datePublished: '2026-03-15',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Atendimento ágil, entrega rápida e cortinas impecáveis. Senhor Isani empresário sério. Fiz uma escolha errada e ele resolveu meu problema sem nenhuma burocracia! Espetacular!'
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Amanda Rocha da Silva' },
          datePublished: '2026-04-10',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'EXCELÊNCIA! Desde a visita técnica inicial, passando pelo orçamento, cumprimento de prazo de entrega, instalação e pós venda, tudo feito com muita excelência, empatia e compromisso com a satisfação e necessidade do cliente.'
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Marcio Soares' },
          datePublished: '2026-06-12',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Gostaria de agradecer mais uma vez pelo excelente trabalho realizado. Essa já é a segunda vez que escolho a empresa, e novamente fiquei muito satisfeita com o atendimento, cuidado e qualidade do serviço prestado.'
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Luan Ferreira' },
          datePublished: '2026-04-18',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Experiência excelente com a Shine Cortinas! Fiquei muito impressionado com a qualidade impecável do produto e o atendimento foi nota 10 do início ao fim.'
        },
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Vitória Fernandes' },
          datePublished: '2026-04-22',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
          reviewBody:
            'Trabalho de excelência, pontuais e ótimos profissionais. Fiquei muito satisfeita, recomendo.'
        }
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:00'
        }
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+5524993298763',
          contactType: 'customer service',
          areaServed: 'BR',
          availableLanguage: 'Portuguese'
        }
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: GOOGLE_RATING,
        reviewCount: GOOGLE_REVIEWS,
        bestRating: '5',
        worstRating: '1'
      }
    },
    {
      '@type': 'Person',
      '@id': `${BASE}/#isani`,
      name: 'Isani Oliveira',
      jobTitle: 'Fundador e especialista em cortinas e persianas sob medida',
      description:
        'Fundador da ShineCortinas, à frente da empresa desde 2009. Designer de interiores por formação prática, projeta cortinas e persianas sob medida.',
      worksFor: { '@id': `${BASE}/#org` },
      url: `${BASE}/sobre/`,
      image: `${BASE}/isani-consultoria.avif`,
      sameAs: [
        ...SAME_AS,
        'https://www.linkedin.com/in/isani-oliveira-93482834b/'
      ]
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE}/#website`,
      url: `${BASE}/`,
      name: 'ShineCortinas',
      inLanguage: 'pt-BR',
      publisher: { '@id': `${BASE}/#org` }
    },
    ...[
      ['cortinas', 'Cortinas sob medida em tecido', 'Cortina sob medida'],
      ['cortina-wave', 'Cortina Prega Wave sob medida', 'Cortina Wave'],
      ['persianas', 'Persianas sob medida (Rolô, Romana, Double Vision, Madeira e Alumínio)', 'Persianas sob medida'],
      ['cortina-motorizada', 'Cortina motorizada sob medida', 'Cortina motorizada'],
      ['blackout-e-forros', 'Blackout e forros técnicos', 'Blackout e forros'],
      ['trilhos-e-acionamentos', 'Trilhos e acionamentos para cortinas', 'Trilhos e acionamentos'],
      ['lavagem-de-cortinas', 'Lavagem e higienização vertical de cortinas de tecido', 'Lavagem de cortinas']
    ].map(([slug, name, serviceType]) => ({
      '@type': 'Service',
      '@id': `${BASE}/#service-${slug}`,
      name,
      serviceType,
      provider: { '@id': `${BASE}/#biz` },
      areaServed: slug === 'lavagem-de-cortinas'
        ? ['Volta Redonda', 'Barra Mansa', 'Resende', 'Barra do Piraí', 'Piraí', 'Pinheiral']
        : AREA_SERVED,
      url: `${BASE}/${slug}/`
    })),
    {
      '@type': 'WebPage',
      '@id': `${BASE}/`,
      url: `${BASE}/`,
      name: 'ShineCortinas | Cortinas e Persianas Sob Medida',
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${BASE}/#website` },
      about: { '@id': `${BASE}/#biz` },
      dateModified: TODAY
    }
  ]
};

const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>ShineCortinas | Cortinas e Persianas Sob Medida</title>
  <meta name="description" content="Cortinas sob medida, Wave, persianas e motorizadas em Volta Redonda, Barra Mansa, Pinheiral e Sul Fluminense. Mostruário em casa, medição a laser e instalação própria.">
  <meta name="yandex-verification" content="329cd5a44fd952c5" />
  <link rel="canonical" href="${BASE}/">
  <meta name="theme-color" content="#0B120F">
  <meta name="author" content="Isani Oliveira · ShineCortinas">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

  <link rel="me" href="https://www.instagram.com/shinecortinas/">
  <link rel="me" href="https://www.facebook.com/shinecortinas">
  <link rel="me" href="https://www.youtube.com/@shinecortinas">
  <link rel="me" href="https://www.tiktok.com/@shinecortinas">
  <link rel="me" href="https://www.pinterest.com/shinecortinas">
  <link rel="me" href="https://www.linkedin.com/in/isani-oliveira-93482834b/">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="ShineCortinas">
  <meta property="og:title" content="ShineCortinas | Cortinas e Persianas Sob Medida">
  <meta property="og:description" content="Cortinas sob medida, Wave, persianas e motorizadas com atendimento em domicílio, medição a laser e instalação própria em Volta Redonda, Barra Mansa e Pinheiral.">
  <meta property="og:url" content="${BASE}/">
  <meta property="og:image" content="${BASE}/og-cover.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Sala vestida do teto ao piso com cortina sob medida ShineCortinas">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="ShineCortinas | Cortinas e Persianas Sob Medida">
  <meta name="twitter:description" content="Cortinas sob medida, Wave, persianas e motorizadas em Volta Redonda, Barra Mansa e Pinheiral.">
  <meta name="twitter:image" content="${BASE}/og-cover.jpg">

  <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <link rel="preload" as="image" href="/duplo.avif" imagesrcset="/duplo-800.avif?v=2 760w, /duplo-1100.avif 1100w, /duplo.avif 1696w" imagesizes="100vw" fetchpriority="high" type="image/avif">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="${ATELIER_FONTS}">
  <link href="${ATELIER_FONTS}" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript>
    <link href="${ATELIER_FONTS}" rel="stylesheet">
  </noscript>
  <link rel="stylesheet" href="/assets/shine-atelier.css?v=2">
  <link rel="sitemap" type="application/xml" href="/sitemap.xml">

  <script type="application/ld+json">
${JSON.stringify(SCHEMA, null, 2)}
  </script>
</head>
<body data-concept="atelier-v2" data-wa-context="a página inicial">
  <a href="#conteudo" class="skip-link">Pular para o conteúdo principal</a>

  <!-- HEADER TRANSPARENTE MINIMALISTA -->
  <header class="a-header" id="a-header">
    <div class="a-header__in">
      <a href="/" class="a-wordmark">ShineCortinas</a>
      <div class="a-header__right">
        <a href="#luz" class="a-header__link">Estudo de Luz</a>
        <a href="#obras" class="a-header__link">Obras</a>
        <a href="#atelie" class="a-header__link">Processo</a>
        <button type="button" class="a-menu-btn" data-open-menu aria-label="Abrir menu completo">
          <span>Menu</span>
          <span class="a-menu-lines" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
  </header>

  <main id="conteudo">
    <!-- MOMENTO 1: ABERTURA FULL-BLEED 100SVH -->
    <section class="a-hero" id="top">
      <div class="a-hero__bg">
        <img
          src="/duplo.avif"
          srcset="/duplo-800.avif?v=2 760w, /duplo-1100.avif 1100w, /duplo.avif 1696w"
          sizes="100vw"
          alt="Cortina sob medida do teto ao piso em sala com pé-direito duplo executada pela ShineCortinas"
          width="1696"
          height="1060"
          fetchpriority="high"
          decoding="async"
        >
      </div>

      <div class="a-hero__content">
        <div class="a-wrap">
          <p class="a-kicker" data-city-chip>Projetos Sob Medida · <span data-city-label>Volta Redonda, Barra Mansa e Pinheiral</span></p>
          <h1><em>A arquitetura</em><br>termina na luz.</h1>
          <div class="a-hero__foot">
            <a class="a-line-cta" data-wa="hero" data-wa-custom="1" href="https://wa.me/5524993298763?text=Ol%C3%A1%2C%20vim%20do%20site%20da%20Shine%20e%20quero%20planejar%20um%20projeto%20sob%20medida%20para%20a%20minha%20casa." target="_blank" rel="noopener">
              <span>Iniciar projeto</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
            </a>
            <a href="#manifesto" class="a-scroll-cue" aria-label="Descer para conhecer a ShineCortinas">
              <span>Explorar</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- MOMENTO 2: MANIFESTO SILENCIOSO -->
    <section class="a-manifesto" id="manifesto">
      <div class="a-wrap a-reveal">
        <p class="a-manifesto__label">Desde ${FOUNDED_YEAR} · Projetos sob medida em domicílio</p>
        <p class="a-manifesto__statement">
          Não vendemos cortina pronta. Escolhemos cada trama pelo toque e pela luz, medimos a laser e instalamos <em>cada vão sob medida.</em>
        </p>

        <div class="a-figures">
          <div class="a-figure">
            <strong data-since="${FOUNDED_YEAR}">${YEARS_ACTIVE}</strong>
            <span>anos vestindo ambientes</span>
          </div>
          <div class="a-figure">
            <strong>${GOOGLE_RATING_PT}</strong>
            <span>${GOOGLE_REVIEWS} avaliações no Google</span>
          </div>
          <div class="a-figure">
            <strong>9 mil+</strong>
            <span>ambientes entregues</span>
          </div>
        </div>
      </div>
    </section>

    <!-- MOMENTO 3: ESTUDO TÁTIL DE LUZ -->
    <section class="a-light-sec" id="luz">
      <div class="a-wrap">
        <div class="a-light-head a-reveal">
          <div>
            <p class="a-kicker">Estudo de Luz · Interativo</p>
            <h2 class="a-h2">Arraste sobre a sala<br><em>e sinta o tecido.</em></h2>
          </div>
          <p class="a-light-sub">
            Deslize o dedo na imagem ou escolha um nível abaixo para perceber a passagem de luz entre voil encorpado, semi blackout e blackout total.
          </p>
        </div>

        <div class="a-light-stage a-reveal" id="a-light-stage" role="region" aria-label="Simulador interativo de passagem de luz em cortina">
          <img class="a-light-img a-light-img--day" src="/hero-sala.avif" srcset="/hero-sala-800.avif 800w, /hero-sala-1200.avif 1200w, /hero-sala.avif 1920w" sizes="100vw" alt="Sala com cortina sob medida do teto ao piso sob controle de luz" width="1920" height="1080" loading="lazy" decoding="async">
          <div class="a-light-shade" id="a-light-shade"></div>
          <div class="a-light-ambient"></div>
          <div class="a-light-line" aria-hidden="true">
            <div class="a-light-knob">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="9 6 3 12 9 18"/><polyline points="15 6 21 12 15 18"/></svg>
            </div>
          </div>
        </div>

        <div class="a-light-modes" role="group" aria-label="Níveis de vedação de luz">
          <button type="button" class="a-light-mode" data-light-mode="voil">
            <small>01 · Claridade</small>
            <strong>Toque de Linho</strong>
          </button>
          <button type="button" class="a-light-mode is-active" data-light-mode="semi">
            <small>02 · Penumbra</small>
            <strong>Blackout 70%</strong>
          </button>
          <button type="button" class="a-light-mode" data-light-mode="total">
            <small>03 · Escuro total</small>
            <strong>Blackout 100%</strong>
          </button>
        </div>

        <div class="a-light-readout">
          <p id="a-light-readout-text">
            <strong>Semi Blackout 70%:</strong> cria penumbra acolhedora para salas de estar e leitura, suavizando o brilho intenso sem escurecer completamente o ambiente.
          </p>
          <a class="a-line-cta" href="/blackout-e-forros/">Ver tecidos e forros</a>
        </div>
      </div>
    </section>

    <!-- MOMENTO 4: GALERIA DE OBRAS -->
    <section class="a-gallery-sec" id="obras">
      <div class="a-wrap">
        <div class="a-gallery-head a-reveal">
          <div>
            <p class="a-manifesto__label" style="margin-bottom:12px;">Obras Selecionadas</p>
            <h2 class="a-h2">Quatro projetos.<br><em>Um rigor.</em></h2>
          </div>
          <a href="/portfolio/" class="a-text-link">Ver acervo completo</a>
        </div>

        <div class="a-works">
          <article class="a-work a-reveal">
            <div class="a-work__frame">
              <img src="/hall-wave-volta-redonda-800.avif?v=2" srcset="/hall-wave-volta-redonda-800.avif?v=2 800w, /hall-wave-volta-redonda.avif 1216w" sizes="(max-width: 820px) 100vw, 56vw" alt="Hall de pé-direito duplo com cortina Wave em Volta Redonda" width="800" height="680" loading="lazy" decoding="async" style="object-position:center 45%;">
            </div>
            <div class="a-work__caption">
              <div class="a-work__meta">
                <span>01 · Volta Redonda</span>
                <span>Cortina Wave</span>
              </div>
              <h3 class="a-work__title">Hall de Pé-Direito Duplo</h3>
              <p class="a-work__spec">Cortina Wave do teto ao piso em trama de caimento impecável, com bainha finalizada a 1 cm do chão.</p>
              <button type="button" class="a-work__play" data-video-id="c9058bc905c6e533b7a31c6013677fbe" data-video-title="Volta Redonda · Acabamento a 1 cm do piso" data-video-wa="Olá! Vi a obra de pé-direito duplo em Volta Redonda no site da Shine e quero planejar meu projeto.">
                Assistir filme da obra (0:15)
              </button>
            </div>
          </article>

          <article class="a-work a-reveal">
            <div class="a-work__frame">
              <img src="/poster-cortina-motorizada-wave-resende.avif" alt="Cortina Wave motorizada sob medida ShineCortinas" width="600" height="720" loading="lazy" decoding="async">
            </div>
            <div class="a-work__caption">
              <div class="a-work__meta">
                <span>02 · Automação</span>
                <span>Até 5 anos de garantia</span>
              </div>
              <h3 class="a-work__title">Wave Motorizada Silenciosa</h3>
              <p class="a-work__spec">Trilho motorizado com acionamento por controle, Alexa e toque leve no tecido.</p>
              <button type="button" class="a-work__play" data-video-id="bf8afe030678afeb1e9bb2ebc369d4c4" data-video-title="Automação · Cortina Wave Motorizada" data-video-wa="Olá! Assisti ao filme da Cortina Wave Motorizada no site da Shine e quero planejar um projeto motorizado.">
                Assistir filme da obra (0:15)
              </button>
            </div>
          </article>

          <article class="a-work a-reveal">
            <div class="a-work__frame">
              <img src="/madeira-800.avif" srcset="/madeira-800.avif 800w, /madeira.avif 1400w" sizes="(max-width: 820px) 100vw, 48vw" alt="Persiana horizontal de madeira 50 mm instalada em Barra Mansa" width="800" height="960" loading="lazy" decoding="async">
            </div>
            <div class="a-work__caption">
              <div class="a-work__meta">
                <span>03 · Barra Mansa</span>
                <span>Lâmina 50 mm</span>
              </div>
              <h3 class="a-work__title">Persiana de Madeira Natural</h3>
              <p class="a-work__spec">Controle preciso de incidência solar com imponência arquitetônica e instalação própria.</p>
              <button type="button" class="a-work__play" data-video-id="e5cbe78a24295d14cfa224fbc07fe627" data-video-title="Barra Mansa · Persiana Madeira 50 mm" data-video-wa="Olá! Vi a Persiana de Madeira 50 mm de Barra Mansa no site da Shine e quero planejar para minha casa.">
                Assistir filme da obra (0:15)
              </button>
            </div>
          </article>

          <article class="a-work a-reveal">
            <div class="a-work__frame">
              <img src="/tela-solar-800.avif" srcset="/tela-solar-800.avif 800w, /tela-solar.avif 1400w" sizes="(max-width: 820px) 100vw, 48vw" alt="Persiana Rolô Tela Solar corta-calor para varanda" width="800" height="680" loading="lazy" decoding="async" style="object-position:center 55%;">
            </div>
            <div class="a-work__caption">
              <div class="a-work__meta">
                <span>04 · Varanda</span>
                <span>Fibra de vidro</span>
              </div>
              <h3 class="a-work__title">Rolô Tela Solar Corta-Calor</h3>
              <p class="a-work__spec">Proteção UV com redução térmica de até cerca de 11 °C preservando a vista externa.</p>
              <button type="button" class="a-work__play" data-video-id="43fabc4ce7fc6528fc8a1594bad09a96" data-video-title="Varanda · Persiana Rolô Tela Solar Motorizada" data-video-wa="Olá! Vi a Persiana Rolô Tela Solar no site da Shine e quero planejar minha varanda.">
                Assistir filme da obra (0:15)
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- MOMENTO 5: O PROCESSO + VOZ DE QUEM FECHOU -->
    <section class="a-atelier-sec" id="atelie">
      <div class="a-wrap">
        <div class="a-atelier-grid a-reveal">
          <div class="a-atelier__img">
            <img src="/isani-consultoria-800.avif" srcset="/isani-consultoria-800.avif 800w, /isani-consultoria.avif 1400w" sizes="(max-width: 880px) 100vw, 44vw" alt="Isani Oliveira conferindo o caimento de cortina sob medida" width="800" height="960" loading="lazy" decoding="async">
          </div>
          <div>
            <p class="a-manifesto__label" style="margin-bottom:12px;">O Processo · Isani Oliveira</p>
            <h2 class="a-h2">Um nome, um padrão,<br><em>do traço à instalação.</em></h2>

            <div class="a-steps">
              <div class="a-step">
                <span>01</span>
                <div>
                  <h3>Alinhamento pelo WhatsApp</h3>
                  <p>Entendemos seus ambientes, alinhamos o escopo do projeto sob medida e tiramos suas dúvidas iniciais sem pressa.</p>
                </div>
              </div>
              <div class="a-step">
                <span>02</span>
                <div>
                  <h3>Mostruário na luz real da sua sala</h3>
                  <p>Levamos o mostruário até a sua casa para você sentir cada trama junto ao sofá, ao piso e à luz natural da sua janela.</p>
                </div>
              </div>
              <div class="a-step">
                <span>03</span>
                <div>
                  <h3>Medição a laser e equipe própria</h3>
                  <p>Medição precisa a laser, acabamento sob medida e instalação limpa com nossa equipe, garantia de 1 a 5 anos e comodidade em até 12x.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="a-quote-sec" id="avaliacoes">
      <div class="a-wrap a-reveal">
        <div class="a-quote-box">
          <p class="a-manifesto__label">Google · Nota ${GOOGLE_RATING_PT} em ${GOOGLE_REVIEWS} avaliações reais</p>
          <blockquote class="a-quote-text" id="a-quote-text">
            "Atendimento ágil, entrega rápida e cortinas impecáveis. Senhor Isani empresário sério. Fiz uma escolha errada e ele resolveu meu problema sem nenhuma burocracia! Espetacular!"
          </blockquote>
          <div class="a-quote-foot">
            <div class="a-quote-author">
              <strong id="a-quote-author">Marcio Rocha</strong>
              Avaliação verificada no Google
            </div>
            <div class="a-quote-nav">
              <span id="a-quote-count">01 / 03</span>
              <button type="button" id="a-quote-prev" aria-label="Avaliação anterior">←</button>
              <button type="button" id="a-quote-next" aria-label="Próxima avaliação">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FECHAMENTO MONUMENTAL -->
    <section class="a-closing">
      <div class="a-wrap a-reveal">
        <div class="a-closing__inner">
          <p class="a-kicker">Volta Redonda · Barra Mansa · Pinheiral</p>
          <h2 class="a-h2">Vamos desenhar a luz<br><em>da sua casa.</em></h2>
          <p>Converse diretamente com nosso especialista pelo WhatsApp para planejar suas cortinas e persianas sob medida.</p>
          <a class="a-btn-atelier" data-wa="fechamento" data-wa-custom="1" href="https://wa.me/5524993298763?text=Ol%C3%A1%2C%20vim%20do%20site%20da%20Shine%20e%20quero%20planejar%20um%20projeto%20sob%20medida%20para%20a%20minha%20casa." target="_blank" rel="noopener">
            <span>Conversar com um especialista</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>
          </a>
        </div>
      </div>
    </section>
  </main>

  <!-- RODAPÉ ARQUITETÔNICO ULTRA-ENXUTO (PRESERVA 100% DOS LINKS INTERNOS E AUTORIDADE SEO) -->
  <footer class="a-footer">
    <div class="a-wrap">
      <div class="a-footer__top">
        <span class="a-wordmark" style="color:var(--light);">ShineCortinas</span>
        <span>Volta Redonda, RJ · Seg a Sex, 08h às 17h · <a href="https://wa.me/5524993298763" data-wa="footer" style="color:var(--bronze-light);">(24) 99329-8763</a></span>
      </div>

      <div class="a-footer__rows">
        <div class="a-footer__row">
          <h4>Soluções</h4>
          <ul class="a-footer__inline">
            <li><a href="/cortinas/">Cortinas Sob Medida</a></li>
            <li><a href="/cortina-wave/">Cortina Wave</a></li>
            <li><a href="/persianas/">Persianas</a></li>
            <li><a href="/cortina-motorizada/">Motorizadas</a></li>
            <li><a href="/blackout-e-forros/">Blackout e Forros</a></li>
            <li><a href="/trilhos-e-acionamentos/">Trilhos</a></li>
            <li><a href="/lavagem-de-cortinas/">Lavagem Vertical</a></li>
          </ul>
        </div>

        <div class="a-footer__row">
          <h4>Conteúdo</h4>
          <ul class="a-footer__inline">
            <li><a href="/sobre/">Sobre Isani</a></li>
            <li><a href="/metodo/">Como Funciona</a></li>
            <li><a href="/portfolio/">Portfólio</a></li>
            <li><a href="/videos/">Vídeos de Obras</a></li>
            <li><a href="/blog/">Blog Técnico</a></li>
            <li><a href="/faq/">Dúvidas</a></li>
            <li><a href="/politica-de-privacidade/">Privacidade</a></li>
          </ul>
        </div>

        <div class="a-footer__row">
          <h4>Região</h4>
          <ul class="a-footer__inline">
            <li><a href="/cidades/volta-redonda/">Volta Redonda</a></li>
            <li><a href="/cidades/barra-mansa/">Barra Mansa</a></li>
            <li><a href="/cidades/pinheiral/">Pinheiral</a></li>
            <li><a href="/cidades-atendidas/">Todas as 15 cidades</a></li>
            <li><a href="/contato/">Contato</a></li>
          </ul>
        </div>
      </div>

      <div class="a-footer__bottom">
        <span>© <span data-current-year>${CURRENT_YEAR}</span> ShineCortinas</span>
        <span>${GOOGLE_RATING_PT} ★ no Google (${GOOGLE_REVIEWS} avaliações) · Até 12x no cartão</span>
      </div>
    </div>
  </footer>

  <!-- MENU EDITORIAL DE TELA CHEIA -->
  <div class="a-overlay" id="a-menu-overlay" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Menu completo ShineCortinas">
    <div class="a-overlay__top">
      <span class="a-wordmark">ShineCortinas</span>
      <button type="button" class="a-menu-btn" data-close-menu>Fechar</button>
    </div>

    <div class="a-overlay__body">
      <div>
        <ul class="a-overlay__primary">
          <li><a href="/cortinas/">Cortinas Sob Medida</a></li>
          <li><a href="/cortina-wave/">Cortina Wave</a></li>
          <li><a href="/persianas/">Persianas e Tela Solar</a></li>
          <li><a href="/cortina-motorizada/">Motorizadas</a></li>
          <li><a href="/blackout-e-forros/">Blackout e Forros</a></li>
          <li><a href="/lavagem-de-cortinas/">Lavagem Vertical</a></li>
        </ul>
      </div>

      <div class="a-overlay__col">
        <h4>A Shine</h4>
        <ul class="a-overlay__links">
          <li><a href="/portfolio/">Portfólio Completo</a></li>
          <li><a href="/videos/">Vídeos de Obras Reais</a></li>
          <li><a href="/metodo/">Como Funciona o Atendimento</a></li>
          <li><a href="/sobre/">Sobre Isani Oliveira</a></li>
          <li><a href="/faq/">Perguntas Frequentes</a></li>
        </ul>

        <h4>Guias Técnicos</h4>
        <ul class="a-overlay__links">
          <li><a href="/blog/altura-ideal-da-cortina/">Medidas do cortineiro de gesso</a></li>
          <li><a href="/blog/tipos-de-forro-para-cortina/">Blackout 100%, 70% e forro translúcido</a></li>
          <li><a href="/blog/por-que-escolher-cortina-motorizada/">Cortina motorizada elétrica ou a bateria</a></li>
          <li><a href="/blog/">Ver todos os 16 guias técnicos</a></li>
        </ul>

        <h4>Região Atendida</h4>
        <ul class="a-overlay__links">
          <li><a href="/cidades/volta-redonda/">Volta Redonda</a></li>
          <li><a href="/cidades/barra-mansa/">Barra Mansa</a></li>
          <li><a href="/cidades/pinheiral/">Pinheiral</a></li>
          <li><a href="/cidades-atendidas/">Ver todas as 15 cidades</a></li>
        </ul>

        <a class="a-btn-atelier" style="width:100%;" data-wa="menu-overlay" data-wa-custom="1" href="https://wa.me/5524993298763?text=Ol%C3%A1%2C%20vim%20do%20site%20da%20Shine%20e%20quero%20planejar%20um%20projeto%20sob%20medida." target="_blank" rel="noopener">
          <span>WhatsApp (24) 99329-8763</span>
        </a>
      </div>
    </div>
  </div>

  <!-- CINEMA OVERLAY -->
  <div class="a-cinema" id="a-cinema" role="dialog" aria-modal="true" aria-label="Filme da obra">
    <div class="a-cinema__bar">
      <span id="a-cinema-title">Obra real ShineCortinas</span>
      <button type="button" data-close-cinema style="color:var(--bronze-light);">Fechar</button>
    </div>
    <div class="a-cinema__frame" id="a-cinema-frame"></div>
    <div class="a-cinema__cta">
      <a class="a-btn-atelier" style="width:100%;" id="a-cinema-wa" data-wa="cinema" data-wa-custom="1" href="https://wa.me/5524993298763" target="_blank" rel="noopener">
        <span>Planejar um projeto assim</span>
      </a>
    </div>
  </div>

  <script data-cfasync="false" src="/assets/shine-atelier.js?v=4" defer></script>
  <script data-cfasync="false" src="/assets/shine-wa.js?v=${JS_V}" defer></script>
  <script type="speculationrules">
  {"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/lp/*"}},{"not":{"href_matches":"/app/*"}}]},"eagerness":"moderate"}]}
  </script>
</body>
</html>
`;

writeFileSync(FILE, HTML, 'utf8');
console.log('OK: index.html (Atelier v2) gerado com sucesso.');
