# IA Comparison Atlas (2022–2026)

![Estado](https://img.shields.io/badge/Estado-Verificado_Desktop_%26_M%C3%B3vil-0d6e5c?style=for-the-badge)
![Estándar](https://img.shields.io/badge/Arquitectura-EOS_4.5.0-1d4ed8?style=for-the-badge)
![Stack](https://img.shields.io/badge/Stack-HTML5_%C2%B7_CSS_Modular_%C2%B7_ES6-c2590a?style=for-the-badge)
![Temas](https://img.shields.io/badge/Temas-4_(Claro_%7C_Oscuro_%7C_WCAG_AAA)-334155?style=for-the-badge)

> **Entorno web interactivo y responsive (adaptado a escritorio, tablet y celular)** que recorre la evolución completa de los modelos de inteligencia artificial desde 2022 hasta diciembre de 2026: **todos los hitos de OpenAI**, **todos los hitos de Claude / Opus**, **Google Gemini**, el ascenso **open-weight chino** y la **IA soberana europea**.
>
> 🌐 **Ver web publicada en vivo:** [https://oprbguitar.github.io/IA-comparison/](https://oprbguitar.github.io/IA-comparison/)

---

## Evolución Visual de Capacidades (2023 – Dic 2026)

![Evolución Comparativa de Capacidades de IA 2023-2026](docs/assets/evolution-chart.svg)

### El gran giro: De predicción rápida al razonamiento y al open-source local

```mermaid
flowchart LR
    F1["Fase 1 (2022–2024)<br/>Despertar Generativo<br/>GPT-4 · Claude 2 · Gemini 1.0"] --> F2["Fase 2 (2024)<br/>Multimodal & Contexto<br/>Claude 3.5 · GPT-4o · Llama 3.1"]
    F2 --> F3["Fase 3 (2024–2025)<br/>Revolución Razonamiento<br/>o1 · DeepSeek-R1 · OpenAI o3"]
    F3 --> F4["Fase 4 (2025–2026)<br/>Agentes y Convergencia<br/>GPT-5 / 5.6 · DeepSeek V4 · Llama 4"]
    F4 --> F5["Fase 5 (Dic 2026)<br/>Frontera Actual & Local<br/>GPT-6.3 Astra · Opus 5.6 · Gemini 4 · Qwen 4"]
```

---

## Distribución Open-Weight en Hugging Face (Dic 2026)

![Descargas Open-Weight en Hugging Face 2026](docs/assets/hf-2026-distribution.svg)

---

## Estudio Rápido: OpenAI o3 — Antes (2025) vs Ahora (Dic 2026)

| Modelo | Fecha de lanzamiento | Origen y Licencia | Lógica (est.) | Anti-Alucinación (est.) | Código Full-Stack (est.) | Contexto / Costo |
|---|---|---|---:|---:|---:|---|
| **OpenAI o3** *(Referencia)* | 16 Abr 2025 *(Retirado Dic 2026)* | EE.UU. · Propietario | 89 | 73 | 86 | 200K · $10/$40 inicial |
| **DeepSeek-R1** *(Rival 2025)* | 20 Ene 2025 | China · Open Weight (MIT) | 84 | 72 | 80 | 128K · $0.55/$2.19 |
| **Gemini 2.5 Pro** *(Rival 2025)* | 25 Mar 2025 | EE.UU. · Propietario | 87 | 80 | 86 | 1M · $1.25/$10 |
| **Qwen 4 Max / 35B-A3B** *(Hoy)* | Nov–Dic 2026 | China · Open Weight (HF) | 93 | 88 | 93 | 256K–1M · Local ~20 GB VRAM |
| **DeepSeek V4.1 Flash** *(Hoy)* | Nov–Dic 2026 | China · Open Weight / API | 94 | 87 | 93 | 1M · $0.08/$0.33 |
| **Mistral Large 4 / 5** *(Hoy)* | Oct–Dic 2026 | Europa · Open Weight | 90 | 88 | 90 | 256K · $0.70/$2.10 · Local |
| **GPT-6.3 Astra** *(Frontera)* | Dic 2026 | EE.UU. · Propietario | 98 | 93 | 97 | 1M+ · Flagship |
| **Claude Opus 5.6** *(Frontera)* | 21 Dic 2026 | EE.UU. · Propietario | 97 | 95 | 98 | 1M · $4/$20 |
| **Gemini 4 Carbon** *(Frontera)* | Nov–Dic 2026 | EE.UU. · Propietario | 97 | 93 | 96 | 2M+ · Ultra |

> **Nota metodológica (EOS §6):** Las fechas de lanzamiento, retiros, licencias y precios corresponden a hechos públicos observados hasta diciembre de 2026. Los índices 0–100 son estimaciones editoriales comparativas para visualizar el salto entre generaciones.

---

## Módulos Interactivos de la Web

| Vista | Qué permite hacer |
|---|---|
| **Línea de Tiempo** | Filtrar 22 modelos por fase (2022–2026), región (EE.UU., China, Europa), licencia (Open Source / HF), ejecución local y razonamiento, con fichas completas y logotipos SVG de cada laboratorio. |
| **Comparador VS** | Enfrentar cualquier par de modelos lado a lado con barras comparativas en 5 ejes (lógica, control de alucinaciones, código full-stack, ciencia/laboratorio y autonomía) + duelos rápidos precargados. |
| **Especial OpenAI o3** | Recorrer el ciclo de vida de o3 (lanzamiento Abr 2025 → retiro ChatGPT Ago 2026 → apagado API Dic 2026) y contrastarlo contra sus rivales de 2025 y contra el open-source local actual. |
| **Casos Reales** | Evaluar qué pueden construir realmente los modelos en: **Web Landing Full-Stack + BD en tiempo real**, **Diseño y alineación de BD**, **Papers científicos y datos de laboratorio** y **Análisis económico**. |
| **Documentación & EOS** | Transparencia de evidencia (EOS §6), estadísticas de Hugging Face 2026 y galería de ecosistemas. |

---

## Arquitectura Ordenada (Estándar EOS 4.5.0)

Basada en la metodología del repositorio [`oprbguitar/dev-funcy-agents-03-10-26`](https://github.com/oprbguitar/dev-funcy-agents-03-10-26):

```mermaid
flowchart TD
    HTML["index.html<br/>App Shell + Pre-paint Theme"] --> APP["src/app.js<br/>Router Declarativo · Estado · Guía"]
    HTML --> CSS["src/styles/<br/>tokens.css · shell.css · components.css"]
    APP --> VIEWS["src/components/<br/>timeline · comparator · o3 · scenarios · docs"]
    VIEWS --> DATA["src/data/<br/>eras.js · models.js · scenarios.js · logos.js"]
    DOCS["docs/<br/>brand/DESIGN-SYSTEM.md · ARCHITECTURE.md"] -.-> CSS
```

<details>
<summary><strong>Ver estructura completa de archivos</strong></summary>

```text
IA-comparison/
├── index.html                        # App Shell semántico + barra móvil + modales
├── docs/
│   ├── ARCHITECTURE.md               # Diseño de sistema y clasificación de evidencia EOS
│   ├── brand/DESIGN-SYSTEM.md        # Contrato de tokens semánticos y 4 temas WCAG
│   └── assets/
│       ├── evolution-chart.svg       # Gráfico de evolución 2023–2026
│       └── hf-2026-distribution.svg  # Gráfico de descargas Hugging Face 2026
└── src/
    ├── app.js                        # Controlador principal, navegación, búsqueda y temas
    ├── data/
    │   ├── logos.js                  # Logotipos vectoriales SVG (OpenAI, Claude, Gemini, DeepSeek, Qwen, Mistral...)
    │   ├── eras.js                   # 5 fases cronológicas (2022–2026)
    │   ├── models.js                 # Catálogo de 22 modelos con métricas y ejemplos reales
    │   └── scenarios.js              # Casos reales (Full-stack, BD, Ciencia/Lab, Economía)
    ├── components/
    │   ├── timelineView.js           # Explorador cronológico
    │   ├── comparatorView.js         # Arena VS interactiva
    │   ├── o3SpotlightView.js        # Estudio de caso OpenAI o3
    │   ├── scenariosView.js          # Laboratorio de casos reales
    │   └── docsView.js               # Metodología y galería de laboratorios
    └── styles/
        ├── tokens.css                # 4 temas (light, dark, contrast-light, contrast-dark)
        ├── shell.css                 # Cabecera, menú plegable, cajón y barra inferior móvil
        └── components.css            # Tarjetas, barras, tablas responsive y modales
```

</details>

---

## Cómo ejecutarlo localmente o publicarlo en GitHub Pages

```bash
git clone https://github.com/oprbguitar/IA-comparison.git
cd IA-comparison
python3 -m http.server 4173
```

Abre `http://localhost:4173` en tu navegador (escritorio o modo móvil).

> **Tip GitHub Pages:** Al ser una web estática sin paso de compilación, basta con activar **Settings → Pages → Deploy from branch (`main`, `/ (root)`)** en este repositorio para tenerla publicada gratis y accesible desde tu celular en `https://oprbguitar.github.io/IA-comparison/`.