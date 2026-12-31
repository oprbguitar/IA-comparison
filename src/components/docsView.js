import { BRAND_LOGOS, renderLogo } from '../data/logos.js';

export function renderDocsView() {
  const logoKeys = Object.keys(BRAND_LOGOS);

  return `
    <section class="page-hero">
      <h1>Documentación, Metodología y Ecosistema EOS</h1>
      <p>
        Transparencia de datos y arquitectura estructurada siguiendo el estándar <strong>EOS 4.5.0</strong> del repositorio <code>oprbguitar/dev-funcy-agents-03-10-26</code>.
      </p>
    </section>

    <section class="spotlight-grid">
      <article class="spotlight-card">
        <h3>Clasificación de Evidencia (EOS §6)</h3>
        <p class="model-summary" style="margin-bottom:10px">
          Para evitar afirmar métricas ficticias, esta web distingue explícitamente dos tipos de datos:
        </p>
        <ul style="margin:0;padding-left:18px;font-size:13.5px;display:grid;gap:6px">
          <li><strong>Hechos observados (Dic 2026):</strong> fechas de lanzamiento (ej. OpenAI o3 el 16 Abr 2025, retiro en ChatGPT 26 Ago 2026 y API 11 Dic 2026; Claude Opus 5.6 el 21 Dic 2026; Gemini Helium el 18 Dic 2026; Mistral 5 el 17 Dic 2026; Qwen4-35B-A3B el 4 Dic 2026), licencias y precios públicos de referencia.</li>
          <li><strong>Índices comparativos editoriales (0–100):</strong> estimaciones normalizadas para visualizar de forma rápida la evolución relativa en lógica, control de alucinaciones, código full-stack y análisis científico entre generaciones.</li>
        </ul>
      </article>

      <article class="spotlight-card">
        <h3>Mapa Global en Hugging Face (Dic 2026)</h3>
        <p class="model-summary" style="margin-bottom:10px">
          El ecosistema open-weight ha cambiado el equilibrio geopolítico de la IA local y empresarial:
        </p>
        <div class="table-wrap">
          <table class="data-table responsive-table">
            <thead>
              <tr>
                <th>Región</th>
                <th>Descargas HF 2026</th>
                <th>Referentes principales</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Región"><strong>China</strong></td>
                <td data-label="Descargas HF 2026"><span class="era-meta-mono">1.15B</span></td>
                <td data-label="Referentes principales">Qwen 4 (69% fine-tunes), DeepSeek V4, GLM-5.4, Kimi K3.1</td>
              </tr>
              <tr>
                <td data-label="Región"><strong>EE.UU.</strong></td>
                <td data-label="Descargas HF 2026"><span class="era-meta-mono">723M</span></td>
                <td data-label="Referentes principales">Llama 4, Gemma 4, Phi</td>
              </tr>
              <tr>
                <td data-label="Región"><strong>Europa</strong></td>
                <td data-label="Descargas HF 2026"><span class="era-meta-mono">163M</span></td>
                <td data-label="Referentes principales">Mistral Large 4, Mistral 5 Nano/Flash, Voxtral 3</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </section>

    <section class="era-summary-card">
      <div class="era-summary-top">
        <h2>Galería de Laboratorios y Logos Incluidos</h2>
        <span class="era-meta-mono">${logoKeys.length} ecosistemas</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-top:12px">
        ${logoKeys
          .map(
            (key) => `
          <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;background:var(--color-surface-alt)">
            ${renderLogo(key, 32)}
            <span style="font-size:13px;font-weight:700">${BRAND_LOGOS[key].name}</span>
          </div>`
          )
          .join('')}
      </div>
    </section>
  `;
}
