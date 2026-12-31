import { AI_MODELS } from '../data/models.js';
import { AI_ERAS } from '../data/eras.js';
import { renderLogo } from '../data/logos.js';
import { renderMetricBar } from './timelineView.js';

const FAMILIES = ['Todas', 'Google', 'OpenAI', 'Anthropic', 'DeepSeek', 'Qwen', 'Mistral / Meta', 'Meta', 'xAI', 'China Open'];

function getModelById(id) {
  return AI_MODELS.find((m) => m.id === id);
}

function renderRelatedCard(m, refModel, relationKind) {
  const diffLogic = m.metrics.logicReasoning - refModel.metrics.logicReasoning;
  const diffCode = m.metrics.codingFullstack - refModel.metrics.codingFullstack;
  const diffLabel = (val) => (val > 0 ? `+${val}` : `${val}`);

  return `
    <article class="related-model-card">
      <div class="model-card-header">
        ${renderLogo(m.logoKey, 36)}
        <div class="model-card-title">
          <h4>${m.name}</h4>
          <div class="model-provider-line">${m.provider} · ${m.regionLabel} · ${m.releaseDate}</div>
        </div>
      </div>

      <div class="badge-row">
        <span class="tag ${m.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">
          ${m.modality.isMultimodal ? 'Multimodal' : 'Especializado'}
        </span>
        <span class="tag ${m.pcDownload.available ? 'tag-open' : 'tag-region'}">
          ${m.pcDownload.available ? `PC: ${m.pcDownload.compressedQ4Size.split('·')[0].trim()}` : 'Solo Nube'}
        </span>
        <span class="tag tag-region">Alucinación: ${m.hallucinationLevel}</span>
      </div>

      <p class="model-summary" style="font-size:13px">${m.capabilitySummary}</p>

      ${
        m.pcDownload.available
          ? `<div class="pc-mini-box">
               <strong>Descarga PC:</strong> ${m.pcDownload.compressedQ4Size} <span class="table-sub">(Sin comprimir: ${m.pcDownload.fp16Size})</span>
             </div>`
          : ''
      }

      <div class="related-scores-row">
        <span class="mini-pill">Lógica ${m.metrics.logicReasoning} (${diffLabel(diffLogic)})</span>
        <span class="mini-pill">Código ${m.metrics.codingFullstack} (${diffLabel(diffCode)})</span>
        <span class="mini-pill">Anti-Aluc. ${m.metrics.hallucinationControl}</span>
      </div>

      <div class="related-card-footer">
        <span class="table-sub">${relationKind === 'modern' ? 'Actual 2026' : 'Rival de su época'}</span>
        <button class="btn-primary btn-xs" type="button" data-select-explorer="${m.id}">
          Explorar este modelo →
        </button>
      </div>
    </article>
  `;
}

export function renderModelExplorerView(state) {
  const activeFamily = state.explorerFamily || 'Todas';
  const familyModels =
    activeFamily === 'Todas' ? AI_MODELS : AI_MODELS.filter((m) => m.family === activeFamily);

  const selected =
    getModelById(state.selectedExplorerModel) ||
    familyModels[0] ||
    getModelById('claude-opus-5-0') ||
    AI_MODELS[0];

  const era = AI_ERAS.find((e) => e.id === selected.eraId);
  const eraRivals = (selected.eraRivalIds || []).map(getModelById).filter(Boolean);
  const modernSurpassers = (selected.surpassedByIds || []).map(getModelById).filter(Boolean);

  return `
    <section class="page-hero">
      <h1>Explorador por Modelo: Selecciona 1 y Descubre Todo</h1>
      <p>
        Elige cualquier empresa y modelo (desde <strong>PaLM 2</strong> y <strong>GPT-3.5</strong> hasta <strong>Opus 5.0 / 5.6</strong>, <strong>Gemini 2.5 / 4</strong> o <strong>Qwen 4</strong>). Automáticamente se despliegan sus capacidades, si es multimodal o descargable en PC (con pesos comprimidos Q4 vs FP16), <strong>contra quién compitió en su época</strong> y <strong>qué modelos actuales ya lo igualan o sobrepasan</strong>.
      </p>
    </section>

    <!-- Paso 1: Elegir Empresa / Familia -->
    <div class="explorer-selector-panel">
      <div class="selector-step-label">1. Filtra por empresa o familia (opcional)</div>
      <div class="era-tabs" role="tablist" aria-label="Filtrar modelos por empresa">
        ${FAMILIES.map(
          (fam) => `
          <button class="era-tab" type="button" data-explorer-family="${fam}" aria-pressed="${activeFamily === fam}">
            ${fam}
          </button>`
        ).join('')}
      </div>

      <div class="selector-step-label" style="margin-top:10px">2. Toca un modelo para desplegar su radiografía, rivales de su época y sucesores actuales</div>
      <div class="model-picker-chips" role="listbox" aria-label="Seleccionar modelo a explorar">
        ${familyModels
          .map(
            (m) => `
          <button
            class="model-chip-btn"
            type="button"
            data-select-explorer="${m.id}"
            aria-pressed="${m.id === selected.id}"
          >
            ${renderLogo(m.logoKey, 20)}
            <span>${m.name}</span>
            <small>${m.releaseDate.split('(')[0].trim()}</small>
          </button>`
          )
          .join('')}
      </div>
    </div>

    <!-- Radiografía Completa del Modelo Elegido -->
    <section class="explorer-main-card" aria-label="Ficha completa del modelo seleccionado">
      <div class="explorer-main-header">
        <div class="model-card-header">
          ${renderLogo(selected.logoKey, 52)}
          <div class="model-card-title">
            <h2>${selected.name}</h2>
            <div class="model-provider-line">
              ${selected.provider} · ${selected.regionLabel} · Lanzamiento: <strong>${selected.releaseDate}</strong>
            </div>
          </div>
        </div>
        <div class="badge-row">
          <span class="tag ${selected.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">
            ${selected.modality.isMultimodal ? 'Multimodal' : 'Especializado (No multimodal)'}
          </span>
          <span class="tag ${selected.pcDownload.available ? 'tag-open' : 'tag-region'}">
            ${selected.pcDownload.available ? 'Abierto · Descargable en PC' : 'Propietario · Solo Nube'}
          </span>
          ${selected.isReasoning ? '<span class="tag tag-reasoning">Razonamiento</span>' : ''}
          <span class="tag ${selected.status === 'Retirado' ? 'tag-status-retired' : 'tag-open'}">${selected.status}</span>
        </div>
      </div>

      <div class="explorer-info-grid">
        <div class="explorer-info-box">
          <strong>Qué hizo en su época (${era ? era.shortLabel : ''})</strong>
          <p>${selected.inDevelopmentSummary}</p>
          <p style="margin-top:6px">${selected.capabilitySummary}</p>
        </div>

        <div class="explorer-info-box">
          <strong>Qué hace hoy (Dic 2026)</strong>
          <p>${selected.whatItDoesNow || selected.contemporaries}</p>
          <div class="model-date-line" style="margin-top:8px">
            <span>⏱ Fase: ${selected.phaseDuration}</span>
            <span>📄 Contexto: ${selected.specs.context}</span>
            <span>⚠️ Alucinación: ${selected.hallucinationLevel}</span>
          </div>
        </div>
      </div>

      <!-- Bloque Multimodalidad + Pesos PC / Compresión -->
      <div class="explorer-info-grid" style="margin-top:12px">
        <div class="explorer-info-box">
          <strong>Tipo de Modelo: Multimodalidad</strong>
          <div style="font-weight:700;margin-bottom:6px">${selected.modality.label}</div>
          <div class="badge-row">
            ${selected.modality.supports.map((s) => `<span class="mini-pill">${s}</span>`).join('')}
          </div>
        </div>

        <div class="explorer-info-box ${selected.pcDownload.available ? 'is-pc-open' : ''}">
          <strong>Descarga en PC, Pesos y Compresión</strong>
          <div class="pc-spec-grid">
            <div><span class="table-sub">Parámetros:</span> <strong>${selected.pcDownload.params}</strong></div>
            <div><span class="table-sub">Sin comprimir (FP16):</span> <strong>${selected.pcDownload.fp16Size}</strong></div>
            <div><span class="table-sub">Comprimido (Q4/Q8):</span> <strong>${selected.pcDownload.compressedQ4Size}</strong></div>
            <div><span class="table-sub">Hardware / PC:</span> <strong>${selected.pcDownload.hardware}</strong></div>
          </div>
          <p style="margin-top:6px;font-size:12.5px;color:var(--color-muted-text)">${selected.pcDownload.compressionNote} <strong>Para qué sirve:</strong> ${selected.pcDownload.bestFor}</p>
        </div>
      </div>

      <!-- Métricas y usos reales -->
      <div class="explorer-info-grid" style="margin-top:12px">
        <div class="explorer-info-box">
          <strong>Capacidades clave (índices orientativos)</strong>
          <div class="metrics-list" style="margin-top:6px">
            ${renderMetricBar('Análisis lógico', selected.metrics.logicReasoning)}
            ${renderMetricBar('Anti-alucinación', selected.metrics.hallucinationControl)}
            ${renderMetricBar('Código Full-Stack', selected.metrics.codingFullstack)}
            ${renderMetricBar('Ciencia / Lab', selected.metrics.scientificAnalysis)}
            ${renderMetricBar('Autonomía agéntica', selected.metrics.agenticAutonomy)}
          </div>
        </div>

        <div class="explorer-info-box">
          <strong>Ejemplos prácticos de uso</strong>
          <p><strong>Programación y BD:</strong> ${selected.realWorldCapabilities.programming}</p>
          <p style="margin-top:8px"><strong>Ciencia, Lab y Economía:</strong> ${selected.realWorldCapabilities.scienceAndDocs}</p>
        </div>
      </div>
    </section>

    <!-- Bloque Automático 1: Rivales de su momento -->
    <section class="auto-section" aria-label="Rivales que compitieron en su momento">
      <div class="auto-section-head">
        <h2>1. Rivales que compitieron con ${selected.name} en su momento</h2>
        <span class="era-meta-mono">${era ? era.dateRange : selected.releaseDate} · ${eraRivals.length} modelos</span>
      </div>
      <div class="related-grid">
        ${eraRivals.map((m) => renderRelatedCard(m, selected, 'rival')).join('')}
      </div>
    </section>

    <!-- Bloque Automático 2: Modelos actuales que ya lo igualan o sobrepasan -->
    <section class="auto-section" aria-label="Modelos actuales que ya igualan o sobrepasan a este modelo">
      <div class="auto-section-head">
        <h2>2. Modelos actuales (Dic 2026) a la altura o que ya sobrepasan a ${selected.name}</h2>
        <span class="era-meta-mono">Nube + Descargables en PC · ${modernSurpassers.length} modelos</span>
      </div>
      <div class="related-grid">
        ${modernSurpassers.map((m) => renderRelatedCard(m, selected, 'modern')).join('')}
      </div>
    </section>
  `;
}
