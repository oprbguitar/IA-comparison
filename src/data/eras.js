/**
 * Las 5 grandes fases cronológicas de los modelos de frontera y open source (2022–2026).
 */

export const AI_ERAS = [
  {
    id: 'era-1',
    shortLabel: 'Fase 1 · 2022–2024',
    title: 'El Despertar Generativo',
    dateRange: 'Nov 2022 – Feb 2024',
    duration: '~15 meses',
    paradigm: 'Predicción rápida de texto (Sistema 1)',
    summary:
      'OpenAI abre la carrera masiva con ChatGPT (GPT-3.5) y consolida la ventaja con GPT-4. Anthropic lanza Claude 1/2 con contexto amplio y Google transiciona de PaLM 2/Bard hacia Gemini 1.0.',
    openSourceGap:
      'Brecha grande (~12–18 meses atrás): Meta Llama 2 y Mistral 7B (Europa) demuestran que los modelos locales son viables, mientras China (Qwen 1, ChatGLM) recién construía su base.',
    keyShift: 'De autocompletado experimental a asistentes conversacionales útiles en código y redacción.'
  },
  {
    id: 'era-2',
    shortLabel: 'Fase 2 · 2024',
    title: 'Multimodalidad y Contexto Largo',
    dateRange: 'Mar 2024 – Ago 2024',
    duration: '~6 meses',
    paradigm: 'Visión, audio nativo y ventanas de 200K–2M tokens',
    summary:
      'Claude 3 Opus y luego 3.5 Sonnet rompen el monopolio de GPT-4 en programación; OpenAI responde con GPT-4o (omni-modal) y Google sorprende con Gemini 1.5 Pro (hasta 2 millones de tokens).',
    openSourceGap:
      'La brecha se acorta a ~6 meses: Llama 3.1 405B y Mistral Large 2 alcanzan nivel GPT-4 clásico; DeepSeek-V2 y Qwen 2 sorprenden en eficiencia de costos desde China.',
    keyShift: 'Lectura de repositorios completos, PDFs largos e interacción multimodal en tiempo real.'
  },
  {
    id: 'era-3',
    shortLabel: 'Fase 3 · 2024–2025',
    title: 'La Revolución del Razonamiento',
    dateRange: 'Sep 2024 – Jul 2025',
    duration: '~11 meses',
    paradigm: 'Pensamiento en cadena verificable (Sistema 2 / Test-Time Compute)',
    summary:
      'El gran giro de la industria: los modelos dejan de responder al instante y "piensan" antes de contestar. OpenAI inaugura la fase con o1 y la corona con o3 (Abr 2025). En enero de 2025, DeepSeek-R1 (MIT open-weight) provoca un terremoto global demostrando que China igualó el razonamiento de frontera a una fracción del costo.',
    openSourceGap:
      'Empate técnico en razonamiento abierto: DeepSeek-R1 y Qwen 3 cierran la brecha a semanas. Gemini 2.5 Pro y Claude 3.7/4 integran pensamiento híbrido.',
    keyShift: 'Capacidad real para depurar arquitecturas complejas, demostrar teoremas y analizar datos científicos.'
  },
  {
    id: 'era-4',
    shortLabel: 'Fase 4 · 2025–2026',
    title: 'Agentes Autónomos y Convergencia',
    dateRange: 'Ago 2025 – Ago 2026',
    duration: '~13 meses',
    paradigm: 'Modelos unificados (rápido + razonamiento) y agentes de software',
    summary:
      'Se fusionan las líneas de chat y razonamiento: OpenAI lanza GPT-5 (Ago 2025), GPT-5.4 Thinking (Mar 2026) y la familia GPT-5.6 Sol/Terra/Luna (Jul 2026), retirando o3 de ChatGPT en agosto de 2026. Google escala con Gemini 3 / 3.1 Pro, y DeepSeek estrena V4 (Abr 2026).',
    openSourceGap:
      'El open-weight chino toma el liderato en volumen: Qwen 3.5/3.8, DeepSeek V4, Kimi K3 y Llama 4 permiten desplegar agentes completos en servidores propios.',
    keyShift: 'Los modelos ejecutan herramientas, escriben pruebas, operan terminales y orquestan bases de datos de extremo a extremo.'
  },
  {
    id: 'era-5',
    shortLabel: 'Fase 5 · Late 2026',
    title: 'Frontera Actual y Auge Open-Weight',
    dateRange: 'Sep 2026 – Dic 2026',
    duration: 'Fase actual (en curso)',
    paradigm: 'Razonamiento de horizonte largo, 3D/multimodal nativo y soberanía local',
    summary:
      'Cierre de 2026 al rojo vivo: OpenAI lidera con GPT-6.3 Astra, Anthropic acaba de lanzar Claude Opus 5.6 y Sonnet 5.6 (Dic 21, 2026), Google DeepMind despliega Gemini 4 Carbon, Neon y Helium (Nov–Dic 2026) y xAI compite con Grok 4.7.',
    openSourceGap:
      'Histórico en Hugging Face: los modelos chinos alcanzan 1.15B de descargas frente a 723M de EE.UU. y 163M de Europa. Qwen4-35B-A3B, DeepSeek V4.1 Flash, GLM-5.4 y Mistral Large 4 / Mistral 5 superan en local al mítico o3 de 2025.',
    keyShift: 'Lo que en 2025 costaba $10/M tokens en la nube (o3), a fines de 2026 corre en hardware local o APIs abiertas por centavos.'
  }
];
