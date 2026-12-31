import { AI_MODELS, SKILL_CATEGORIES } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

function getSkillScore(m, skillId) {
  switch (skillId) {
    case 'analytic':
      return Math.round((m.metrics.logicReasoning + m.metrics.hallucinationControl) / 2);
    case 'coding':
      return m.metrics.codingFullstack;
    case 'science':
      return m.metrics.scientificAnalysis;
    case 'agents':
      return m.metrics.agenticAutonomy;
    case 'multimodal':
      return m.modality.isMultimodal ? Math.round((m.metrics.logicReasoning + m.metrics.scientificAnalysis) / 2) : 0;
    case 'local-pc':
      return m.pcDownload.available ? Math.round((m.metrics.logicReasoning + m.metrics.codingFullstack) / 2) : 0;
    default:
      return m.metrics.logicReasoning;
  }
}

export function renderSkillsView(state) {
  const activeSkillId = state.selectedSkill || 'analytic';
  const onlyPc = Boolean(state.skillOnlyPc);
  const onlyMultimodal = Boolean(state.skillOnlyMultimodal);

  const activeSkill = SKILL_CATEGORIES.find((s) => s.id === activeSkillId) || SKILL_CATEGORIES[0];

  const matchingModels = AI_MODELS.filter((m) => {
    if (activeSkillId === 'local-pc' && !m.pcDownload.available) return false;
    if (activeSkillId === 'multimodal' && !m.modality.isMultimodal) return false;
    if (activeSkillId !== 'local-pc' && activeSkillId !== 'multimodal' && !m.skills.includes(activeSkillId)) return false;
    if (onlyPc && !m.pcDownload.available) return false;
    if (onlyMultimodal && !m.modality.isMultimodal) return false;
    return true;
  }).sort((a, b) => getSkillScore(b, activeSkillId) - getSkillScore(a, activeSkillId));

  return `
    <section class="page-hero">
      <h1>Modelos por Tipo de Habilidad</h1>
      <p>
        Selecciona una habilidad concreta (analítica, programación, multimodal, ciencia/economía, descargable en PC o agentes) y observa automáticamente qué modelos destacan, si son multimodales y cuánto pesan si los descargas en tu PC.
      </p>
    </section>

    <div class="era-tabs" role="tablist" aria-label="Seleccionar tipo de habilidad">
      ${SKILL_CATEGORIES.map(
        (s) => `
        <button class="era-tab" type="button" data-skill-id="${s.id}" aria-pressed="${s.id === activeSkillId}">
          ${s.shortLabel}
        </button>`
      ).join('')}
    </div>

    <div class="filter-bar">
      <button class="chip-btn" type="button" data-skill-toggle="pc" aria-pressed="${onlyPc}">
        💻 Solo descargables en PC (Open Weight)
      </button>
      <button class="chip-btn" type="button" data-skill-toggle="multimodal" aria-pressed="${onlyMultimodal}">
        🎨 Solo Multimodales
      </button>
    </div>

    <section class="era-summary-card">
      <div class="era-summary-top">
        <h2>${activeSkill.label}</h2>
        <span class="era-meta-mono">${matchingModels.length} modelos ordenados por desempeño</span>
      </div>
      <p class="model-summary">${activeSkill.description}</p>
    </section>

    ${
      matchingModels.length > 0
        ? `
      <div class="table-wrap">
        <table class="data-table responsive-table">
          <thead>
            <tr>
              <th>Modelo y Empresa</th>
              <th>Tipo / Modalidad</th>
              <th>Descarga PC (Pesos y Compresión)</th>
              <th>Puntaje en Habilidad</th>
              <th>Para qué destaca</th>
              <th>Explorar</th>
            </tr>
          </thead>
          <tbody>
            ${matchingModels
              .map((m) => {
                const score = getSkillScore(m, activeSkillId);
                return `
              <tr>
                <td data-label="Modelo">
                  <div class="table-model-cell">
                    ${renderLogo(m.logoKey, 30)}
                    <div>
                      <strong>${m.name}</strong>
                      <div class="table-sub">${m.provider} · ${m.regionLabel} · ${m.releaseDate}</div>
                    </div>
                  </div>
                </td>
                <td data-label="Modalidad">
                  <span class="tag ${m.modality.isMultimodal ? 'tag-prop' : 'tag-region'}">
                    ${m.modality.isMultimodal ? 'Multimodal' : 'Especializado'}
                  </span>
                  <div class="table-sub">${m.modality.label}</div>
                </td>
                <td data-label="Descarga PC / Pesos">
                  ${
                    m.pcDownload.available
                      ? `<strong>${m.pcDownload.compressedQ4Size}</strong>
                         <div class="table-sub">FP16: ${m.pcDownload.fp16Size} · ${m.pcDownload.hardware}</div>`
                      : `<span class="tag tag-region">Solo Nube</span>
                         <div class="table-sub">${m.specs.costOrVram}</div>`
                  }
                </td>
                <td data-label="Puntaje">
                  <span class="era-meta-mono" style="font-size:14px">${score}/100</span>
                  <div class="table-sub">Aluc.: ${m.hallucinationLevel}</div>
                </td>
                <td data-label="Para qué destaca">
                  <span style="font-size:13px">${m.pcDownload.bestFor}</span>
                </td>
                <td data-label="Explorar">
                  <button class="btn-primary btn-xs" type="button" data-select-explorer="${m.id}">
                    Ver rivales →
                  </button>
                </td>
              </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    `
        : `<div class="empty-state">No hay modelos con esa combinación de filtros. Desactiva alguno de los chips arriba.</div>`
    }
  `;
}
