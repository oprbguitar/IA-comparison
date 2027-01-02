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
| **Explorar Modelo (Selector Plegable)** | Selector encapsulado en **carpetas plegables por empresa** que se cierra automáticamente al elegir un modelo (incluye **Claude 4.5, 4.6 hito, 4.7, 4.8, 5.0 y 5.6**, **GPT-3.5 → o3 → GPT-5.4 → Astra 6.3**, **PaLM 2 → Gemini 4**, **DeepSeek**, **Qwen**, **Mistral**, **MiniMax**). Muestra su **breve historia**, si es **multimodal**, **pesos descargables en PC (FP16 vs Q4)**, **rivales de su época con fecha** y **modelos actuales (de pago y gratis/open-source)** que ya lo superan o mantienen su calidad. |
| **Línea Gráfica Animada** | Gráfico SVG interactivo de la evolución 2022–2026 con botón **▶ Reproducir evolución**, deslizador paso a paso, nodos clicables y espina cronológica animada para abrir el detalle o saltar directo a sus rivales. |
| **Por Habilidad** | Filtra automáticamente los mejores modelos por **Habilidad Analítica**, **Programación Full-Stack/BD**, **Multimodal (Visión/Audio/Video/3D)**, **Ciencia/Lab/Economía**, **Descargables en PC** y **Agentes**, con filtros rápidos de PC local y multimodalidad. |
| **Cuadros por Familia** | Matriz cronológica **OpenAI vs Claude/Opus vs Gemini vs Open Source** por época y linajes completos (`GPT-3.5 → Astra 6.3`, `Claude 2 → 4.5/4.6/4.7/4.8 → Opus 5.6`, `PaLM 2 → Gemini 4`). En celular se adapta a tarjetas sin scroll incómodo. |
| **Catálogo, Casos Reales y EOS** | Búsqueda global, filtros por región/licencia, casos prácticos Full-Stack/Ciencia/Economía y documentación EOS 4.5.0. |

### Referencia Rápida: Modelos Open-Weight Descargables en PC (EE.UU., China y Europa)

| Modelo Open Source / Open Weight | Origen y Licencia | Parámetros | FP16 (Sin comprimir) | Comprimido (Q4 / MXFP4) | Dónde Correrlo Local |
|---|---|---|---:|---:|---|
| **Gemma 4 (4B / 12B / 27B)** | EE.UU. (Google) | 4B – 27B | 8 – 54 GB | **2.8 – 17 GB** | [Hugging Face](https://huggingface.co/google) · [Ollama](https://ollama.com/library/gemma3) |
| **Microsoft Phi-4 (14B)** | EE.UU. (MIT) | 14B | ~28 GB | **~8.5 GB** | [Hugging Face](https://huggingface.co/microsoft/phi-4) · [Ollama](https://ollama.com/library/phi4) |
| **AI2 OLMo 2 / 3** | EE.UU. (100% Apache 2.0) | 7B / 13B / 32B | 14 – 64 GB | **4.5 – 19 GB** | [Hugging Face](https://huggingface.co/allenai) · [Ollama](https://ollama.com/library/olmo2) |
| **OpenAI gpt-oss-20b / 120b** | EE.UU. (Apache 2.0) | 21B (3.6B act.) / 117B | 42 – 234 GB | **13 GB / 65 GB MXFP4** | [Hugging Face](https://huggingface.co/openai/gpt-oss-120b) · [Ollama](https://ollama.com/library/gpt-oss) |
| **NVIDIA Nemotron (Nano/Super)** | EE.UU. (Open Weight) | 9B / 49B / 253B | 18 – 506 GB | **5.5 – 29 GB** | [Hugging Face](https://huggingface.co/nvidia) · [Ollama](https://ollama.com/library/nemotron) |
| **Mistral 5 Nano / Flash & Large 4** | Europa (Francia) | Compactos / Large | 16 – 240+ GB | **6 – 18 GB (M5)** | [Hugging Face](https://huggingface.co/mistralai) · [Ollama](https://ollama.com/library/mistral-small) |
| **Qwen3-Coder-30B-A3B** | China (Apache 2.0) | 30B (3B activos) | ~60 GB | **~18 GB** | [Hugging Face](https://huggingface.co/Qwen) · [Ollama](https://ollama.com/library/qwen3) |
| **Qwen4-35B-A3B (MoE)** | China (HF #1) | 35B (3B activos) | ~70 GB | **~20–22 GB** | [Hugging Face](https://huggingface.co/Qwen) · [LM Studio](https://lmstudio.ai/) |
| **DeepSeek-R1 Destilados / V4.1** | China (MIT / Open) | 14B–32B / 284B MoE | 28 – 568 GB | **9 – 20 GB / ~160 GB** | [Hugging Face](https://huggingface.co/deepseek-ai) · [Ollama](https://ollama.com/library/deepseek-r1) |
| **Meta Llama 4 Scout (MoE)** | EE.UU. (Llama 4) | 109B (17B activos) | ~218 GB | **~62 GB** | [Hugging Face](https://huggingface.co/meta-llama) · [Ollama](https://ollama.com/library/llama4) |

### Suscripciones (Ene 2027) y Herramientas para Correr Local

- **ChatGPT (OpenAI):** Gratis · Plus `$20/mes` · Pro `$200/mes` (*GPT-6.3 Astra, GPT-5.4*)
- **Claude (Anthropic):** Gratis · Pro `$20/mes` (`$200/año`) · Max `$100–$200/mes` (*Opus 5.6, Sonnet 5.6, 4.6–4.8*)
- **Gemini (Google):** Gratis · AI Plus `$4.99/mes` · AI Pro `$19.99/mes` · AI Ultra `$99.99–$199.99/mes` (*Helium, Neon, Carbon*)
- **Grok (xAI / SpaceXSI):** X Subscription `$8–$30/mes` · Ultra `$200/mes` (*Grok 4.7 general; **Grok 5 Beta** lanzado el 31 Dic 2026 por solicitud / próximamente en Ultra*)
- **Correr modelos locales gratis ($0/mes):** [Ollama](https://ollama.com/library) · [LM Studio](https://lmstudio.ai/) · [Hugging Face Hub](https://huggingface.co/models) · [llama.cpp](https://github.com/ggml-org/llama.cpp) · [vLLM](https://docs.vllm.ai/)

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