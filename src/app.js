import { AI_MODELS } from './data/models.js';
import { renderLogo } from './data/logos.js';
import { renderTimelineView, renderMetricBar } from './components/timelineView.js';
import { renderComparatorView } from './components/comparatorView.js';
import { renderO3SpotlightView } from './components/o3SpotlightView.js';
import { renderScenariosView } from './components/scenariosView.js';
import { renderDocsView } from './components/docsView.js';

/**
 * Modelo declarativo único de navegación (EOS APP-SHELL-NAVIGATION §3).
 * Alimenta menú completo, compacto, cajón móvil, barra inferior y guía contextual.
 */
const NAV_ITEMS = [
  {
    id: 'timeline',
    label: 'Línea de Tiempo',
    shortLabel: 'Fases',
    group: 'Descubrir',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="12" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 15.5 11M15.5 13l-7 3.5"/></svg>`,
    guide: {
      title: 'Guía: Línea de Tiempo (2022–2026)',
      steps: [
        'Usa las pestañas de fases arriba para viajar desde GPT-4 (2023) hasta GPT-6.3 Astra, Claude Opus 5.6 y Gemini 4 (Dic 2026).',
        'Filtra por región (EE.UU., China, Europa) o por tipo (Open Source / HF, Ejecutable Local, Solo Razonamiento).',
        'Pulsa "Ver ficha completa" para ver alucinaciones y ejemplos de desarrollo, o "Comparar VS" para llevar ese modelo directo a un duelo.'
      ]
    }
  },
  {
    id: 'comparator',
    label: 'Comparador VS',
    shortLabel: 'Duelo VS',
    group: 'Entender',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
    guide: {
      title: 'Guía: Comparador Interactivo VS',
      steps: [
        'Elige cualquiera de los duelos rápidos (por ejemplo "o3 vs Qwen 4 Local") o selecciona libremente Modelo A y Modelo B.',
        'Las barras comparan 5 ejes: Análisis lógico, Control de alucinaciones, Código Full-Stack, Ciencia/Lab y Autonomía.',
        'Debajo verás qué tenía en desarrollo cada uno y qué puede construir en proyectos reales.'
      ]
    }
  },
  {
    id: 'o3-spotlight',
    label: 'Cuadros por Familia',
    shortLabel: 'Cuadros',
    group: 'Entender',
    badge: '2022–26',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
    guide: {
      title: 'Guía: Cuadros Comparativos por Familia',
      steps: [
        'Usa las pestañas superiores para alternar entre el Cuadro Maestro por Época (OpenAI vs Claude/Opus vs Gemini vs Open Source), el Linaje completo de OpenAI, el Linaje completo de Claude/Opus y la referencia OpenAI o3 vs Open Source 2026.',
        'En escritorio verás la matriz completa en columnas; en celular cada fila se adapta automáticamente a tarjeta comparativa.'
      ]
    }
  },
  {
    id: 'scenarios',
    label: 'Casos Reales',
    shortLabel: 'Casos',
    group: 'Construir',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/></svg>`,
    guide: {
      title: 'Guía: Casos Reales de Desarrollo y Ciencia',
      steps: [
        'Alterna entre Programación Full-Stack, Diseño de Bases de Datos, Ciencia/Laboratorio y Análisis Económico.',
        'Observa cómo evolucionó la capacidad real entre 2023, 2025 (era o3) y diciembre 2026 en nube y local.'
      ]
    }
  },
  {
    id: 'docs',
    label: 'Documentación & EOS',
    shortLabel: 'Docs',
    group: 'Referencia',
    footerOnly: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    guide: {
      title: 'Guía: Metodología y Evidencia EOS',
      steps: [
        'Consulta cómo se separan hechos públicos verificados de índices editoriales comparativos (regla EOS §6).',
        'Explora la distribución global de descargas en Hugging Face 2026 y la galería de laboratorios.'
      ]
    }
  }
];

const state = {
  route: 'timeline',
  selectedEra: 'all',
  regionFilter: 'all',
  licenseFilter: 'all',
  searchQuery: '',
  compareA: 'openai-o3',
  compareB: 'qwen-4-ecosystem',
  selectedScenario: 'fullstack-realtime',
  familyTab: 'matrix',
  drawerOpen: false
};

const els = {
  sidebar: document.getElementById('app-sidebar'),
  sidebarNav: document.getElementById('sidebar-nav'),
  sidebarFooter: document.getElementById('sidebar-footer'),
  mobileBottomNav: document.getElementById('mobile-bottom-nav'),
  drawerBackdrop: document.getElementById('drawer-backdrop'),
  menuToggle: document.getElementById('btn-menu-toggle'),
  searchInput: document.getElementById('global-search'),
  themeSelect: document.getElementById('theme-select'),
  viewRoot: document.getElementById('view-root'),
  guideModal: document.getElementById('guide-modal'),
  guideTitle: document.getElementById('guide-modal-title'),
  guideBody: document.getElementById('guide-modal-body'),
  modelModal: document.getElementById('model-modal'),
  modelTitle: document.getElementById('model-modal-title'),
  modelBody: document.getElementById('model-modal-body')
};

function isMobileViewport() {
  return window.innerWidth < 900;
}

function setDrawer(open) {
  state.drawerOpen = open;
  els.sidebar.classList.toggle('is-open', open);
  els.drawerBackdrop.hidden = !open;
  els.menuToggle.setAttribute('aria-expanded', String(open));
}

function toggleSidebar() {
  if (isMobileViewport()) {
    setDrawer(!state.drawerOpen);
  } else {
    const isCompact = document.documentElement.getAttribute('data-sidebar') === 'compact';
    if (isCompact) {
      document.documentElement.removeAttribute('data-sidebar');
      try { localStorage.setItem('ia-atlas-sidebar', 'full'); } catch {}
    } else {
      document.documentElement.setAttribute('data-sidebar', 'compact');
      try { localStorage.setItem('ia-atlas-sidebar', 'compact'); } catch {}
    }
  }
}

function renderNavigation() {
  const groups = ['Descubrir', 'Entender', 'Construir'];
  els.sidebarNav.innerHTML = groups
    .map((group) => {
      const items = NAV_ITEMS.filter((i) => i.group === group && !i.footerOnly);
      return `
        <div class="nav-group">
          <div class="nav-group-label">${group}</div>
          ${items
            .map(
              (item) => `
            <button
              class="nav-item"
              type="button"
              data-nav="${item.id}"
              title="${item.label}"
              aria-label="${item.label}"
              aria-current="${state.route === item.id ? 'page' : 'false'}"
            >
              <span class="nav-item-icon">${item.icon}</span>
              <span class="nav-item-label">${item.label}</span>
              ${item.badge ? `<span class="nav-item-badge">${item.badge}</span>` : ''}
            </button>`
            )
            .join('')}
        </div>`;
    })
    .join('');

  const docsItem = NAV_ITEMS.find((i) => i.id === 'docs');
  els.sidebarFooter.innerHTML = `
    <button
      class="nav-item"
      type="button"
      data-action="open-guide"
      title="Guía de la sección"
      aria-label="Guía de la sección"
    >
      <span class="nav-item-icon">❓</span>
      <span class="nav-item-label">Guía</span>
    </button>
    <button
      class="nav-item"
      type="button"
      data-nav="docs"
      title="${docsItem.label}"
      aria-label="${docsItem.label}"
      aria-current="${state.route === 'docs' ? 'page' : 'false'}"
    >
      <span class="nav-item-icon">${docsItem.icon}</span>
      <span class="nav-item-label">Documentación</span>
    </button>
  `;

  els.mobileBottomNav.innerHTML = NAV_ITEMS.filter((i) => i.mobilePrimary)
    .map(
      (item) => `
      <button
        class="mobile-nav-btn"
        type="button"
        data-nav="${item.id}"
        aria-current="${state.route === item.id ? 'page' : 'false'}"
      >
        ${item.icon}
        <span>${item.shortLabel}</span>
      </button>`
    )
    .join('');
}

function renderView() {
  let html = '';
  switch (state.route) {
    case 'comparator':
      html = renderComparatorView(state);
      break;
    case 'o3-spotlight':
      html = renderO3SpotlightView(state);
      break;
    case 'scenarios':
      html = renderScenariosView(state);
      break;
    case 'docs':
      html = renderDocsView();
      break;
    case 'timeline':
    default:
      html = renderTimelineView(state);
      break;
  }
  els.viewRoot.innerHTML = html;
  renderNavigation();
}

function navigate(routeId) {
  state.route = routeId;
  if (window.location.hash !== `#${routeId}`) {
    history.replaceState(null, '', `#${routeId}`);
  }
  if (state.drawerOpen) setDrawer(false);
  renderView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openGuideModal() {
  const item = NAV_ITEMS.find((i) => i.id === state.route) || NAV_ITEMS[0];
  els.guideTitle.textContent = item.guide.title;
  els.guideBody.innerHTML = `
    <ol style="margin:0;padding-left:20px;display:grid;gap:10px">
      ${item.guide.steps.map((s) => `<li>${s}</li>`).join('')}
    </ol>
    <p style="margin-top:16px;font-size:12.5px;color:var(--color-muted-text)">
      Atajo de teclado: pulsa <code>Escape</code> para cerrar ventanas o cajones. Puedes cambiar el tema (incluyendo Alto Contraste) en la cabecera superior.
    </p>
  `;
  els.guideModal.hidden = false;
}

function openModelModal(modelId) {
  const m = AI_MODELS.find((x) => x.id === modelId);
  if (!m) return;
  els.modelTitle.innerHTML = `${renderLogo(m.logoKey, 36)}<div><h2>${m.name}</h2><div class="model-provider-line">${m.provider} · ${m.regionLabel} · ${m.releaseDate}</div></div>`;
  els.modelBody.innerHTML = `
    <div class="badge-row" style="margin-bottom:14px">
      <span class="tag ${m.licenseType === 'open-weight' ? 'tag-open' : 'tag-prop'}">${m.licenseLabel}</span>
      <span class="tag tag-region">Alucinación: ${m.hallucinationLevel}</span>
      <span class="tag tag-region">Duración fase: ${m.phaseDuration}</span>
    </div>

    <div class="detail-section">
      <h4>Qué tenía en desarrollo / salto técnico</h4>
      <p class="model-summary">${m.inDevelopmentSummary}</p>
    </div>

    <div class="detail-section">
      <h4>Resumen de capacidades</h4>
      <p class="model-summary">${m.capabilitySummary}</p>
    </div>

    <div class="detail-section">
      <h4>Competencia en su momento</h4>
      <p class="model-summary">${m.contemporaries}</p>
    </div>

    <div class="detail-section">
      <h4>Índices comparativos (orientativos)</h4>
      <div class="metrics-list">
        ${renderMetricBar('Análisis lógico', m.metrics.logicReasoning)}
        ${renderMetricBar('Anti-alucinación', m.metrics.hallucinationControl)}
        ${renderMetricBar('Código Full-Stack', m.metrics.codingFullstack)}
        ${renderMetricBar('Ciencia / Lab', m.metrics.scientificAnalysis)}
        ${renderMetricBar('Autonomía agéntica', m.metrics.agenticAutonomy)}
      </div>
    </div>

    <div class="detail-section">
      <h4>Programación: BD, alineación y web full-stack</h4>
      <p class="model-summary">${m.realWorldCapabilities.programming}</p>
    </div>

    <div class="detail-section">
      <h4>Documentos científicos, económicos y laboratorio</h4>
      <p class="model-summary">${m.realWorldCapabilities.scienceAndDocs}</p>
    </div>

    <div class="detail-section">
      <h4>Especificaciones y despliegue</h4>
      <div class="model-date-line">
        <span>Contexto: ${m.specs.context}</span>
        <span>Costo/VRAM: ${m.specs.costOrVram}</span>
        <span>Local: ${m.localNote}</span>
      </div>
    </div>

    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn-primary" type="button" data-compare-model="${m.id}">Llevar al Comparador VS</button>
      <button class="btn-secondary" type="button" data-duel-pair="openai-o3|${m.id}">Comparar contra OpenAI o3</button>
    </div>
  `;
  els.modelModal.hidden = false;
}

function initEvents() {
  els.menuToggle.addEventListener('click', toggleSidebar);
  els.drawerBackdrop.addEventListener('click', () => setDrawer(false));

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  els.themeSelect.value = currentTheme;
  els.themeSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    document.documentElement.setAttribute('data-theme', val);
    try { localStorage.setItem('ia-atlas-theme', val); } catch {}
  });

  document.getElementById('btn-open-guide').addEventListener('click', openGuideModal);
  document.getElementById('btn-close-guide').addEventListener('click', () => (els.guideModal.hidden = true));
  document.getElementById('btn-close-model').addEventListener('click', () => (els.modelModal.hidden = true));

  els.guideModal.addEventListener('click', (e) => {
    if (e.target === els.guideModal) els.guideModal.hidden = true;
  });
  els.modelModal.addEventListener('click', (e) => {
    if (e.target === els.modelModal) els.modelModal.hidden = true;
  });

  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.route !== 'timeline') {
      state.route = 'timeline';
    }
    renderView();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      els.guideModal.hidden = true;
      els.modelModal.hidden = true;
      if (state.drawerOpen) setDrawer(false);
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-nav],[data-era],[data-region],[data-license],[data-open-model],[data-compare-model],[data-preset-a],[data-duel-pair],[data-scenario],[data-family-tab],[data-action]');
    if (!target) return;

    if (target.dataset.familyTab) {
      state.familyTab = target.dataset.familyTab;
      renderView();
      return;
    }

    if (target.dataset.nav) {
      e.preventDefault();
      navigate(target.dataset.nav);
      return;
    }

    if (target.dataset.action === 'open-guide') {
      if (state.drawerOpen) setDrawer(false);
      openGuideModal();
      return;
    }

    if (target.dataset.era) {
      state.selectedEra = target.dataset.era;
      renderView();
      return;
    }

    if (target.dataset.region) {
      state.regionFilter = target.dataset.region;
      renderView();
      return;
    }

    if (target.dataset.license) {
      state.licenseFilter = state.licenseFilter === target.dataset.license ? 'all' : target.dataset.license;
      renderView();
      return;
    }

    if (target.dataset.openModel) {
      openModelModal(target.dataset.openModel);
      return;
    }

    if (target.dataset.compareModel) {
      els.modelModal.hidden = true;
      state.compareB = target.dataset.compareModel;
      if (state.compareA === state.compareB) {
        state.compareA = state.compareB === 'openai-o3' ? 'qwen-4-ecosystem' : 'openai-o3';
      }
      navigate('comparator');
      return;
    }

    if (target.dataset.presetA && target.dataset.presetB) {
      state.compareA = target.dataset.presetA;
      state.compareB = target.dataset.presetB;
      renderView();
      return;
    }

    if (target.dataset.duelPair) {
      els.modelModal.hidden = true;
      const [a, b] = target.dataset.duelPair.split('|');
      state.compareA = a;
      state.compareB = b;
      navigate('comparator');
      return;
    }

    if (target.dataset.scenario) {
      state.selectedScenario = target.dataset.scenario;
      renderView();
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'select-model-a') {
      state.compareA = e.target.value;
      renderView();
    } else if (e.target.id === 'select-model-b') {
      state.compareB = e.target.value;
      renderView();
    }
  });
}

function bootstrap() {
  const syncFromHash = () => {
    const hash = window.location.hash.replace('#', '');
    if (NAV_ITEMS.some((i) => i.id === hash)) {
      state.route = hash;
      renderView();
    }
  };
  window.addEventListener('hashchange', syncFromHash);
  const hash = window.location.hash.replace('#', '');
  if (NAV_ITEMS.some((i) => i.id === hash)) {
    state.route = hash;
  }
  initEvents();
  renderView();
}

bootstrap();
