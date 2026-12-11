// Moldura arquitetônica unificada — Padrão Atelier (Poliform · Kvadrat · Rimadesio)
// Cabeçalho minimalista + Menu de tela cheia + Zero emojis + Zero barra preta inferior.
export const AURORA_V = '8';
export const AURORA_CSS = `<link rel="stylesheet" href="/assets/shine-aurora.css?v=${AURORA_V}">`;

const WA_MENU =
  'https://wa.me/5524993298763?text=Ol%C3%A1%2C%20vim%20do%20site%20da%20Shine%20e%20quero%20planejar%20um%20projeto%20sob%20medida.';

const DESKTOP_NAV = [
  ['/cortinas/', 'Cortinas'],
  ['/persianas/', 'Persianas'],
  ['/cortina-motorizada/', 'Motorizadas'],
  ['/portfolio/', 'Obras'],
  ['/blog/', 'Guias']
];

export function auroraHeader(currentPath = '') {
  const navLinks = DESKTOP_NAV.map(([url, label]) => {
    const active =
      currentPath === url ||
      (url === '/blog/' && String(currentPath).startsWith('/blog/'));
    return `<a href="${url}" class="a-header__link"${active ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');

  return `<header class="a-header" id="a-header">
    <div class="a-header__in">
      <a href="/" class="a-wordmark">ShineCortinas</a>
      <div class="a-header__right">
        ${navLinks}
        <button type="button" class="a-menu-btn" data-open-menu aria-label="Abrir menu completo">
          <span>Menu</span>
          <span class="a-menu-lines" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
  </header>`;
}

export function auroraMenu() {
  return `<!-- MENU EDITORIAL DE TELA CHEIA (TODO O CATÁLOGO E SEO SEM POLUIR A TELA) -->
  <div class="a-overlay" id="a-menu-overlay" role="dialog" aria-modal="true" aria-hidden="true" aria-label="Menu completo ShineCortinas">
    <div class="a-overlay__top">
      <span class="a-wordmark">ShineCortinas</span>
      <button type="button" class="a-menu-btn" data-close-menu>Fechar</button>
    </div>

    <div class="a-overlay__body">
      <div>
        <ul class="a-overlay__primary">
          <li><a href="/">Início</a></li>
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

        <a class="a-btn-atelier" style="width:100%;" data-wa="menu-overlay" data-wa-custom="1" href="${WA_MENU}" target="_blank" rel="noopener noreferrer">
          <span>WhatsApp (24) 99329-8763</span>
        </a>
      </div>
    </div>
  </div>`;
}

export function auroraHead(head) {
  const clean = head.replace(/\s*<link rel="stylesheet" href="\/assets\/shine-aurora\.css[^"\n]*">/g, '');
  if (clean.includes('/assets/shine-leve.css')) {
    return clean.replace(/(<link rel="stylesheet" href="\/assets\/shine-leve\.css[^"\n]*">)/, () => `$1\n  ${AURORA_CSS}`).replace('$1', () => {
      const m = clean.match(/<link rel="stylesheet" href="\/assets\/shine-leve\.css[^"\n]*">/);
      return m ? m[0] : '';
    });
  }
  if (clean.includes('<script type="application/ld+json">')) {
    return clean.replace('<script type="application/ld+json">', () => `${AURORA_CSS}\n  <script type="application/ld+json">`);
  }
  return clean.replace('</head>', () => `  ${AURORA_CSS}\n</head>`);
}
