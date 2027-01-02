import { AI_MODELS, SUBSCRIPTION_PLANS, LOCAL_RUNNERS, getModelAccessMeta } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

const FAMILY_TABS = [
  { id: 'matrix', label: 'Cuadro Maestro por Época' },
  { id: 'open-source', label: 'Open Source (EE.UU. · China · EU)' },
  { id: 'pricing-local', label: 'Precios, Suscripciones y Local' },
  { id: 'openai', label: 'Linaje OpenAI' },
  { id: 'claude', label: 'Linaje Claude / Opus' },
  { id: 'o3-ref', label: 'Referencia o3 vs 2026' }
];

const ERA_MATRIX_ROWS = [
  {
    era: 'Fase 1 · 2022–2024',
    subtitle: 'Despertar Generativo (~15 meses)',
    openai: { id: 'gpt-4-classic', note: 'GPT-3.5 (Nov 22) → GPT-4 (Mar 23). Rey inicial.' },
    claude: { id: 'claude-2', note: 'Claude 2 / 2.1 (Jul 23). 200K contexto, menos alucinación.' },
    gemini: { id: 'gemini-1-0', note: 'PaLM 2 → Gemini 1.0 (Dic 23). Multimodal nativo.' },
    open: { id: 'mistral-7b-llama2', note: 'Llama 2 / Mistral 7B (EU). China ~1 año atrás.' }
  },
  {
    era: 'Fase 2 · 2024',
    subtitle: 'Multimodal y Contexto (~6 meses)',
    openai: { id: 'gpt-4o', note: 'GPT-4o (May 24). Voz/visión rápida.' },
    claude: { id: 'claude-3-5-sonnet', note: 'Claude 3 Opus (Mar 24) → 3.5 Sonnet (Jun 24). Líder código.' },
    gemini: { id: 'gemini-1-5-pro', note: 'Gemini 1.5 Pro (Feb 24). Ventana de 2M tokens.' },
    open: { id: 'llama-3-1-405b', note: 'Llama 3.1 405B / Qwen 2 / Mistral Large 2.' }
  },
  {
    era: 'Fase 3 · 2024–2025',
    subtitle: 'Revolución del Razonamiento (~11 meses)',
    openai: { id: 'openai-o3', note: 'o1 (Sep 24) → OpenAI o3 (Abr 25). Referente razonamiento.' },
    claude: { id: 'claude-3-7-sonnet', note: 'Claude 3.7 Sonnet Thinking (Feb 25) + Claude Code.' },
    gemini: { id: 'gemini-2-5-pro', note: 'Gemini 2.5 Pro (Mar 25). Thinking + 1M contexto.' },
    open: { id: 'deepseek-r1', note: 'DeepSeek-R1 (Ene 25, China MIT). Shock global open-weight.' }
  },
  {
    era: 'Fase 4 · 2025–2026',
    subtitle: 'Agentes y Convergencia (~13 meses)',
    openai: { id: 'gpt-5-family', note: 'GPT-5 (Ago 25) → GPT-5.6 Sol/Terra (Jul 26). Retiro o3.' },
    claude: { id: 'claude-opus-5-0', note: 'Claude Opus 4 (May 25) → Opus 5.0 / 5.5 (2026).' },
    gemini: { id: 'gemini-3-pro', note: 'Gemini 3 / 3.1 Pro & 3.8 Flash (Nov 25 – Oct 26).' },
    open: { id: 'deepseek-v4', note: 'DeepSeek V4 (Abr 26) · Llama 4 · Qwen 3.5.' }
  },
  {
    era: 'Fase 5 · Dic 2026',
    subtitle: 'Frontera Actual y Local (En curso)',
    openai: { id: 'gpt-6-3-astra', note: 'GPT-6.3 Astra (Dic 26). Razonamiento y agentes flagship.' },
    claude: { id: 'claude-opus-5-6', note: 'Claude Opus 5.6 & Sonnet 5.6 (21 Dic 26). $4/$20.' },
    gemini: { id: 'gemini-4-carbon', note: 'Gemini 4 Carbon / Neon / Helium (Nov–Dic 26).' },
    open: { id: 'qwen-4-ecosystem', note: 'Qwen 4 (69% HF) · DeepSeek V4.1 · Mistral 5 (EU).' }
  }
];

function getModel(id) {
  return AI_MODELS.find((m) => m.id === id);
}

function renderMatrixCell(cell) {
  const m = getModel(cell.id);
  if (!m) return cell.note;
  return `
    <div class="matrix-cell-inner">
      <div class="matrix-cell-head">
        ${renderLogo(m.logoKey, 24)}
        <strong>${m.name}</strong>
      </div>
      <p class="matrix-cell-note">${cell.note}</p>
      <div class="matrix-cell-scores">
        <span class="mini-pill">Lógica ${m.metrics.logicReasoning}</span>
        <span class="mini-pill">Código ${m.metrics.codingFullstack}</span>
        <button class="link-btn" type="button" data-open-model="${m.id}">Ficha</button>
      </div>
    </div>
  `;
}

function renderLineageTable(models, compareTargetId, compareLabel) {
  return `
    <div class="table-wrap">
      <table class="data-table responsive-table">
        <thead>
          <tr>
            <th>Modelo</th>
            <th>Fecha / Fase</th>
            <th>Alucinación</th>
            <th>Lógica</th>
            <th>Código</th>
            <th>Ciencia/Lab</th>
            <th>Comparar</th>
          </tr>
        </thead>
        <tbody>
          ${models
            .map(
              (m) => `
            <tr>
              <td data-label="Modelo">
                <div class="table-model-cell">
                  ${renderLogo(m.logoKey, 28)}
                  <div>
                    <strong>${m.name}</strong>
                    <div class="table-sub">${m.specs.context} · ${m.status}</div>
                  </div>
                </div>
              </td>
              <td data-label="Fecha / Fase">
                <div><strong>${m.releaseDate}</strong></div>
                <div class="table-sub">${m.phaseDuration}</div>
              </td>
              <td data-label="Alucinación">
                <span class="tag ${m.metrics.hallucinationControl >= 85 ? 'tag-open' : m.metrics.hallucinationControl >= 70 ? 'tag-region' : 'tag-status-retired'}">
                  ${m.hallucinationLevel} (${m.metrics.hallucinationControl})
                </span>
              </td>
              <td data-label="Lógica"><span class="era-meta-mono">${m.metrics.logicReasoning}/100</span></td>
              <td data-label="Código"><span class="era-meta-mono">${m.metrics.codingFullstack}/100</span></td>
              <td data-label="Ciencia/Lab"><span class="era-meta-mono">${m.metrics.scientificAnalysis}/100</span></td>
              <td data-label="Comparar">
                <div class="table-actions-inline">
                  <button class="btn-secondary btn-xs" type="button" data-open-model="${m.id}">Ficha</button>
                  <button class="btn-primary btn-xs" type="button" data-duel-pair="${m.id}|${compareTargetId}">${compareLabel}</button>
                </div>
              </td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function renderO3SpotlightView(state = {}) {
  const activeTab = state.familyTab || 'matrix';

  const openaiLineage = [
    'gpt-3-5-turbo',
    'gpt-4-classic',
    'gpt-4o',
    'openai-o1',
    'openai-o3',
    'gpt-5-family',
    'gpt-5-4-thinking',
    'gpt-6-3-astra'
  ]
    .map(getModel)
    .filter(Boolean);

  const claudeLineage = [
    'claude-2',
    'claude-3-opus',
    'claude-3-5-sonnet',
    'claude-3-7-sonnet',
    'claude-opus-4',
    'claude-opus-4-5',
    'claude-opus-4-6',
    'claude-opus-4-7',
    'claude-opus-4-8',
    'claude-opus-5-0',
    'claude-opus-5-6'
  ]
    .map(getModel)
    .filter(Boolean);

  const o3 = getModel('openai-o3');
  const open2026 = ['qwen-4-ecosystem', 'deepseek-v4', 'mistral-large-4-v5', 'glm-kimi-gemma-local']
    .map(getModel)
    .filter(Boolean);

  let contentHtml = '';

  if (activeTab === 'matrix') {
    contentHtml = `
      <section class="spotlight-card">
        <div class="era-summary-top" style="margin-bottom:12px">
          <h2>Cuadro Comparativo Cronológico: OpenAI vs Claude/Opus vs Gemini vs Open Source</h2>
          <span class="era-meta-mono">2022 → Dic 2026</span>
        </div>
        <p class="model-summary" style="margin-bottom:14px">
          Cada fila muestra qué lanzaron al mismo tiempo OpenAI, Anthropic (Claude/Opus), Google (Gemini) y el bloque Open-Weight (China, Europa y EE.UU.). En celular cada época se agrupa como tarjeta comparativa sin scroll incómodo.
        </p>
        <div class="table-wrap">
          <table class="data-table responsive-table matrix-table">
            <thead>
              <tr>
                <th>Época / Duración</th>
                <th>OpenAI (GPT / o-series)</th>
                <th>Anthropic (Claude / Opus)</th>
                <th>Google (Gemini)</th>
                <th>Open Source / China / EU</th>
              </tr>
            </thead>
            <tbody>
              ${ERA_MATRIX_ROWS.map(
                (row) => `
                <tr>
                  <td data-label="Época">
                    <strong>${row.era}</strong>
                    <div class="table-sub">${row.subtitle}</div>
                  </td>
                  <td data-label="OpenAI">${renderMatrixCell(row.openai)}</td>
                  <td data-label="Claude / Opus">${renderMatrixCell(row.claude)}</td>
                  <td data-label="Gemini">${renderMatrixCell(row.gemini)}</td>
                  <td data-label="Open Source / China / EU">${renderMatrixCell(row.open)}</td>
                </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  } else if (activeTab === 'open-source') {
    const openModels = AI_MODELS.filter((m) => m.pcDownload.available).sort(
      (a, b) => b.metrics.logicReasoning - a.metrics.logicReasoning
    );
    contentHtml = `
      <section class="spotlight-card">
        <div class="era-summary-top" style="margin-bottom:10px">
          <h2>Cuadro Comparativo Open Source / Pesos Abiertos (EE.UU., China y Europa)</h2>
          <span class="era-meta-mono">${openModels.length} modelos descargables en PC</span>
        </div>
        <p class="model-summary" style="margin-bottom:14px">
          Todos estos modelos tienen pesos abiertos para correr gratis en tu PC o servidor (sin suscripción mensual), con enlaces directos a <strong>Hugging Face</strong>, <strong>Ollama</strong> y <strong>LM Studio</strong>.
        </p>
        <div class="table-wrap">
          <table class="data-table responsive-table">
            <thead>
              <tr>
                <th>Modelo Open Source</th>
                <th>Origen y Licencia</th>
                <th>Pesos PC (Q4 vs FP16)</th>
                <th>Lógica / Código</th>
                <th>Dónde Correrlo Local</th>
              </tr>
            </thead>
            <tbody>
              ${openModels
                .map((m) => {
                  const access = getModelAccessMeta(m);
                  return `
                <tr>
                  <td data-label="Modelo">
                    <div class="table-model-cell">
                      ${renderLogo(m.logoKey, 28)}
                      <div>
                        <strong>${m.name}</strong>
                        <div class="table-sub">${m.provider} · ${m.releaseDate}</div>
                      </div>
                    </div>
                  </td>
                  <td data-label="Origen y Licencia">
                    <strong>${m.regionLabel}</strong>
                    <div class="table-sub">${m.licenseLabel}</div>
                  </td>
                  <td data-label="Pesos PC (Q4 vs FP16)">
                    <strong>${m.pcDownload.compressedQ4Size}</strong>
                    <div class="table-sub">FP16: ${m.pcDownload.fp16Size}</div>
                  </td>
                  <td data-label="Lógica / Código">
                    <span class="era-meta-mono">Lóg ${m.metrics.logicReasoning} · Cód ${m.metrics.codingFullstack}</span>
                    <div class="table-sub">Aluc.: ${m.hallucinationLevel}</div>
                  </td>
                  <td data-label="Dónde Correrlo Local">
                    <div class="badge-row">
                      ${access.links
                        .map(
                          (lk) =>
                            `<a class="ext-link-pill" href="${lk.url}" target="_blank" rel="noopener noreferrer">↗ ${lk.label}</a>`
                        )
                        .join('')}
                      <button class="btn-secondary btn-xs" type="button" data-select-explorer="${m.id}">Explorar</button>
                    </div>
                  </td>
                </tr>`;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;
  } else if (activeTab === 'pricing-local') {
    contentHtml = `
      <div class="scenario-layout">
        <section class="spotlight-card">
          <div class="era-summary-top" style="margin-bottom:10px">
            <h2>Suscripciones Mensuales y Planes de IA (Ene 2027)</h2>
            <span class="era-meta-mono">De $0 (PC Local) a $200/mes</span>
          </div>
          <div class="table-wrap">
            <table class="data-table responsive-table">
              <thead>
                <tr>
                  <th>Proveedor</th>
                  <th>Suscripciones y Precios</th>
                  <th>Qué incluye (Ene 2027)</th>
                  <th>Enlace Oficial</th>
                </tr>
              </thead>
              <tbody>
                ${SUBSCRIPTION_PLANS.map(
                  (p) => `
                  <tr>
                    <td data-label="Proveedor">
                      <div class="table-model-cell">
                        ${renderLogo(p.logoKey, 28)}
                        <strong>${p.provider}</strong>
                      </div>
                    </td>
                    <td data-label="Precios"><span class="era-meta-mono">${p.tiers}</span></td>
                    <td data-label="Qué incluye">${p.includes}</td>
                    <td data-label="Enlace">
                      <a class="ext-link-pill" href="${p.url}" target="_blank" rel="noopener noreferrer">↗ Ver planes</a>
                    </td>
                  </tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="spotlight-card">
          <div class="era-summary-top" style="margin-bottom:10px">
            <h2>Dónde Descargar y Correr Modelos Locales en tu PC</h2>
            <span class="era-meta-mono">100% Gratis y Privado</span>
          </div>
          <div class="table-wrap">
            <table class="data-table responsive-table">
              <thead>
                <tr>
                  <th>Herramienta</th>
                  <th>Tipo</th>
                  <th>Plataformas</th>
                  <th>Para qué sirve</th>
                  <th>Enlace Directo</th>
                </tr>
              </thead>
              <tbody>
                ${LOCAL_RUNNERS.map(
                  (r) => `
                  <tr>
                    <td data-label="Herramienta"><strong>${r.name}</strong></td>
                    <td data-label="Tipo"><span class="tag tag-open">${r.type}</span></td>
                    <td data-label="Plataformas">${r.platforms}</td>
                    <td data-label="Para qué sirve">${r.description}</td>
                    <td data-label="Enlace">
                      <a class="ext-link-pill" href="${r.url}" target="_blank" rel="noopener noreferrer">↗ Abrir ${r.name}</a>
                    </td>
                  </tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  } else if (activeTab === 'openai') {
    contentHtml = `
      <section class="spotlight-card">
        <div class="model-card-header" style="margin-bottom:12px">
          ${renderLogo('openai', 40)}
          <div class="model-card-title">
            <h2>Todos los hitos de OpenAI en el tiempo (2022–2026)</h2>
            <div class="model-provider-line">De GPT-3.5 y GPT-4 al salto de razonamiento (o1, o3) hasta GPT-5.6 y GPT-6.3 Astra</div>
          </div>
        </div>
        ${renderLineageTable(openaiLineage, 'claude-opus-5-6', 'VS Opus 5.6')}
      </section>
    `;
  } else if (activeTab === 'claude') {
    contentHtml = `
      <section class="spotlight-card">
        <div class="model-card-header" style="margin-bottom:12px">
          ${renderLogo('anthropic', 40)}
          <div class="model-card-title">
            <h2>Todos los hitos de Claude / Opus en el tiempo (2023–2026)</h2>
            <div class="model-provider-line">De Claude 2 y Claude 3 Opus a 3.5/3.7 Sonnet, Opus 4 y el recién lanzado Claude Opus 5.6 (Dic 2026)</div>
          </div>
        </div>
        ${renderLineageTable(claudeLineage, 'gpt-6-3-astra', 'VS Astra 6.3')}
      </section>
    `;
  } else {
    contentHtml = `
      <div class="o3-timeline-strip" aria-label="Línea de vida de referencia OpenAI o3">
        <div class="o3-milestone">
          <strong>16 Abr 2025 · Lanzamiento</strong>
          OpenAI o3 estrena pensamiento agéntico con búsqueda, Python y zoom visual.
        </div>
        <div class="o3-milestone">
          <strong>Ago 2025 · Convergencia</strong>
          GPT-5 unifica chat y razonamiento; o3 comienza su transición.
        </div>
        <div class="o3-milestone">
          <strong>26 Ago 2026 · Retiro ChatGPT</strong>
          Retirado tras ~16 meses de fase activa hacia GPT-5.6 / 6.x.
        </div>
        <div class="o3-milestone">
          <strong>11 Dic 2026 · Apagado API</strong>
          Hoy modelos open-weight locales superan su puntaje a una fracción del costo.
        </div>
      </div>

      <section class="spotlight-card">
        <div class="model-card-header" style="margin-bottom:12px">
          ${renderLogo('huggingface', 40)}
          <div class="model-card-title">
            <h2>Referencia OpenAI o3 (Abr 2025) vs Modelos Open Source Actuales (Dic 2026)</h2>
            <div class="model-provider-line">Lo que antes exigía API cerrada ($10/$40) ahora corre en Hugging Face y hardware local</div>
          </div>
        </div>
        ${renderLineageTable([o3, ...open2026], 'openai-o3', 'VS o3')}
      </section>
    `;
  }

  return `
    <section class="page-hero">
      <h1>Cuadros Comparativos por Familias (2022–2026)</h1>
      <p>
        Compara generación por generación cómo nacieron y evolucionaron <strong>OpenAI</strong>, <strong>Claude / Opus</strong>, <strong>Gemini</strong> y los modelos <strong>Open Source / Chinos / Europeos</strong> en cada época — usando OpenAI o3 como referencia de transición hacia el razonamiento.
      </p>
    </section>

    <div class="era-tabs" role="tablist" aria-label="Seleccionar cuadro comparativo">
      ${FAMILY_TABS.map(
        (t) => `
        <button class="era-tab" type="button" data-family-tab="${t.id}" aria-pressed="${activeTab === t.id}">
          ${t.label}
        </button>`
      ).join('')}
    </div>

    ${contentHtml}
  `;
}
