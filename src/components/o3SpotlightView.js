import { AI_MODELS } from '../data/models.js';
import { renderLogo } from '../data/logos.js';

export function renderO3SpotlightView() {
  const o3 = AI_MODELS.find((m) => m.id === 'openai-o3');
  const rivals2025 = ['deepseek-r1', 'gemini-2-5-pro', 'openai-o1'].map((id) => AI_MODELS.find((m) => m.id === id)).filter(Boolean);
  const open2026 = ['qwen-4-ecosystem', 'deepseek-v4', 'mistral-large-4-v5', 'glm-kimi-gemma-local']
    .map((id) => AI_MODELS.find((m) => m.id === id))
    .filter(Boolean);

  return `
    <section class="page-hero">
      <h1>Estudio de Caso: OpenAI o3 — Antes (2025) vs Ahora (Dic 2026)</h1>
      <p>
        OpenAI o3 marcó el punto de quiebre del razonamiento agéntico en abril de 2025. Aquí ves su ciclo completo de vida, contra quién compitió cuando salió y cómo lo superan hoy los modelos open-source locales en Hugging Face.
      </p>
    </section>

    <div class="o3-timeline-strip" aria-label="Línea de vida de OpenAI o3">
      <div class="o3-milestone">
        <strong>16 Abr 2025 · Lanzamiento</strong>
        Sale OpenAI o3 con pensamiento agéntico (búsqueda, Python y zoom visual dentro de su cadena de pensamiento).
      </div>
      <div class="o3-milestone">
        <strong>Ago 2025 · Convergencia</strong>
        Llega GPT-5 fusionando chat + razonamiento; o3 empieza a ceder protagonismo como modelo separado.
      </div>
      <div class="o3-milestone">
        <strong>26 Ago 2026 · Retiro ChatGPT</strong>
        OpenAI retira o3 de ChatGPT tras ~16 meses de fase activa, migrando usuarios a la línea GPT-5.6 / 6.x.
      </div>
      <div class="o3-milestone">
        <strong>11 Dic 2026 · Apagado API</strong>
        Se apagan los snapshots API de o3 y GPT-5; hoy el sucesor insignia es GPT-6.3 Astra.
      </div>
    </div>

    <div class="scenario-layout" style="margin-bottom:20px">
      <article class="spotlight-card">
        <div class="model-card-header" style="margin-bottom:10px">
          ${renderLogo('openai', 42)}
          <div class="model-card-title">
            <h3>1. En su época (Abril 2025): ¿Contra quién competía o3?</h3>
            <div class="model-provider-line">Fase 3: Revolución del Razonamiento</div>
          </div>
        </div>
        <p class="model-summary" style="margin-bottom:12px">
          Cuando salió o3, lideró en razonamiento con herramientas (código + análisis visual), pero tenía dos debilidades notables: <strong>precio elevado ($10/$40 iniciales)</strong> y <strong>alucinaciones en afirmaciones factuales</strong> (al razonar demasiado, a veces defendía premisas falsas con seguridad).
        </p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Rival 2025</th>
                <th>Origen</th>
                <th>Lógica</th>
                <th>Anti-Alucinación</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:var(--color-primary-soft);font-weight:700">
                <td>OpenAI o3 (Referencia)</td>
                <td>EE.UU. · Propietario</td>
                <td>${o3.metrics.logicReasoning}</td>
                <td>${o3.metrics.hallucinationControl}</td>
                <td>—</td>
              </tr>
              ${rivals2025
                .map(
                  (r) => `
                <tr>
                  <td><strong>${r.name}</strong></td>
                  <td>${r.regionLabel}</td>
                  <td>${r.metrics.logicReasoning}</td>
                  <td>${r.metrics.hallucinationControl}</td>
                  <td><button class="btn-secondary" style="height:30px;padding:0 10px" type="button" data-duel-pair="openai-o3|${r.id}">VS o3</button></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </article>

      <article class="spotlight-card">
        <div class="model-card-header" style="margin-bottom:10px">
          ${renderLogo('huggingface', 42)}
          <div class="model-card-title">
            <h3>2. Hoy (Dic 2026): o3 vs Open Source y Locales</h3>
            <div class="model-provider-line">El salto de 18 meses en Hugging Face</div>
          </div>
        </div>
        <p class="model-summary" style="margin-bottom:12px">
          En diciembre de 2026, <strong>la potencia que antes exigía pagar API cerrada por o3 ya es superada por modelos open-weight</strong> chinos y europeos que corren en tu propia GPU o por centavos en API, con ventanas de hasta 1M tokens y menos alucinaciones.
        </p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Modelo Open 2026</th>
                <th>Región / Local</th>
                <th>Lógica</th>
                <th>Código</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              ${open2026
                .map(
                  (m) => `
                <tr>
                  <td><strong>${m.name}</strong></td>
                  <td>${m.regionLabel}</td>
                  <td>${m.metrics.logicReasoning} <small style="color:var(--color-success)">(${m.metrics.logicReasoning >= o3.metrics.logicReasoning ? '+' + (m.metrics.logicReasoning - o3.metrics.logicReasoning) : m.metrics.logicReasoning - o3.metrics.logicReasoning})</small></td>
                  <td>${m.metrics.codingFullstack}</td>
                  <td><button class="btn-primary" style="height:30px;padding:0 10px" type="button" data-duel-pair="openai-o3|${m.id}">VS o3</button></td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </article>
    </div>

    <section class="era-summary-card">
      <div class="era-summary-top">
        <h2>Conclusión práctica: ¿Qué usar hoy si amabas OpenAI o3?</h2>
        <span class="era-meta-mono">Guía rápida Dic 2026</span>
      </div>
      <div class="era-summary-grid">
        <div class="era-summary-box">
          <strong>Máxima frontera nube (EE.UU.)</strong>
          GPT-6.3 Astra, Claude Opus 5.6 o Gemini 4 Carbon superan ampliamente a o3 en razonamiento, código full-stack y control de alucinaciones.
        </div>
        <div class="era-summary-box">
          <strong>Máxima eficiencia / Open Weight (China)</strong>
          DeepSeek V4.1 Flash ($0.08/$0.33 por 1M, 1M contexto) y Qwen4-35B-A3B (solo 3B activos) igualan o superan a o3 por una mínima fracción del precio.
        </div>
        <div class="era-summary-box">
          <strong>Privacidad / Soberanía (Europa y Local)</strong>
          Mistral Large 4 / Mistral 5 Flash y Gemma 4 permiten ejecutar flujos de razonamiento y documentos sensibles on-premise sin depender de APIs externas.
        </div>
      </div>
    </section>
  `;
}
