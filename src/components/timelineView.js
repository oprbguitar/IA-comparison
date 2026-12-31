import { AI_ERAS } from '../data/eras.js';
import { AI_MODELS } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

function getFillClass(score) {
  if (score >= 85) return 'is-high';
  if (score >= 65) return 'is-mid';
  return 'is-low';
}

export function renderMetricBar(label, value) {
  return `
    <div class="metric-row">
      <span class="metric-label">${label}</span>
      <div class="metric-track" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100" aria-label="${label}">
        <div class="metric-fill ${getFillClass(value)}" style="width:${value}%"></div>
      </div>
      <span class="metric-val">${value}</span>
    </div>
  `;
}

export function renderTimelineView(state) {
  const activeEra = state.selectedEra === 'all' ? null : AI_ERAS.find((e) => e.id === state.selectedEra);
  const q = state.searchQuery.trim().toLowerCase();

  const filteredModels = AI_MODELS.filter((m) => {
    if (state.selectedEra !== 'all' && m.eraId !== state.selectedEra) return false;
    if (state.regionFilter !== 'all' && m.region !== state.regionFilter) return false;
    if (state.licenseFilter === 'open' && m.licenseType !== 'open-weight') return false;
    if (state.licenseFilter === 'local' && !m.localRunnable) return false;
    if (state.licenseFilter === 'reasoning' && !m.isReasoning) return false;
    if (q) {
      const hay = `${m.name} ${m.provider} ${m.regionLabel} ${m.capabilitySummary} ${m.contemporaries} ${m.specs.ecosystem}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const eraTabsHtml = `
    <div class="era-tabs" role="tablist" aria-label="Filtrar por fase cronológica">
      <button class="era-tab" type="button" data-era="all" aria-pressed="${state.selectedEra === 'all'}">
        Todas las Fases (${AI_MODELS.length})
      </button>
      ${AI_ERAS.map(
        (era) => `
        <button class="era-tab" type="button" data-era="${era.id}" aria-pressed="${state.selectedEra === era.id}">
          ${era.shortLabel}
        </button>`
      ).join('')}
    </div>
  `;

  const filtersHtml = `
    <div class="filter-bar" aria-label="Filtros por región y tipo">
      <button class="chip-btn" type="button" data-region="all" aria-pressed="${state.regionFilter === 'all'}">Todas las regiones</button>
      <button class="chip-btn" type="button" data-region="us" aria-pressed="${state.regionFilter === 'us'}">EE.UU.</button>
      <button class="chip-btn" type="button" data-region="cn" aria-pressed="${state.regionFilter === 'cn'}">China</button>
      <button class="chip-btn" type="button" data-region="eu" aria-pressed="${state.regionFilter === 'eu'}">Europa</button>
      <button class="chip-btn" type="button" data-license="open" aria-pressed="${state.licenseFilter === 'open'}">Open Source / HF</button>
      <button class="chip-btn" type="button" data-license="local" aria-pressed="${state.licenseFilter === 'local'}">Ejecutable Local</button>
      <button class="chip-btn" type="button" data-license="reasoning" aria-pressed="${state.licenseFilter === 'reasoning'}">Solo Razonamiento</button>
    </div>
  `;

  const eraBannerHtml = activeEra
    ? `
      <section class="era-summary-card" aria-label="Resumen de la fase seleccionada">
        <div class="era-summary-top">
          <h2>${activeEra.title}</h2>
          <span class="era-meta-mono">${activeEra.dateRange} · Duración: ${activeEra.duration}</span>
        </div>
        <p class="model-summary">${activeEra.summary}</p>
        <div class="era-summary-grid">
          <div class="era-summary-box">
            <strong>Paradigma dominante</strong>
            ${activeEra.paradigm}
          </div>
          <div class="era-summary-box">
            <strong>Competencia Open Source &amp; China</strong>
            ${activeEra.openSourceGap}
          </div>
          <div class="era-summary-box">
            <strong>Gran cambio en capacidades</strong>
            ${activeEra.keyShift}
          </div>
        </div>
      </section>
    `
    : '';

  const cardsHtml =
    filteredModels.length > 0
      ? `<div class="models-grid">${filteredModels
          .map(
            (m) => `
          <article class="model-card">
            <div class="model-card-header">
              ${renderLogo(m.logoKey, 40)}
              <div class="model-card-title">
                <h3>${m.name}</h3>
                <div class="model-provider-line">${m.provider} · ${m.regionLabel}</div>
              </div>
            </div>

            <div class="badge-row">
              <span class="tag ${m.licenseType === 'open-weight' ? 'tag-open' : 'tag-prop'}">
                ${m.licenseType === 'open-weight' ? 'Open Weight' : 'Propietario'}
              </span>
              ${m.isReasoning ? '<span class="tag tag-reasoning">Razonamiento</span>' : ''}
              ${m.localRunnable ? '<span class="tag tag-region">Local / HF</span>' : ''}
              ${m.status === 'Retirado' ? '<span class="tag tag-status-retired">Retirado</span>' : ''}
            </div>

            <div class="model-date-line">
              <span>📅 ${m.releaseDate}</span>
              <span>⏱ ${m.phaseDuration}</span>
            </div>

            <p class="model-summary">${m.capabilitySummary}</p>

            <div class="metrics-list">
              ${renderMetricBar('Análisis lógico', m.metrics.logicReasoning)}
              ${renderMetricBar('Anti-alucinación', m.metrics.hallucinationControl)}
              ${renderMetricBar('Código Full-Stack', m.metrics.codingFullstack)}
              ${renderMetricBar('Ciencia / Lab', m.metrics.scientificAnalysis)}
            </div>

            <div class="model-card-actions">
              <button class="btn-secondary" type="button" data-open-model="${m.id}">Ver ficha completa</button>
              <button class="btn-primary" type="button" data-compare-model="${m.id}">Comparar VS</button>
            </div>
          </article>
        `
          )
          .join('')}</div>`
      : `<div class="empty-state">No hay modelos que coincidan con esos filtros. Prueba limpiar la búsqueda o cambiar de fase.</div>`;

  return `
    <section class="page-hero">
      <h1>Evolución de los Modelos de IA (2022–2026)</h1>
      <p>
        Explora cómo pasamos de los primeros modelos generativos a la revolución del razonamiento (o1, DeepSeek-R1, o3) y la frontera actual de diciembre 2026 (GPT-6.3 Astra, Claude Opus 5.6, Gemini 4 Carbon y el auge open-source chino y europeo en Hugging Face).
      </p>
      <div class="hero-stats-row">
        <div class="stat-tile">
          <div class="stat-tile-value">5 Fases</div>
          <div class="stat-tile-label">Nov 2022 → Dic 2026</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-value">1.15B</div>
          <div class="stat-tile-label">Descargas HF China vs 723M EE.UU. (2026)</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-value">69%</div>
          <div class="stat-tile-label">Nuevos fine-tunes en HF liderados por Qwen</div>
        </div>
        <div class="stat-tile">
          <div class="stat-tile-value">o3 → Local</div>
          <div class="stat-tile-label">El nivel de o3 (2025) ya corre en pesos abiertos</div>
        </div>
      </div>
    </section>

    ${eraTabsHtml}
    ${filtersHtml}
    ${eraBannerHtml}
    ${cardsHtml}
  `;
}
