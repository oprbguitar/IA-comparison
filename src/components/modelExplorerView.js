import { AI_MODELS, getModelAccessMeta } from '../data/models.js';
import { AI_ERAS } from '../data/eras.js';
import { renderLogo } from '../data/logos.js';
import { renderMetricBar } from './timelineView.js';

const COMPANY_GROUPS = [
  { id: 'Anthropic', label: 'Anthropic (Claude 2 → 4.5 / 4.6 / 4.7 / 4.8 → Opus 5.6)', logoKey: 'anthropic' },
  { id: 'OpenAI', label: 'OpenAI (GPT-3.5 → o3 → gpt-oss Open → GPT-6.3 Astra)', logoKey: 'openai' },
  { id: 'Google', label: 'Google (PaLM 2 → Gemini 1.0–4 → Gemma 4 Local)', logoKey: 'google' },
  { id: 'xAI', label: 'xAI / SpaceXSI (Grok 4.7 → Grok 5 Beta)', logoKey: 'xai' },
  { id: 'DeepSeek', label: 'DeepSeek — China (R1 MIT → V4 Pro / V4.1 Flash)', logoKey: 'deepseek' },
  { id: 'Qwen', label: 'Alibaba Qwen — China (Qwen3-Coder → Qwen 4 Local)', logoKey: 'qwen' },
  { id: 'Open Source EE.UU.', label: 'Open Source EE.UU. (Phi-4 · AI2 OLMo · NVIDIA Nemotron)', logoKey: 'huggingface' },
  { id: 'Meta', label: 'Meta Llama — EE.UU. (Llama 3.1 → Llama 4)', logoKey: 'meta' },
  { id: 'Mistral / Meta', label: 'Mistral AI — Europa (7B → Large 4 / Mistral 5)', logoKey: 'mistral' },
  { id: 'China Open', label: 'Otros China (GLM-5.4 · Kimi K3.1 · MiniMax-M2.7)', logoKey: 'kimi' }
];

function getModelById(id) {
  return AI_MODELS.find((m) => m.id === id);
}

function getPricingBadge(m) {
  if (m.pcDownload.available) {
    return { cls: 'tag-open', text: 'Gratis / Open Source (PC)' };
  }
  const costStr = (m.specs.costOrVram || '').toLowerCase();
  if (costStr.includes('0.60') || costStr.includes('económic') || costStr.includes('helium') || costStr.includes('mini')) {
    return { cls: 'tag-reasoning', text: 'De Pago (Generalista Económico)' };
  }
  return { cls: 'tag-prop', text: 'De Pago (Cerrado / Flagship)' };
}

function classifyModernRelation(m, refModel) {
  const avgM =
    (m.metrics.logicReasoning + m.metrics.codingFullstack + m.metrics.hallucinationControl + m.metrics.scientificAnalysis) / 4;
  const avgRef =
    (refModel.metrics.logicReasoning + refModel.metrics.codingFullstack + refModel.metrics.hallucinationControl + refModel.metrics.scientificAnalysis) / 4;

  if (m.pcDownload.available) {
    return avgM >= avgRef ? 'Open Source / Gratis · Supera o iguala' : 'Open Source / Gratis · Alternativa local';
  }
  if (avgM > avgRef + 1) {
    return 'Supera en todos sus términos (Flagship)';
  }
  return 'Generalista actual · Mantiene calidad';
}

function renderRelatedCard(m, refModel, relationKind) {
  const diffLogic = m.metrics.logicReasoning - refModel.metrics.logicReasoning;
  const diffCode = m.metrics.codingFullstack - refModel.metrics.codingFullstack;
  const diffLabel = (val) => (val > 0 ? `+${val}` : `${val}`);
  const pricing = getPricingBadge(m);
  const relationLabel =
    relationKind === 'modern' ? classifyModernRelation(m, refModel) : `Rival en su época (${m.releaseDate.split('(')[0].trim()})`;

  return `
    <article class="related-model-card animate-reveal">
      <div class="model-card-header">
        ${renderLogo(m.logoKey, 36)}
        <div class="model-card-title">
          <h4>${m.name}</h4>
          <div class="model-provider-line">${m.provider} · ${m.regionLabel} · <strong>${m.releaseDate}</strong></div>
        </div>
      </div>

      <div class="badge-row">
        <span class="tag ${pricing.cls}">${pricing.text}</span>
        <span class="tag ${m.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">
          ${m.modality.isMultimodal ? 'Multimodal' : 'Especializado'}
        </span>
        <span class="tag tag-region">Alucinación: ${m.hallucinationLevel}</span>
      </div>

      <p class="model-summary" style="font-size:13px">${m.inDevelopmentSummary}</p>

      ${
        m.pcDownload.available
          ? `<div class="pc-mini-box">
               <strong>Descarga PC:</strong> ${m.pcDownload.compressedQ4Size} <span class="table-sub">(FP16: ${m.pcDownload.fp16Size})</span>
             </div>`
          : ''
      }

      <div class="related-scores-row">
        <span class="mini-pill">Lógica ${m.metrics.logicReasoning} (${diffLabel(diffLogic)})</span>
        <span class="mini-pill">Código ${m.metrics.codingFullstack} (${diffLabel(diffCode)})</span>
        <span class="mini-pill">Anti-Aluc. ${m.metrics.hallucinationControl}</span>
      </div>

      <div class="related-card-footer">
        <span class="table-sub" style="font-weight:700">${relationLabel}</span>
        <button class="btn-primary btn-xs" type="button" data-select-explorer="${m.id}">
          Explorar →
        </button>
      </div>
    </article>
  `;
}

export function renderModelExplorerView(state) {
  const selected =
    getModelById(state.selectedExplorerModel) ||
    getModelById('claude-opus-4-6') ||
    AI_MODELS[0];

  const pickerOpen = Boolean(state.pickerOpen);
  const openGroup = state.openCompanyGroup || selected.family;
  const modernFilter = state.modernFilter || 'all';

  const era = AI_ERAS.find((e) => e.id === selected.eraId);
  const pricing = getPricingBadge(selected);
  const eraRivals = (selected.eraRivalIds || []).map(getModelById).filter(Boolean);

  const allModern = (selected.surpassedByIds || []).map(getModelById).filter(Boolean);
  const filteredModern = allModern.filter((m) => {
    if (modernFilter === 'open') return m.pcDownload.available;
    if (modernFilter === 'paid') return !m.pcDownload.available;
    return true;
  });

  return `
    <section class="page-hero">
      <h1>Explorador por Modelo (Selector Plegable)</h1>
      <p>
        Despliega el selector, elige un modelo por empresa y vuelve a plegarlo para leer sin ruido: verás su <strong>historia</strong>, si es <strong>multimodal o descargable en PC</strong> (pesos FP16 vs Q4 comprimido), <strong>quiénes lo contrastaron en su época con fecha</strong> y <strong>qué modelos actuales (de pago y gratuitos/abiertos) ya lo superan o mantienen su calidad</strong>.
      </p>
    </section>

    <!-- Selector Encapsulado Plegable / Desplegable -->
    <section class="collapsible-picker" aria-label="Selector plegable de modelos">
      <div class="picker-bar">
        <div class="picker-bar-current">
          ${renderLogo(selected.logoKey, 34)}
          <div>
            <div class="picker-bar-eyebrow">Modelo seleccionado · ${selected.family}</div>
            <strong>${selected.name}</strong> <span class="era-meta-mono">(${selected.releaseDate.split('(')[0].trim()})</span>
          </div>
        </div>
        <div class="picker-bar-actions">
          <button
            class="btn-primary btn-xs"
            type="button"
            data-toggle-picker="true"
            aria-expanded="${pickerOpen}"
          >
            ${pickerOpen ? 'Plegar catálogo ▴' : `Cambiar modelo (${AI_MODELS.length}) ▾`}
          </button>
          <button class="btn-secondary btn-xs" type="button" data-nav="visual-timeline">
            Ver Línea Gráfica →
          </button>
        </div>
      </div>

      ${
        pickerOpen
          ? `
        <div class="picker-drawer animate-reveal">
          <p class="table-sub" style="margin:0 0 10px">
            Toca una empresa para abrir su carpeta y selecciona un modelo (el selector se plegará automáticamente para mostrar su análisis):
          </p>
          <div class="company-accordions">
            ${COMPANY_GROUPS.map((grp) => {
              const items = AI_MODELS.filter((m) => m.family === grp.id);
              if (!items.length) return '';
              const isExpanded = openGroup === grp.id;
              return `
                <div class="company-acc ${isExpanded ? 'is-open' : ''}">
                  <button
                    class="company-acc-trigger"
                    type="button"
                    data-toggle-company="${grp.id}"
                    aria-expanded="${isExpanded}"
                  >
                    <span class="company-acc-left">
                      ${renderLogo(grp.logoKey, 24)}
                      <span>${grp.label}</span>
                    </span>
                    <span class="company-acc-meta">
                      <span class="mini-pill">${items.length}</span>
                      <span>${isExpanded ? '▴' : '▾'}</span>
                    </span>
                  </button>
                  ${
                    isExpanded
                      ? `
                    <div class="company-acc-body animate-reveal">
                      ${items
                        .map(
                          (m) => `
                        <button
                          class="acc-model-row"
                          type="button"
                          data-select-explorer="${m.id}"
                          aria-pressed="${m.id === selected.id}"
                        >
                          <span class="acc-model-name">
                            <strong>${m.name}</strong>
                            <small>${m.releaseDate}</small>
                          </span>
                          <span class="acc-model-tags">
                            <span class="mini-pill">${m.pcDownload.available ? 'PC Open' : 'Nube'}</span>
                            <span class="mini-pill">Lógica ${m.metrics.logicReasoning}</span>
                          </span>
                        </button>`
                        )
                        .join('')}
                    </div>`
                      : ''
                  }
                </div>`;
            }).join('')}
          </div>
        </div>`
          : ''
      }
    </section>

    <!-- Radiografía Completa del Modelo Elegido -->
    <section class="explorer-main-card animate-reveal" aria-label="Ficha completa del modelo seleccionado">
      <div class="explorer-main-header">
        <div class="model-card-header">
          ${renderLogo(selected.logoKey, 52)}
          <div class="model-card-title">
            <h2>${selected.name}</h2>
            <div class="model-provider-line">
              ${selected.provider} · ${selected.regionLabel} · Fecha: <strong>${selected.releaseDate}</strong>
            </div>
          </div>
        </div>
        <div class="badge-row">
          <span class="tag ${pricing.cls}">${pricing.text}</span>
          <span class="tag ${selected.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">
            ${selected.modality.isMultimodal ? 'Multimodal' : 'Especializado'}
          </span>
          ${selected.isReasoning ? '<span class="tag tag-reasoning">Razonamiento</span>' : ''}
          <span class="tag ${selected.status === 'Retirado' ? 'tag-status-retired' : 'tag-open'}">${selected.status}</span>
        </div>
      </div>

      <!-- Breve historia destacada -->
      <div class="story-callout">
        <strong>Breve historia — Qué ocurrió con ${selected.name} (${era ? era.shortLabel : ''})</strong>
        <p>${selected.inDevelopmentSummary} ${selected.capabilitySummary}</p>
        <p style="margin-top:6px;color:var(--color-muted-text)"><strong>Situación actual (Dic 2026):</strong> ${selected.whatItDoesNow || selected.contemporaries}</p>
      </div>

      <!-- Modalidad + Descarga en PC / Compresión -->
      <div class="explorer-info-grid" style="margin-top:12px">
        <div class="explorer-info-box">
          <strong>Modalidad y Capacidades Soportadas</strong>
          <div style="font-weight:700;margin-bottom:6px">${selected.modality.label}</div>
          <div class="badge-row" style="margin-bottom:8px">
            ${selected.modality.supports.map((s) => `<span class="mini-pill">${s}</span>`).join('')}
          </div>
          <div class="model-date-line">
            <span>⏱ Fase: ${selected.phaseDuration}</span>
            <span>📄 Contexto: ${selected.specs.context}</span>
            <span>⚠️ Alucinación: ${selected.hallucinationLevel}</span>
          </div>
        </div>

        <div class="explorer-info-box ${selected.pcDownload.available ? 'is-pc-open' : ''}">
          <strong>Descarga en PC, Pesos y Compresión (FP16 vs Q4)</strong>
          <div class="pc-spec-grid">
            <div><span class="table-sub">Parámetros:</span> <strong>${selected.pcDownload.params}</strong></div>
            <div><span class="table-sub">Sin comprimir (FP16):</span> <strong>${selected.pcDownload.fp16Size}</strong></div>
            <div><span class="table-sub">Comprimido (Q4/Q8):</span> <strong>${selected.pcDownload.compressedQ4Size}</strong></div>
            <div><span class="table-sub">Hardware / PC:</span> <strong>${selected.pcDownload.hardware}</strong></div>
          </div>
          <p style="margin-top:6px;font-size:12.5px;color:var(--color-muted-text)">${selected.pcDownload.compressionNote} <strong>Uso ideal:</strong> ${selected.pcDownload.bestFor}</p>
        </div>
      </div>

      <!-- Precios, Suscripciones y Enlaces donde correrlo -->
      ${(() => {
        const access = getModelAccessMeta(selected);
        return `
        <div class="explorer-info-box" style="margin-top:12px">
          <strong>Precios, Suscripciones y Dónde Correrlo</strong>
          <div class="pc-spec-grid" style="margin-bottom:8px">
            <div><span class="table-sub">Precio API / Peso:</span> <strong>${access.apiPrice}</strong></div>
            <div><span class="table-sub">Suscripción / Acceso:</span> <strong>${access.subscription}</strong></div>
          </div>
          ${
            access.links.length
              ? `<div class="badge-row">
                  ${access.links
                    .map(
                      (lk) =>
                        `<a class="ext-link-pill" href="${lk.url}" target="_blank" rel="noopener noreferrer">↗ ${lk.label}</a>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>`;
      })()}

      <!-- Métricas y usos reales -->
      <div class="explorer-info-grid" style="margin-top:12px">
        <div class="explorer-info-box">
          <strong>Índices comparativos (orientativos)</strong>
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

    <!-- Bloque Automático 1: Rivales que lo contrastaron en su época -->
    <section class="auto-section" aria-label="Rivales que contrastaron en su época">
      <div class="auto-section-head">
        <h2>1. Rivales que contrastaron a ${selected.name} en su época</h2>
        <span class="era-meta-mono">${era ? era.dateRange : selected.releaseDate} · ${eraRivals.length} modelos</span>
      </div>
      <div class="related-grid">
        ${eraRivals.map((m) => renderRelatedCard(m, selected, 'rival')).join('')}
      </div>
    </section>

    <!-- Bloque Automático 2: Modelos actuales (Pago y Gratis/Abiertos) que ya lo superan o mantienen su calidad -->
    <section class="auto-section" aria-label="Modelos actuales que ya lo superan o mantienen su calidad">
      <div class="auto-section-head">
        <h2>2. Hoy (Dic 2026): Modelos que ya lo superan o mantienen su calidad</h2>
        <span class="era-meta-mono">De pago, generalistas y gratis en PC · ${filteredModern.length} modelos</span>
      </div>
      <div class="filter-bar" style="margin-bottom:12px">
        <button class="chip-btn" type="button" data-modern-filter="all" aria-pressed="${modernFilter === 'all'}">Todos (${allModern.length})</button>
        <button class="chip-btn" type="button" data-modern-filter="paid" aria-pressed="${modernFilter === 'paid'}">De Pago / Cerrados</button>
        <button class="chip-btn" type="button" data-modern-filter="open" aria-pressed="${modernFilter === 'open'}">Gratis / Open Source (PC)</button>
      </div>
      <div class="related-grid">
        ${
          filteredModern.length > 0
            ? filteredModern.map((m) => renderRelatedCard(m, selected, 'modern')).join('')
            : '<div class="empty-state">No hay modelos en este filtro; pulsa "Todos" para ver la lista completa.</div>'
        }
      </div>
    </section>
  `;
}
