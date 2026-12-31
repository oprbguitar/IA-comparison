import { AI_MODELS } from './data/models.js';
import { renderLogo } from './data/logos.js';
import { renderModelExplorerView } from './components/modelExplorerView.js';
import { renderVisualTimelineView, getSortedTimelineModels } from './components/visualTimelineView.js';
import { renderSkillsView } from './components/skillsView.js';
import { renderTimelineView, renderMetricBar } from './components/timelineView.js';
import { renderO3SpotlightView } from './components/o3SpotlightView.js';
import { renderScenariosView } from './components/scenariosView.js';
import { renderDocsView } from './components/docsView.js';

/**
 * Modelo declarativo único de navegación (EOS APP-SHELL-NAVIGATION §3).
 */
const NAV_ITEMS = [
  {
    id: 'explorer',
    label: 'Explorar Modelo',
    shortLabel: 'Explorar',
    group: 'Descubrir',
    badge: 'Plegable',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`,
    guide: {
      title: 'Guía: Explorador Plegable por Modelo',
      steps: [
        'Pulsa "Cambiar modelo ▾" para abrir las carpetas plegables por empresa (Anthropic, OpenAI, Google, DeepSeek, Qwen, Mistral...).',
        'Al elegir cualquier modelo (por ejemplo Claude Opus 4.6), el selector se pliega automáticamente y despliega su historia, multimodalidad, pesos PC (FP16 vs Q4), rivales de su época y modelos actuales (de pago y gratuitos/open-source) que ya lo superan.'
      ]
    }
  },
  {
    id: 'visual-timeline',
    label: 'Línea Gráfica',
    shortLabel: 'Gráfica',
    group: 'Descubrir',
    badge: 'Animada',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/></svg>`,
    guide: {
      title: 'Guía: Línea de Tiempo Gráfica Animada',
      steps: [
        'Pulsa "▶ Reproducir evolución" para ver cómo nacieron y escalaron los modelos desde 2022 hasta Dic 2026.',
        'Haz clic en cualquier punto del gráfico SVG o mueve la barra de progreso para inspeccionar un hito y saltar a su comparación de rivales.'
      ]
    }
  },
  {
    id: 'skills',
    label: 'Por Habilidad',
    shortLabel: 'Habilidad',
    group: 'Entender',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    guide: {
      title: 'Guía: Modelos por Tipo de Habilidad',
      steps: [
        'Selecciona una habilidad (Analítica, Programación, Multimodal, Ciencia/Economía, Local en PC o Agentes).',
        'Activa los filtros rápidos para ver solo descargables en PC (con peso Q4/FP16) o solo multimodales.'
      ]
    }
  },
  {
    id: 'o3-spotlight',
    label: 'Cuadros por Familia',
    shortLabel: 'Cuadros',
    group: 'Entender',
    mobilePrimary: true,
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
    guide: {
      title: 'Guía: Cuadros Comparativos por Familia',
      steps: [
        'Alterna entre el Cuadro Maestro por Época, Linaje OpenAI, Linaje Claude/Opus (incluyendo 4.5, 4.6, 4.7 y 4.8) y la referencia o3 vs Open Source 2026.'
      ]
    }
  },
  {
    id: 'timeline',
    label: 'Catálogo Completo',
    shortLabel: 'Catálogo',
    group: 'Construir',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="12" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5 15.5 11M15.5 13l-7 3.5"/></svg>`,
    guide: {
      title: 'Guía: Catálogo y Búsqueda',
      steps: [
        'Filtra por fase, región (EE.UU., China, Europa), Open Source / HF o Ejecutable Local.'
      ]
    }
  },
  {
    id: 'scenarios',
    label: 'Casos Reales',
    shortLabel: 'Casos',
    group: 'Construir',
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/></svg>`,
    guide: {
      title: 'Guía: Casos Reales de Desarrollo y Ciencia',
      steps: [
        'Alterna entre Programación Full-Stack, Diseño de Bases de Datos, Ciencia/Laboratorio y Análisis Económico.'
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
        'Consulta cómo se separan hechos públicos verificados de índices editoriales comparativos (regla EOS §6).'
      ]
    }
  }
];

const state = {
  route: 'explorer',
  selectedExplorerModel: 'claude-opus-4-6',
  pickerOpen: false,
  openCompanyGroup: 'Anthropic',
  modernFilter: 'all',
  visualTimelineFilter: 'all',
  visualTimelineStep: AI_MODELS.length - 1,
  visualTimelinePlaying: false,
  selectedSkill: 'analytic',
  skillOnlyPc: false,
  skillOnlyMultimodal: false,
  selectedEra: 'all',
  regionFilter: 'all',
  licenseFilter: 'all',
  searchQuery: '',
  selectedScenario: 'fullstack-realtime',
  familyTab: 'matrix',
  drawerOpen: false
};

let playbackTimer = null;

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

function stopPlayback() {
  state.visualTimelinePlaying = false;
  if (playbackTimer) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
}

function startPlayback() {
  const list = getSortedTimelineModels(state.visualTimelineFilter);
  if (state.visualTimelineStep >= list.length - 1) {
    state.visualTimelineStep = 0;
  }
  state.visualTimelinePlaying = true;
  renderView();
  playbackTimer = setInterval(() => {
    const models = getSortedTimelineModels(state.visualTimelineFilter);
    if (state.visualTimelineStep < models.length - 1) {
      state.visualTimelineStep += 1;
      renderView();
    } else {
      stopPlayback();
      renderView();
    }
  }, 850);
}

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
    <button class="nav-item" type="button" data-action="open-guide" title="Guía de la sección" aria-label="Guía de la sección">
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
    case 'visual-timeline':
      html = renderVisualTimelineView(state);
      break;
    case 'skills':
      html = renderSkillsView(state);
      break;
    case 'o3-spotlight':
      html = renderO3SpotlightView(state);
      break;
    case 'timeline':
      html = renderTimelineView(state);
      break;
    case 'scenarios':
      html = renderScenariosView(state);
      break;
    case 'docs':
      html = renderDocsView();
      break;
    case 'explorer':
    default:
      html = renderModelExplorerView(state);
      break;
  }
  els.viewRoot.innerHTML = html;
  renderNavigation();
}

function navigate(routeId) {
  if (routeId !== 'visual-timeline') {
    stopPlayback();
  }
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
      Pulsa <code>Escape</code> para cerrar ventanas o cajones. Puedes cambiar entre 4 temas (incluyendo Alto Contraste) en la cabecera superior.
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
      <span class="tag ${m.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">${m.modality.label}</span>
      <span class="tag ${m.pcDownload.available ? 'tag-open' : 'tag-region'}">${m.pcDownload.available ? 'Gratis / Descargable PC' : 'De Pago / Solo Nube'}</span>
      <span class="tag tag-region">Alucinación: ${m.hallucinationLevel}</span>
    </div>

    <div class="detail-section">
      <h4>Breve historia — Qué ocurrió</h4>
      <p class="model-summary">${m.inDevelopmentSummary} ${m.capabilitySummary}</p>
      <p class="model-summary" style="margin-top:6px;color:var(--color-muted-text)">${m.whatItDoesNow || ''}</p>
    </div>

    <div class="detail-section">
      <h4>Descarga en PC, Pesos y Compresión</h4>
      <p class="model-summary">
        <strong>Parámetros:</strong> ${m.pcDownload.params}<br/>
        <strong>Sin comprimir (FP16):</strong> ${m.pcDownload.fp16Size}<br/>
        <strong>Comprimido (Q4/Q8):</strong> ${m.pcDownload.compressedQ4Size}<br/>
        <strong>Hardware:</strong> ${m.pcDownload.hardware}
      </p>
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

    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn-primary" type="button" data-select-explorer="${m.id}">Ir a comparación de rivales y sucesores →</button>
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
      stopPlayback();
      state.route = 'timeline';
    }
    renderView();
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'vt-range') {
      stopPlayback();
      state.visualTimelineStep = Number(e.target.value);
      renderView();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      els.guideModal.hidden = true;
      els.modelModal.hidden = true;
      if (state.drawerOpen) setDrawer(false);
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target.closest(
      '[data-nav],[data-toggle-picker],[data-toggle-company],[data-modern-filter],[data-select-explorer],[data-vt-action],[data-vt-filter],[data-vt-select-idx],[data-skill-id],[data-skill-toggle],[data-era],[data-region],[data-license],[data-open-model],[data-compare-model],[data-duel-pair],[data-scenario],[data-family-tab],[data-action]'
    );
    if (!target) return;

    if (target.dataset.togglePicker) {
      state.pickerOpen = !state.pickerOpen;
      renderView();
      return;
    }

    if (target.dataset.toggleCompany) {
      const grp = target.dataset.toggleCompany;
      state.openCompanyGroup = state.openCompanyGroup === grp ? '' : grp;
      renderView();
      return;
    }

    if (target.dataset.modernFilter) {
      state.modernFilter = target.dataset.modernFilter;
      renderView();
      return;
    }

    if (target.dataset.selectExplorer) {
      els.modelModal.hidden = true;
      state.selectedExplorerModel = target.dataset.selectExplorer;
      const chosen = AI_MODELS.find((m) => m.id === state.selectedExplorerModel);
      if (chosen) state.openCompanyGroup = chosen.family;
      state.pickerOpen = false;
      state.modernFilter = 'all';
      navigate('explorer');
      return;
    }

    if (target.dataset.vtAction) {
      const act = target.dataset.vtAction;
      if (act === 'toggle-play') {
        if (state.visualTimelinePlaying) {
          stopPlayback();
          renderView();
        } else {
          startPlayback();
        }
      } else if (act === 'restart') {
        stopPlayback();
        state.visualTimelineStep = 0;
        startPlayback();
      } else if (act === 'show-all') {
        stopPlayback();
        state.visualTimelineStep = getSortedTimelineModels(state.visualTimelineFilter).length - 1;
        renderView();
      }
      return;
    }

    if (target.dataset.vtFilter) {
      stopPlayback();
      state.visualTimelineFilter = target.dataset.vtFilter;
      state.visualTimelineStep = getSortedTimelineModels(state.visualTimelineFilter).length - 1;
      renderView();
      return;
    }

    if (target.dataset.vtSelectIdx !== undefined) {
      stopPlayback();
      state.visualTimelineStep = Number(target.dataset.vtSelectIdx);
      renderView();
      return;
    }

    if (target.dataset.skillId) {
      state.selectedSkill = target.dataset.skillId;
      renderView();
      return;
    }

    if (target.dataset.skillToggle === 'pc') {
      state.skillOnlyPc = !state.skillOnlyPc;
      renderView();
      return;
    }

    if (target.dataset.skillToggle === 'multimodal') {
      state.skillOnlyMultimodal = !state.skillOnlyMultimodal;
      renderView();
      return;
    }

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

    if (target.dataset.compareModel || target.dataset.duelPair) {
      els.modelModal.hidden = true;
      const id = target.dataset.compareModel || target.dataset.duelPair.split('|')[0];
      state.selectedExplorerModel = id;
      state.pickerOpen = false;
      navigate('explorer');
      return;
    }

    if (target.dataset.scenario) {
      state.selectedScenario = target.dataset.scenario;
      renderView();
    }
  });
}

function bootstrap() {
  const syncFromHash = () => {
    const hash = window.location.hash.replace('#', '');
    if (NAV_ITEMS.some((i) => i.id === hash)) {
      if (hash !== 'visual-timeline') stopPlayback();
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
