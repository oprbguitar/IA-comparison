import { AI_MODELS } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

const PRESET_DUELS = [
  {
    label: 'Claude 3 Opus vs Opus 5.6',
    a: 'claude-3-opus',
    b: 'claude-opus-5-6'
  },
  {
    label: 'GPT-6.3 Astra vs Claude Opus 5.6',
    a: 'gpt-6-3-astra',
    b: 'claude-opus-5-6'
  },
  {
    label: 'o3 (2025) vs Qwen 4 Local (2026)',
    a: 'openai-o3',
    b: 'qwen-4-ecosystem'
  },
  {
    label: 'Gemini 4 Carbon vs DeepSeek V4.1',
    a: 'gemini-4-carbon',
    b: 'deepseek-v4'
  },
  {
    label: 'Mistral 4/5 (EU) vs Llama 4 (US)',
    a: 'mistral-large-4-v5',
    b: 'llama-4'
  }
];

const METRIC_LABELS = [
  { key: 'logicReasoning', label: 'Análisis lógico y razonamiento' },
  { key: 'hallucinationControl', label: 'Control de alucinaciones (mayor = mejor)' },
  { key: 'codingFullstack', label: 'Programación Full-Stack, BD y tiempo real' },
  { key: 'scientificAnalysis', label: 'Análisis científico, laboratorio y economía' },
  { key: 'agenticAutonomy', label: 'Autonomía agéntica y uso de herramientas' }
];

function averageScore(m) {
  const vals = Object.values(m.metrics);
  return Math.round(vals.reduce((s, v) => s + v, 0) / vals.length);
}

export function renderComparatorView(state) {
  const modelA = AI_MODELS.find((m) => m.id === state.compareA) || AI_MODELS.find((m) => m.id === 'openai-o3');
  const modelB = AI_MODELS.find((m) => m.id === state.compareB) || AI_MODELS.find((m) => m.id === 'qwen-4-ecosystem');

  const avgA = averageScore(modelA);
  const avgB = averageScore(modelB);

  const summaryDiff =
    avgA === avgB
      ? `Empate técnico en puntaje global (${avgA} vs ${avgB}): la decisión depende de privacidad/localidad, costo por token y ecosistema.`
      : avgA > avgB
        ? `<strong>${modelA.name}</strong> lidera el índice global (${avgA} vs ${avgB}, +${avgA - avgB} pts). Revisa abajo si ${modelB.name} compensa con ejecución local, licencia abierta o menor costo.`
        : `<strong>${modelB.name}</strong> lidera el índice global (${avgB} vs ${avgA}, +${avgB - avgA} pts). Un ejemplo claro de cómo la frontera y el open-source evolucionan rápidamente.`;

  const optionsHtml = (selectedId) =>
    AI_MODELS.map(
      (m) => `<option value="${m.id}" ${m.id === selectedId ? 'selected' : ''}>${m.name} (${m.releaseDate} · ${m.regionLabel})</option>`
    ).join('');

  return `
    <section class="page-hero">
      <h1>Comparador Interactivo VS (Antes vs Ahora)</h1>
      <p>
        Enfrenta cualquier par de modelos de distintas épocas, regiones o licencias. Compara OpenAI o3 contra sus rivales de 2025 o contra modelos open-source locales de fines de 2026.
      </p>
    </section>

    <div class="preset-duels" aria-label="Duelos recomendados">
      ${PRESET_DUELS.map(
        (d) => `
        <button class="chip-btn" type="button" data-preset-a="${d.a}" data-preset-b="${d.b}" aria-pressed="${modelA.id === d.a && modelB.id === d.b}">
          ⚡ ${d.label}
        </button>`
      ).join('')}
    </div>

    <section class="duel-selectors" aria-label="Selección de modelos a comparar">
      <div class="selector-field">
        <label for="select-model-a">Modelo A (Verde)</label>
        <select id="select-model-a">${optionsHtml(modelA.id)}</select>
      </div>
      <div class="vs-pill" aria-hidden="true">VS</div>
      <div class="selector-field">
        <label for="select-model-b">Modelo B (Ámbar)</label>
        <select id="select-model-b">${optionsHtml(modelB.id)}</select>
      </div>
    </section>

    <div class="winner-banner">${summaryDiff}</div>

    <section class="vs-comparison-bars" aria-label="Comparación de métricas">
      ${METRIC_LABELS.map(
        (item) => `
        <div class="vs-bar-item">
          <div class="vs-bar-header">
            <span>${item.label}</span>
            <span class="era-meta-mono">${modelA.name.split(' ')[0]}: ${modelA.metrics[item.key]} · ${modelB.name.split(' ')[0]}: ${modelB.metrics[item.key]}</span>
          </div>
          <div class="vs-dual-track">
            <div class="vs-bar-side side-a">
              <span class="vs-side-tag">A</span>
              <div class="metric-track"><div class="metric-fill" style="width:${modelA.metrics[item.key]}%"></div></div>
              <span class="metric-val">${modelA.metrics[item.key]}</span>
            </div>
            <div class="vs-bar-side side-b">
              <span class="vs-side-tag">B</span>
              <div class="metric-track"><div class="metric-fill" style="width:${modelB.metrics[item.key]}%"></div></div>
              <span class="metric-val">${modelB.metrics[item.key]}</span>
            </div>
          </div>
        </div>`
      ).join('')}
    </section>

    <section class="vs-grid" aria-label="Detalle comparativo lado a lado">
      ${[modelA, modelB]
        .map(
          (m, idx) => `
        <article class="vs-card">
          <div class="model-card-header" style="margin-bottom:12px">
            ${renderLogo(m.logoKey, 42)}
            <div class="model-card-title">
              <h3>${idx === 0 ? 'A · ' : 'B · '}${m.name}</h3>
              <div class="model-provider-line">${m.provider} · ${m.regionLabel} · ${m.releaseDate}</div>
            </div>
          </div>

          <div class="badge-row" style="margin-bottom:12px">
            <span class="tag ${m.licenseType === 'open-weight' ? 'tag-open' : 'tag-prop'}">${m.licenseLabel}</span>
            <span class="tag tag-region">Alucinación: ${m.hallucinationLevel}</span>
          </div>

          <div class="detail-section">
            <h4>Qué tenía en desarrollo / innovación</h4>
            <p class="model-summary">${m.inDevelopmentSummary}</p>
          </div>
          <div class="detail-section">
            <h4>Contra quién competía en su fase</h4>
            <p class="model-summary">${m.contemporaries}</p>
          </div>
          <div class="detail-section">
            <h4>Programación Full-Stack y Bases de Datos</h4>
            <p class="model-summary">${m.realWorldCapabilities.programming}</p>
          </div>
          <div class="detail-section">
            <h4>Análisis Científico, Económico y de Laboratorio</h4>
            <p class="model-summary">${m.realWorldCapabilities.scienceAndDocs}</p>
          </div>
          <div class="detail-section" style="margin-bottom:0">
            <h4>Especificaciones y ejecución</h4>
            <div class="model-date-line">
              <span>Contexto: ${m.specs.context}</span>
              <span>Costo/VRAM: ${m.specs.costOrVram}</span>
              <span>Local: ${m.localNote}</span>
            </div>
          </div>
        </article>`
        )
        .join('')}
    </section>
  `;
}
