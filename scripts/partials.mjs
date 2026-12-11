import {auroraHeader,auroraMenu,auroraHead,AURORA_V} from './aurora-layout.mjs';
// Blocos compartilhados do sistema visual "leve" (header, faixa, rodapé, barra fixa, scripts).
// Usados por build-cidades.mjs e build-home.mjs. Alterar aqui muda todas as páginas geradas.

export const WA = 'https://wa.me/5524993298763?text=Ol%C3%A1%2C%20vim%20do%20site%20da%20Shine%20e%20quero%20planejar%20um%20projeto%20sob%20medida.';
export const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
export const CSS_V = '20';
export const JS_V = '10';
export const HOME_CSS_V = '11';
export const HOME_JS_V = '13';
export const TODAY_BR = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
export const FOUNDED_YEAR = 2009;
export const CURRENT_YEAR = new Date().getFullYear();
export const YEARS_ACTIVE = CURRENT_YEAR - FOUNDED_YEAR;
export const GOOGLE_RATING = '4.9';
export const GOOGLE_RATING_PT = '4,9';
export const GOOGLE_REVIEWS = '297';

export function mapOgImageToJpg(urlOrPath = '', fallbackHero = '') {
  const BASE = 'https://www.shinecortinas.com';
  const raw = String(urlOrPath || '').trim();
  if (/\.(?:jpe?g|png)(?:\?.*)?$/i.test(raw) && !/logo-shine/i.test(raw)) {
    return raw.startsWith('http') ? raw : `${BASE}${raw.startsWith('/') ? '' : '/'}${raw}`;
  }
  const ref = `${fallbackHero || ''} ${raw}`.toLowerCase();
  if (ref.includes('cortina-sob-medida')) return `${BASE}/og-cortina-sob-medida.jpg`;
  if (ref.includes('persiana-motorizada')) return `${BASE}/og-persiana-motorizada.jpg`;
  if (ref.includes('automacao') || ref.includes('motorizada')) return `${BASE}/og-automacao.jpg`;
  if (ref.includes('blackout')) return `${BASE}/og-blackouts-tecnicos.jpg`;
  if (ref.includes('lavagem')) return `${BASE}/og-lavagem-vertical.jpg`;
  if (ref.includes('isani') || ref.includes('ceo-shine') || ref.includes('equipe-shine')) return `${BASE}/og-isani-consultoria.jpg`;
  if (ref.includes('hall-wave') || ref.includes('resende') || ref.includes('instalacao') || ref.includes('bainha')) return `${BASE}/og-hall-wave.jpg`;
  if (ref.includes('tela-solar') || ref.includes('screen')) return `${BASE}/og-tela-solar.jpg`;
  if (ref.includes('madeira')) return `${BASE}/og-madeira.jpg`;
  if (ref.includes('linha-puro') || ref.includes('linho') || ref.includes('tecidos') || ref.includes('vassouras')) return `${BASE}/og-linha-puro.jpg`;
  if (ref.includes('hero-sala')) return `${BASE}/og-hero-sala.jpg`;
  return `${BASE}/og-cover.jpg`;
}

export const syncBrandFacts = (s) => String(s)
  .replace(/\b29[0-9] avaliações/g, `${GOOGLE_REVIEWS} avaliações`)
  .replace(/\b1[6-9] anos\b/g, `${YEARS_ACTIVE} anos`);

export const esc = (s) => String(s).replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, '&amp;').replace(/"/g, '&quot;');

export const waIcon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
export const waIconSmall = waIcon.replace('width="28" height="28"', 'width="20" height="20"');
export const telIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

export const NAV = [
  ['/cortinas/', 'Cortinas'], ['/persianas/', 'Persianas'], ['/lavagem-de-cortinas/', 'Lavagem'], ['/metodo/', 'Como funciona'],
  ['/cidades-atendidas/', 'Cidades'], ['/portfolio/', 'Projetos'], ['/sobre/', 'Sobre'], ['/blog/', 'Blog'],
];

// Canonical de página-pasta tem que terminar em '/', que é a URL que o Cloudflare serve e o sitemap declara.
// Normaliza canonical, og:url e toda ocorrência da mesma URL entre aspas (JSON-LD, links).
export function normalizaCanonical(html) {
  const cm = html.match(/<link rel="canonical" href="(https:\/\/www\.shinecortinas\.com\/[^"]*?)"/);
  if (!cm || cm[1].endsWith('/') || /\.[a-z0-9]+$/i.test(cm[1])) return html;
  return html.split(`"${cm[1]}"`).join(`"${cm[1]}/"`);
}

const SAME_AS = [
  'https://www.instagram.com/shinecortinas/',
  'https://www.facebook.com/shinecortinas',
  'https://www.youtube.com/@shinecortinas',
  'https://www.tiktok.com/@shinecortinas',
  'https://www.pinterest.com/shinecortinas',
];

export function normalizaJsonLd(head, crumbs) {
  const m = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) return head;
  let data;
  try { data = JSON.parse(m[1]); } catch { return head; }
  const graph = data['@graph'] || (Array.isArray(data) ? data : [data]);
  const can = (head.match(/<link rel="canonical" href="([^"]+)"/) || [, 'https://www.shinecortinas.com/'])[1];
  const title = (head.match(/<title>([\s\S]*?)<\/title>/) || [, 'ShineCortinas'])[1].trim();
  const desc = (head.match(/<meta name="description" content="([^"]*)"/) || [, ''])[1].trim();

  const fixPerson = (p) => {
    if (!p || typeof p !== 'object' || p['@type'] !== 'Person') return;
    if (!p.name || p.name.startsWith('Isani')) {
      p['@id'] = 'https://www.shinecortinas.com/#isani';
      p.name = 'Isani Oliveira';
      p.jobTitle = 'Fundador e especialista em cortinas e persianas sob medida';
      p.url = 'https://www.shinecortinas.com/sobre/';
      p.image = 'https://www.shinecortinas.com/isani-consultoria.avif';
      p.worksFor = { '@id': 'https://www.shinecortinas.com/#org' };
    }
  };

  let existingMod = null;
  for (const n of graph) {
    if (!n || typeof n !== 'object') continue;
    delete n['@context'];
    if (n.dateModified && !existingMod) existingMod = n.dateModified;
    const t = n['@type'];
    if (t === 'VideoObject') {
      n.name = title;
      if (desc) n.description = desc;
      if (n.publisher && typeof n.publisher === 'object') {
        n.publisher['@id'] = 'https://www.shinecortinas.com/#org';
        n.publisher.name = 'ShineCortinas';
        n.publisher.url = 'https://www.shinecortinas.com/';
        n.publisher.logo = 'https://www.shinecortinas.com/logo-shine.png';
      }
    }
    if (t === 'Article' || t === 'BlogPosting') {
      if (typeof n.image === 'string' && /\.avif(?:\?.*)?$/i.test(n.image)) {
        n.image = mapOgImageToJpg(n.image);
      }
    }
    if (t === 'Organization' || (Array.isArray(t) && t.includes('Organization'))) {
      n['@id'] = 'https://www.shinecortinas.com/#org';
      n.name = 'ShineCortinas';
      n.url = 'https://www.shinecortinas.com/';
      n.logo = 'https://www.shinecortinas.com/logo-shine.png';
      n.sameAs = SAME_AS;
      n.contactPoint = [
        { '@type': 'ContactPoint', telephone: '+5524993298763', contactType: 'customer service', areaServed: 'BR', availableLanguage: 'Portuguese' },
      ];
    }
    if (t === 'LocalBusiness' || t === 'HomeAndConstructionBusiness' || (Array.isArray(t) && (t.includes('LocalBusiness') || t.includes('HomeAndConstructionBusiness')))) {
      n['@id'] = 'https://www.shinecortinas.com/#biz';
      n.name = 'ShineCortinas';
      n.url = 'https://www.shinecortinas.com/';
      n.telephone = '+5524993298763';
      n.contactPoint = [
        { '@type': 'ContactPoint', telephone: '+5524993298763', contactType: 'customer service', areaServed: 'BR', availableLanguage: 'Portuguese' },
      ];
      n.priceRange = '$$';
      if (!n.image) n.image = 'https://www.shinecortinas.com/hero-sala.avif';
      n.address = { '@type': 'PostalAddress', addressLocality: 'Volta Redonda', addressRegion: 'RJ', addressCountry: 'BR' };
      delete n.geo;
      if (!n.areaServed) {
        n.areaServed = [
          { '@type': 'City', name: 'Volta Redonda' },
          { '@type': 'City', name: 'Barra Mansa' },
          { '@type': 'City', name: 'Resende' },
          { '@type': 'AdministrativeArea', name: 'Sul Fluminense, RJ' },
        ];
      }
      n.openingHoursSpecification = [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
      ];
      n.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: GOOGLE_RATING,
        reviewCount: GOOGLE_REVIEWS,
        bestRating: '5',
        worstRating: '1',
      };
    }
    if (t === 'FAQPage' && Array.isArray(n.mainEntity)) {
      n.mainEntity.forEach((q) => {
        if (q && q.acceptedAnswer && q.acceptedAnswer.text) {
          q.acceptedAnswer.text = syncBrandFacts(q.acceptedAnswer.text);
        }
      });
    }
    fixPerson(n);
    if (n.author) fixPerson(n.author);
    if (n.founder) fixPerson(n.founder);
    if (n.reviewedBy) fixPerson(n.reviewedBy);
    if (Array.isArray( crumbs ) && crumbs.length && t === 'BreadcrumbList') {
      n.itemListElement = crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }));
    }
  }

  let wp = graph.find((n) => n && (n['@type'] === 'WebPage' || n['@type'] === 'AboutPage' || n['@type'] === 'ContactPage' || n['@type'] === 'CollectionPage'));
  if (!wp) {
    wp = { '@type': 'WebPage', '@id': can, url: can, name: title, description: desc, inLanguage: 'pt-BR', isPartOf: { '@id': 'https://www.shinecortinas.com/#website' } };
    graph.push(wp);
  } else {
    wp.name = title;
    if (desc) wp.description = desc;
  }
  wp.dateModified = TODAY_BR;
  if (Array.isArray(crumbs) && crumbs.length && !graph.some((n) => n && n['@type'] === 'BreadcrumbList')) {
    graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  }

  const out = data['@graph'] ? { ...data, '@graph': graph } : { '@context': 'https://schema.org', '@graph': graph };
  return head.replace(m[0], () => `<script type="application/ld+json">\n  ${JSON.stringify(out, null, 2)}\n  </script>`);
}

// Limpa o <head> herdado (Tailwind, estilos inline, redirect de celular) e injeta o CSS do sistema.
export function cleanHead(head, opts = {}) {
  head = head.replace('<html lang="pt-BR" class="scroll-smooth">', '<html lang="pt-BR">');
  head = head.replace(/\s*<script>\s*\(function\(\)\{\s*if \(\/Mobi[\s\S]*?<\/script>/, '');
  head = head.replace(/\s*<link rel="alternate" media="only screen[^>]*>/, '');
  head = head.replace(/\s*<link rel="preload" href="\/?assets\/tailwind.generated.css"[^>]*>/, '');
  head = head.replace(/\s*<link rel="stylesheet" href="\/?assets\/tailwind.generated.css">/, '');
  head = head.replace(/\s*<link rel="stylesheet" href="\/assets\/cidades\.css[^"]*">/g, '');
  head = head.replace(/\s*<link rel="stylesheet" href="\/assets\/shine-leve\.css[^"]*">/g, '');
  head = head.replace(/\s*<link rel="stylesheet" href="\/assets\/shine-aurora\.css[^"]*">/g, '');
  head = head.replace(/\s*<link rel="stylesheet" href="\/assets\/shine-home-e\.css[^"]*">/g, '');
  head = head.replace(/href="\/assets\/blog-bainha\.css(?:\?v=[^"]*)?"/g, `href="/assets/blog-bainha.css?v=${CSS_V}"`);
  head = head.replace(/\s*<style>[\s\S]*?<\/style>/g, '');
  head = head.replace(/<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#0B120F">');
  if (!/<meta name="theme-color"/.test(head)) {
    head = head.replace(/(<meta name="viewport"[^>]*>)/, () => `$1\n  <meta name="theme-color" content="#0B120F">`).replace('$1', () => {
      const vm = head.match(/<meta name="viewport"[^>]*>/);
      return vm ? vm[0] : '';
    });
  }
  head = head.replace(/\s*<noscript>\s*<link[^>]*fonts\.googleapis\.com[^>]*>\s*<\/noscript>/g, '');
  head = head.replace(/\s*<link[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>/g, '');
  head = head.replace(/<link rel="preload" as="image" href="hero-sala\.avif"/, '<link rel="preload" as="image" href="/hero-sala.avif"');

  const autoSrcset = (img) => {
    if (img === '/hero-sala.avif') return ['imagesrcset="/hero-sala-800.avif 800w, /hero-sala-1200.avif 1200w, /hero-sala.avif 1920w"', 'imagesizes="100vw"'];
    if (img === '/duplo.avif') return ['imagesrcset="/duplo-800.avif?v=2 760w, /duplo-1100.avif 1100w, /duplo.avif 1696w"', 'imagesizes="100vw"'];
    if (img === '/linha-puro.avif') return ['imagesrcset="/linha-puro-800.avif?v=2 760w, /linha-puro.avif 1696w"', 'imagesizes="100vw"'];
    if (img === '/automacao.avif') return ['imagesrcset="/automacao-800.avif?v=2 760w, /automacao.avif 1696w"', 'imagesizes="100vw"'];
    if (img === '/isani-consultoria.avif') return ['imagesrcset="/isani-consultoria-800.avif 800w, /isani-consultoria.avif 1108w"', 'imagesizes="100vw"'];
    if (img === '/hall-wave-volta-redonda.avif') return ['imagesrcset="/hall-wave-volta-redonda-800.avif?v=2 800w, /hall-wave-volta-redonda.avif 1216w"', 'imagesizes="100vw"'];
    if (img === '/lavagem-vertical-cortinas.avif') return ['imagesrcset="/lavagem-vertical-cortinas-800.avif 800w, /lavagem-vertical-cortinas.avif 1376w"', 'imagesizes="100vw"'];
    if (img === '/tela-solar.avif') return ['imagesrcset="/tela-solar-800.avif 760w, /tela-solar.avif 1536w"', 'imagesizes="100vw"'];
    if (img === '/madeira.avif') return ['imagesrcset="/madeira-800.avif?v=2 760w, /madeira.avif 1696w"', 'imagesizes="100vw"'];
    return ['', ''];
  };

  let preloadTag = '';
  const existingPreload = head.match(/<link rel="preload" as="image"[^>]*>/);
  if (existingPreload) {
    head = head.replace(/\s*<link rel="preload" as="image"[^>]*>/g, '');
  }
  const pImg = opts.preloadImg || (existingPreload && (existingPreload[0].match(/href="([^"]+)"/) || [])[1]) || '';
  if (pImg) {
    const [autoSet, autoSz] = autoSrcset(pImg);
    const exSet = existingPreload && (existingPreload[0].match(/imagesrcset="([^"]+)"/) || [])[1];
    const exSz = existingPreload && (existingPreload[0].match(/imagesizes="([^"]+)"/) || [])[1];
    const pSrcset = opts.preloadSrcset ? `imagesrcset="${opts.preloadSrcset}"` : (autoSet || (exSet ? `imagesrcset="${exSet}"` : ''));
    const pSizes = opts.preloadSizes ? `imagesizes="${opts.preloadSizes}"` : (opts.preloadSrcset ? 'imagesizes="100vw"' : (autoSz || (exSz ? `imagesizes="${exSz}"` : '')));
    preloadTag = `<link rel="preload" as="image" href="${pImg}"${pSrcset ? ' ' + pSrcset : ''}${pSizes ? ' ' + pSizes : ''} fetchpriority="high">`;
  }

  // Garante og:image e twitter:image em JPG 1200x630 compatível com WhatsApp, Meta e iOS
  const exOgM = head.match(/<meta property="og:image" content="([^"]*)"[^>]*>/);
  const ogJpg = mapOgImageToJpg(exOgM ? exOgM[1] : '', pImg);
  head = head.replace(/\s*<meta property="og:image(?::width|:height)?"[^>]*>/g, '');
  head = head.replace(/\s*<meta name="twitter:image"[^>]*>/g, '');
  const ogBlock = `<meta property="og:image" content="${ogJpg}">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">`;
  if (/<meta property="og:url"[^>]*>/.test(head)) {
    head = head.replace(/(<meta property="og:url"[^>]*>)/, (m) => `${m}\n  ${ogBlock}`);
  } else if (/<link rel="canonical"[^>]*>/.test(head)) {
    head = head.replace(/(<link rel="canonical"[^>]*>)/, (m) => `${m}\n  ${ogBlock}`);
  }
  if (/<meta name="twitter:card"[^>]*>/.test(head)) {
    head = head.replace(/(<meta name="twitter:card"[^>]*>)/, () => `<meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:image" content="${ogJpg}">`);
  } else if (opts.semSchema !== true) {
    head = head.replace(/(<meta property="og:image:height" content="630">)/, (m) => `${m}\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:image" content="${ogJpg}">`);
  }

  const hasSitemap = /rel="sitemap"/.test(head);
  const criticalLinks = [
    ...(preloadTag ? [preloadTag] : []),
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="preload" as="style" href="${FONTS}">`,
    `<link rel="stylesheet" href="${FONTS}" media="print" onload="this.media='all'">`,
    `<noscript><link rel="stylesheet" href="${FONTS}"></noscript>`,
    `<link rel="stylesheet" href="/assets/shine-leve.css?v=${CSS_V}">`,
    `<link rel="stylesheet" href="/assets/shine-aurora.css?v=${AURORA_V}">`,
    ...(!hasSitemap ? ['<link rel="sitemap" type="application/xml" href="/sitemap.xml">'] : []),
  ].join('\n  ');

  const ldIdx = head.indexOf('<script type="application/ld+json">');
  const iconIdx = head.indexOf('<link rel="icon"');
  if (ldIdx !== -1 && (iconIdx === -1 || ldIdx < iconIdx)) {
    head = head.replace('<script type="application/ld+json">', `${criticalLinks}\n  <script type="application/ld+json">`);
  } else if (iconIdx !== -1) {
    head = head.replace('<link rel="icon"', `${criticalLinks}\n  <link rel="icon"`);
  } else {
    head = head.replace('</head>', `  ${criticalLinks}\n</head>`);
  }

  // Canonical de página-pasta tem que terminar em '/', que é a URL que o Cloudflare serve e o sitemap declara.
  // Normaliza canonical, og:url e toda ocorrência da mesma URL no JSON-LD (breadcrumb, mainEntityOfPage).
  head = normalizaCanonical(head);
  head = head.split('"https://www.shinecortinas.com/sobre"').join('"https://www.shinecortinas.com/sobre/"');
  head = syncBrandFacts(head);
  const precisaLd = opts.semSchema !== true;
  if (precisaLd) head = normalizaJsonLd(head, opts.crumbs);
  if (!/shine-leve\.css/.test(head) || (precisaLd && !/application\/ld\+json/.test(head)) || /tailwind|location\.replace\('\/app\/'\)/.test(head)) throw new Error('head inválido');
  return auroraHead(head);
}

export function header(currentPath) { return auroraHeader(currentPath); }

export function cityChip(cityName) {
  const label = cityName ? `Atendendo em ${cityName}` : 'Volta Redonda, Barra Mansa, Pinheiral e Sul Fluminense';
  return `
  <div class="sl-citybar"><div class="sl-wrap" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;"><span class="sl-chip" data-city-chip>
    <span data-city-label>${label}</span>
    <button type="button" class="sl-chip__btn" popovertarget="city-pop">${cityName ? 'trocar cidade' : 'escolher cidade'}</button>
    <div id="city-pop" popover class="sl-citypop"><p>Escolha a sua cidade</p><div class="sl-citypop__list" data-city-list></div></div>
  </span></div></div>
`;
}

export function strip() {
  return `
  <div class="sl-strip"><div class="sl-wrap sl-strip__in">
    <span class="sl-strip__item"><span data-years-text>${YEARS_ACTIVE} anos</span> vestindo ambientes</span>
    <span class="sl-strip__item">Nota ${GOOGLE_RATING_PT} no Google (${GOOGLE_REVIEWS} avaliações)</span>
    <span class="sl-strip__item">Medição a laser e equipe própria</span>
    <span class="sl-strip__item">Comodidade em até 12x</span>
  </div></div>
`;
}

export function proof(cityName) {
  const sub = cityName ? `${cityName} e região. Atendimento em domicílio com mostruário selecionado.` : 'Volta Redonda, Barra Mansa, Pinheiral e Sul Fluminense. Atendimento em domicílio com mostruário selecionado.';
  return `
    <section class="sl-section" id="prova"><div class="sl-wrap">
      <p class="sl-kicker">Desde ${FOUNDED_YEAR}</p>
      <h2 class="sl-h2">Referência em cortinas sob medida <em>no Sul Fluminense.</em></h2>
      <p class="sl-sub">${sub}</p>
      <div class="sl-stats" style="margin-top:28px">
        <div class="sl-stat"><span class="sl-stat__n" data-since="${FOUNDED_YEAR}">${YEARS_ACTIVE}</span><div><h3>Anos vestindo ambientes sob medida</h3><p>Desde ${FOUNDED_YEAR} no Sul Fluminense. Projetos sob medida são o que fazemos todos os dias, não uma linha secundária.</p></div></div>
        <div class="sl-stat"><span class="sl-stat__n">${GOOGLE_RATING_PT}</span><div><h3>Nota ${GOOGLE_RATING_PT} no Google, com ${GOOGLE_REVIEWS} avaliações</h3><p>Quem fecha com a Shine volta para o próximo ambiente e indica com tranquilidade.</p></div></div>
        <div class="sl-stat"><span class="sl-stat__n">9 mil+</span><div><h3>Ambientes entregues na região</h3><p>Salas, suítes, varandas e projetos corporativos medidos a laser e instalados pela nossa equipe.</p></div></div>
        <div class="sl-stat"><span class="sl-stat__n">100%</span><div><h3>Equipe própria de medição e instalação</h3><p>Do primeiro atendimento à instalação final, um único padrão e um único responsável pela sua casa.</p></div></div>
      </div>
    </div></section>
`;
}

export function compare() {
  return `
    <section class="sl-section" id="comparativo"><div class="sl-wrap">
      <div class="sl-center" style="margin-bottom:36px">
        <p class="sl-kicker sl-kicker--center">Antes de decidir</p>
        <h2 class="sl-h2">O risco de comprar às cegas ou o <em>rigor do sob medida?</em></h2>
        <p class="sl-sub" style="margin:0 auto">Na fotografia da internet toda cortina parece encorpada. A diferença aparece quando o pacote chega, a barra fica torta e o tecido não conversa com a luz da sala.</p>
      </div>
      <div class="sl-compare">
        <div class="sl-compare__row sl-compare__head"><div>Às cegas pela internet</div><div>Sob medida com a Shine</div></div>
        <div class="sl-compare__row"><div>Você mede sozinho na trena e assume o risco se a barra arrastar ou faltar tecido</div><div>Medição a laser na sua casa: cada milímetro é responsabilidade 100% nossa</div></div>
        <div class="sl-compare__row"><div>Escolhe pela tela sem sentir a textura nem ver a passagem real de luz</div><div>Você sente cada trama na luz real da sua janela, junto ao sofá e ao piso</div></div>
        <div class="sl-compare__row"><div>Compra trilho frágil à parte, que agarra no meio do vão e cede com o peso</div><div>Projeto completo com trilho suíço ou tubo suíço dimensionado para deslizar em silêncio</div></div>
        <div class="sl-compare__row"><div>Precisa procurar um desconhecido para furar o gesso sem garantia</div><div>Equipe própria treinada: instalação limpa, com prumo, nível e hora marcada</div></div>
        <div class="sl-compare__row"><div>Se precisar de assistência ou ajuste de bainha, fica sem suporte local</div><div>Atendimento local desde ${FOUNDED_YEAR}, garantia de 1 ano e até 5 anos nos projetos motorizados</div></div>
      </div>
    </div></section>
`;
}

export function footer() {
  return `
  <footer class="a-footer">
    <div class="a-wrap">
      <div class="a-footer__top">
        <span class="a-wordmark" style="color:var(--light);">ShineCortinas</span>
        <span>Volta Redonda, RJ · Seg a Sex, 08h às 17h · <a href="${WA}" data-wa="footer" style="color:var(--bronze-light);">(24) 99329-8763</a></span>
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
`;
}

// Botão flutuante verde removido para preservar o silêncio visual do padrão Atelier.
export function waFloat() { return ''; }
export function bar() { return ''; }

export function tail() {
  return `
  ${auroraMenu()}
  <script data-cfasync="false" src="/assets/shine-aurora.js?v=${AURORA_V}" defer></script>
  <script data-cfasync="false" src="/assets/shine-wa.js?v=${JS_V}" defer></script>
  <script type="speculationrules">
  {"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/lp/*"}},{"not":{"href_matches":"/app/*"}}]},"eagerness":"moderate"}]}
  </script>

</body>
</html>
`;
}
