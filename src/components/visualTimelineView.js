import { AI_MODELS } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

const SORT_DATES = {
  'gpt-3-5-turbo': '2022-11-30',
  'gpt-4-classic': '2023-03-14',
  'palm-2-bard': '2023-05-10',
  'claude-2': '2023-07-11',
  'mistral-7b-llama2': '2023-09-27',
  'gemini-1-0': '2023-12-06',
  'gemini-1-5-pro': '2024-02-15',
  'claude-3-opus': '2024-03-04',
  'gpt-4o': '2024-05-13',
  'claude-3-5-sonnet': '2024-06-20',
  'llama-3-1-405b': '2024-07-23',
  'openai-o1': '2024-09-12',
  'deepseek-r1': '2025-01-20',
  'claude-3-7-sonnet': '2025-02-24',
  'gemini-2-5-pro': '2025-03-25',
  'openai-o3': '2025-04-16',
  'llama-4': '2025-04-28',
  'claude-opus-4': '2025-05-22',
  'gpt-5-family': '2025-08-07',
  'claude-opus-4-5': '2025-11-24',
  'gemini-3-pro': '2025-11-28',
  'claude-opus-4-6': '2026-02-05',
  'gpt-5-4-thinking': '2026-03-05',
  'claude-opus-4-7': '2026-04-16',
  'deepseek-v4': '2026-04-24',
  'claude-opus-4-8': '2026-05-28',
  'claude-opus-5-0': '2026-07-15',
  'minimax-m2-7': '2026-08-15',
  'grok-4-7': '2026-09-21',
  'gemma-4-local': '2026-09-28',
  'mistral-large-4-v5': '2026-10-06',
  'gemini-4-carbon': '2026-11-10',
  'qwen-4-ecosystem': '2026-11-16',
  'glm-kimi-gemma-local': '2026-12-02',
  'gpt-6-3-astra': '2026-12-10',
  'claude-opus-5-6': '2026-12-21',
  'grok-5-beta': '2026-12-31',
  'openai-gpt-oss': '2025-08-05',
  'microsoft-phi-4': '2024-12-12',
  'ai2-olmo': '2025-06-15',
  'nvidia-nemotron': '2025-10-15',
  'qwen-3-coder': '2025-07-22'
};

const FAMILY_COLORS = {
  OpenAI: '#10a37f',
  Anthropic: '#d97757',
  Google: '#2563eb',
  DeepSeek: '#1d4ed8',
  Qwen: '#0f766e',
  'Open Source EE.UU.': '#15803d',
  'Mistral / Meta': '#ea580c',
  Meta: '#0284c7',
  xAI: '#64748b',
  'China Open': '#0ea5e9'
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'Todos los modelos' },
  { id: 'Anthropic', label: 'Anthropic / Claude' },
  { id: 'OpenAI', label: 'OpenAI' },
  { id: 'Google', label: 'Google / Gemini' },
  { id: 'open', label: 'Open Source / PC' }
];

export function getSortedTimelineModels(filter = 'all') {
  return [...AI_MODELS]
    .filter((m) => {
      if (filter === 'open') return m.pcDownload.available;
      if (filter !== 'all') return m.family === filter;
      return true;
    })
    .sort((a, b) => (SORT_DATES[a.id] || '2026-01-01').localeCompare(SORT_DATES[b.id] || '2026-01-01'));
}

function modelOverallScore(m) {
  return Math.round(
    (m.metrics.logicReasoning + m.metrics.codingFullstack + m.metrics.hallucinationControl + m.metrics.scientificAnalysis) / 4
  );
}

function dateToX(dateStr) {
  const start = new Date('2022-10-01').getTime();
  const end = new Date('2027-01-15').getTime();
  const t = new Date(dateStr || '2026-01-01').getTime();
  const pct = Math.max(0, Math.min(1, (t - start) / (end - start)));
  return Math.round(52 + pct * 776);
}

function scoreToY(score) {
  const clamped = Math.max(30, Math.min(100, score));
  const pct = (clamped - 30) / 70;
  return Math.round(230 - pct * 190);
}

export function renderVisualTimelineView(state) {
  const filter = state.visualTimelineFilter || 'all';
  const models = getSortedTimelineModels(filter);
  const stepIndex = Math.min(
    Math.max(0, typeof state.visualTimelineStep === 'number' ? state.visualTimelineStep : models.length - 1),
    Math.max(0, models.length - 1)
  );
  const isPlaying = Boolean(state.visualTimelinePlaying);
  const visibleModels = models.slice(0, stepIndex + 1);
  const activeModel = visibleModels[visibleModels.length - 1] || models[0];

  const points = visibleModels.map((m) => ({
    m,
    x: dateToX(SORT_DATES[m.id]),
    y: scoreToY(modelOverallScore(m)),
    color: FAMILY_COLORS[m.family] || '#0d6e5c',
    score: modelOverallScore(m)
  }));

  const pathD =
    points.length > 1
      ? points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
      : '';

  const yearTicks = ['2023', '2024', '2025', '2026'].map((yr) => ({
    yr,
    x: dateToX(`${yr}-01-01`)
  }));

  return `
    <section class="page-hero">
      <h1>Línea de Tiempo Gráfica Animada (2022–2026)</h1>
      <p>
        Observa cómo evolucionaron los modelos paso a paso. Pulsa <strong>Reproducir</strong> para animar el avance histórico o haz clic en cualquier punto del gráfico o tarjeta para ver su detalle e ir directo a su análisis de rivales.
      </p>
    </section>

    <!-- Controles de Reproducción y Filtro -->
    <div class="vtimeline-controls">
      <div class="vtimeline-play-group">
        <button class="btn-primary btn-xs" type="button" data-vt-action="toggle-play">
          ${isPlaying ? '⏸ Pausar evolución' : '▶ Reproducir evolución'}
        </button>
        <button class="btn-secondary btn-xs" type="button" data-vt-action="restart">
          ↺ Reiniciar (2022)
        </button>
        <button class="btn-secondary btn-xs" type="button" data-vt-action="show-all">
          Ver todo (2026)
        </button>
      </div>

      <div class="vtimeline-scrubber">
        <label class="table-sub" for="vt-range">
          Hito <strong>${stepIndex + 1}</strong> de <strong>${models.length}</strong> · ${activeModel ? activeModel.releaseDate.split('(')[0].trim() : ''}
        </label>
        <input
          id="vt-range"
          type="range"
          min="0"
          max="${Math.max(0, models.length - 1)}"
          value="${stepIndex}"
          aria-label="Avanzar en la línea de tiempo"
        />
      </div>
    </div>

    <div class="era-tabs" role="tablist" aria-label="Filtrar línea de tiempo gráfica">
      ${FILTER_OPTIONS.map(
        (opt) => `
        <button class="era-tab" type="button" data-vt-filter="${opt.id}" aria-pressed="${filter === opt.id}">
          ${opt.label}
        </button>`
      ).join('')}
    </div>

    <!-- Gráfico SVG Interactivo -->
    <section class="vtimeline-chart-card" aria-label="Gráfico interactivo de evolución de modelos">
      <div class="vtimeline-legend">
        <span><i style="background:#10a37f"></i> OpenAI</span>
        <span><i style="background:#d97757"></i> Anthropic / Claude</span>
        <span><i style="background:#2563eb"></i> Google / Gemini</span>
        <span><i style="background:#0f766e"></i> China Open (Qwen/DeepSeek)</span>
        <span><i style="background:#ea580c"></i> Europa (Mistral)</span>
      </div>

      <div class="vtimeline-svg-wrap">
        <svg viewBox="0 0 860 265" class="vtimeline-svg" role="img" aria-label="Curva de evolución de modelos de IA 2022 a 2026">
          <!-- Rejilla horizontal -->
          <g stroke="var(--color-border)" stroke-dasharray="4 4" stroke-width="1">
            <line x1="50" y1="40" x2="835" y2="40"/>
            <line x1="50" y1="103" x2="835" y2="103"/>
            <line x1="50" y1="166" x2="835" y2="166"/>
            <line x1="50" y1="230" x2="835" y2="230"/>
          </g>

          <!-- Etiquetas eje Y -->
          <g fill="var(--color-muted-text)" font-family="var(--font-mono)" font-size="11" text-anchor="end">
            <text x="42" y="44">100</text>
            <text x="42" y="107">77</text>
            <text x="42" y="170">53</text>
            <text x="42" y="234">30</text>
          </g>

          <!-- Marcas de años eje X -->
          ${yearTicks
            .map(
              (t) => `
            <line x1="${t.x}" y1="30" x2="${t.x}" y2="235" stroke="var(--color-border)" stroke-width="1"/>
            <text x="${t.x}" y="254" fill="var(--color-muted-text)" font-family="var(--font-mono)" font-size="11.5" font-weight="700" text-anchor="middle">${t.yr}</text>`
            )
            .join('')}

          <!-- Curva evolutiva animada -->
          ${pathD ? `<path d="${pathD}" fill="none" stroke="var(--color-primary)" stroke-width="2.5" stroke-opacity="0.55" class="vtimeline-path"/>` : ''}

          <!-- Nodos interactivos por modelo -->
          ${points
            .map((p, idx) => {
              const isCurrent = idx === points.length - 1;
              return `
                <g class="vt-node ${isCurrent ? 'is-active' : ''}" data-vt-select-idx="${idx}" style="cursor:pointer">
                  ${isCurrent ? `<circle cx="${p.x}" cy="${p.y}" r="13" fill="${p.color}" fill-opacity="0.22" class="vt-pulse"/>` : ''}
                  <circle cx="${p.x}" cy="${p.y}" r="${isCurrent ? 7 : 5.5}" fill="${p.color}" stroke="var(--color-surface)" stroke-width="2">
                    <title>${p.m.name} (${p.m.releaseDate}) · Índice ${p.score}</title>
                  </circle>
                </g>`;
            })
            .join('')}
        </svg>
      </div>

      ${
        activeModel
          ? `
        <div class="vtimeline-spotlight animate-reveal">
          <div class="model-card-header">
            ${renderLogo(activeModel.logoKey, 42)}
            <div class="model-card-title">
              <div class="era-meta-mono">${activeModel.releaseDate} · Índice global ${modelOverallScore(activeModel)}/100</div>
              <h3>${activeModel.name}</h3>
              <p class="model-summary" style="margin-top:4px">${activeModel.inDevelopmentSummary}</p>
            </div>
          </div>
          <div class="vtimeline-spotlight-actions">
            <button class="btn-secondary btn-xs" type="button" data-open-model="${activeModel.id}">Ver detalle</button>
            <button class="btn-primary btn-xs" type="button" data-select-explorer="${activeModel.id}">Ir a comparación de rivales →</button>
          </div>
        </div>`
          : ''
      }
    </section>

    <!-- Espina Cronológica Gráfica Interactiva -->
    <section class="vtimeline-spine" aria-label="Hitos cronológicos paso a paso">
      ${[...visibleModels]
        .reverse()
        .map(
          (m, revIdx) => `
        <article class="vtimeline-item animate-reveal ${revIdx === 0 ? 'is-latest' : ''}">
          <div class="vtimeline-dot" style="background:${FAMILY_COLORS[m.family] || 'var(--color-primary)'}"></div>
          <div class="vtimeline-card">
            <div class="vtimeline-card-top">
              <span class="era-meta-mono">${m.releaseDate}</span>
              <span class="tag ${m.pcDownload.available ? 'tag-open' : 'tag-prop'}">${m.pcDownload.available ? 'Open / PC' : 'De Pago'}</span>
            </div>
            <div class="model-card-header" style="margin:8px 0">
              ${renderLogo(m.logoKey, 32)}
              <div class="model-card-title">
                <h4>${m.name}</h4>
                <div class="model-provider-line">${m.provider} · ${m.modality.isMultimodal ? 'Multimodal' : 'Especializado'}</div>
              </div>
            </div>
            <p class="model-summary" style="font-size:13px">${m.inDevelopmentSummary}</p>
            <div class="vtimeline-card-actions">
              <button class="btn-secondary btn-xs" type="button" data-open-model="${m.id}">Ver detalle</button>
              <button class="btn-primary btn-xs" type="button" data-select-explorer="${m.id}">Comparar rivales →</button>
            </div>
          </div>
        </article>`
        )
        .join('')}
    </section>
  `;
}
