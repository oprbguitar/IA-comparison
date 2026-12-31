import { REAL_WORLD_SCENARIOS } from '../data/scenarios.js';
import { AI_MODELS } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

export function renderScenariosView(state) {
  const current = REAL_WORLD_SCENARIOS.find((s) => s.id === state.selectedScenario) || REAL_WORLD_SCENARIOS[0];

  return `
    <section class="page-hero">
      <h1>Casos Reales de Desarrollo y Análisis</h1>
      <p>
        Comprueba qué pueden construir realmente los modelos en programación profesional (frontend, backend, bases de datos en tiempo real, concurrencia) y en análisis de documentos científicos, económicos y de laboratorio.
      </p>
    </section>

    <div class="era-tabs" role="tablist" aria-label="Seleccionar caso de uso real">
      ${REAL_WORLD_SCENARIOS.map(
        (s) => `
        <button class="era-tab" type="button" data-scenario="${s.id}" aria-pressed="${s.id === current.id}">
          ${s.category}
        </button>`
      ).join('')}
    </div>

    <div class="scenario-layout">
      <section class="era-summary-card">
        <div class="era-summary-top">
          <h2>${current.title}</h2>
          <span class="era-meta-mono">${current.category}</span>
        </div>
        <p class="model-summary">${current.summary}</p>
        <div class="scenario-prompt-box">
          <strong>Ejemplo de reto real:</strong><br />
          “${current.promptExample}”
        </div>

        <h3 style="margin:14px 0 6px;font-size:14px">Cómo evolucionó la capacidad entre 2023 y Dic 2026</h3>
        <div class="evolution-steps">
          ${current.eraEvolution
            .map(
              (step) => `
            <article class="evolution-step">
              <div class="evolution-step-era">${step.era}</div>
              <div class="evolution-step-verdict">${step.verdict}</div>
              <p class="model-summary">${step.detail}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <section class="spotlight-grid" aria-label="Modelos recomendados para este escenario">
        ${current.topPicks
          .map((pick) => {
            const models = pick.modelIds.map((id) => AI_MODELS.find((m) => m.id === id)).filter(Boolean);
            return `
            <article class="spotlight-card">
              <h3>${pick.role}</h3>
              ${models
                .map(
                  (m) => `
                <div style="display:flex;align-items:flex-start;gap:10px;padding:10px 0;border-top:1px solid var(--color-border)">
                  ${renderLogo(m.logoKey, 34)}
                  <div style="flex:1;min-width:0">
                    <strong>${m.name}</strong>
                    <div class="model-provider-line">${m.provider} · ${m.regionLabel}</div>
                    <p class="model-summary" style="margin-top:4px;font-size:13px">
                      ${current.id === 'science-lab' || current.id === 'economic-analysis' ? m.realWorldCapabilities.scienceAndDocs : m.realWorldCapabilities.programming}
                    </p>
                    <button class="btn-secondary" style="margin-top:8px;height:32px;flex:0" type="button" data-open-model="${m.id}">Ver ficha</button>
                  </div>
                </div>`
                )
                .join('')}
            </article>`;
          })
          .join('')}
      </section>
    </div>
  `;
}
