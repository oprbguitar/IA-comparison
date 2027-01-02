/**
 * Catálogo curado de modelos de IA (2022–Dic 2026).
 * Incluye:
 * - Linajes completos por empresa (Google pre-Gemini → Gemini 4, OpenAI GPT-3.5 → Astra 6.3, Anthropic Claude 2 → Opus 5.6, China y Europa).
 * - Modalidad explícita (Multimodal vs Especializado).
 * - Especificaciones de descarga en PC (pesos FP16 sin comprimir vs Q4/Q8 comprimido en GB y hardware recomendado).
 * - Relaciones automáticas: `eraRivalIds` (rivales de su época) y `surpassedByIds` (modelos actuales que lo igualan o superan).
 */

export const SKILL_CATEGORIES = [
  {
    id: 'analytic',
    label: 'Habilidad Analítica y Lógica',
    shortLabel: 'Analítica',
    description: 'Razonamiento paso a paso, matemáticas, deducción formal, detección de fallos lógicos y baja alucinación.'
  },
  {
    id: 'coding',
    label: 'Programación Full-Stack y BD',
    shortLabel: 'Programación',
    description: 'Diseño de bases de datos, alineación de esquemas, frontend responsive, backend y concurrencia.'
  },
  {
    id: 'multimodal',
    label: 'Multimodal (Visión, Audio, Video, 3D)',
    shortLabel: 'Multimodal',
    description: 'Comprensión y generación nativa combinando texto, imágenes, gráficos, audio, video o diseño 3D.'
  },
  {
    id: 'science',
    label: 'Ciencia, Laboratorio y Economía',
    shortLabel: 'Ciencia / Econ.',
    description: 'Lectura de papers científicos, análisis de datos de laboratorio, estadística y reportes económicos.'
  },
  {
    id: 'local-pc',
    label: 'Descargable en PC (Pesos Abiertos)',
    shortLabel: 'Local en PC',
    description: 'Modelos open-weight en Hugging Face / Ollama con pesos comprimidos (Q4/Q8) ejecutables en tu propia PC o servidor.'
  },
  {
    id: 'agents',
    label: 'Agentes Autónomos y Herramientas',
    shortLabel: 'Agentes',
    description: 'Ejecución autónoma de múltiples pasos, terminal, navegación, pruebas y orquestación de tareas.'
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    provider: 'OpenAI (ChatGPT)',
    logoKey: 'openai',
    tiers: 'Gratis · Plus $20/mes · Pro $200/mes',
    includes: 'GPT-6.3 Astra, GPT-5.4 Thinking, Codex, voz e imágenes.',
    url: 'https://chatgpt.com/pricing'
  },
  {
    provider: 'Anthropic (Claude)',
    logoKey: 'anthropic',
    tiers: 'Gratis · Pro $20/mes ($200/año) · Max $100–$200/mes',
    includes: 'Claude Opus 5.6, Sonnet 5.6, Claude Code y proyectos 1M.',
    url: 'https://claude.ai/pricing'
  },
  {
    provider: 'Google (Gemini)',
    logoKey: 'google',
    tiers: 'Gratis · AI Plus $4.99/mes · AI Pro $19.99/mes · AI Ultra $99.99–$199.99/mes',
    includes: 'Helium (Plus), Neon (Pro), Carbon (Ultra), Deep Research y Workspace.',
    url: 'https://one.google.com/about/google-ai-plans/'
  },
  {
    provider: 'xAI / SpaceXSI (Grok)',
    logoKey: 'xai',
    tiers: 'X Subscription $8–$30/mes (Premium $30) · Ultra $200/mes',
    includes: 'Grok 4.7 general y Grok 5 Beta (acceso por solicitud / próximamente en Ultra).',
    url: 'https://x.ai/grok'
  },
  {
    provider: 'Modelos Open Source en PC',
    logoKey: 'huggingface',
    tiers: '$0/mes (Gratis en tu PC · Solo pagas tu hardware/luz)',
    includes: 'Qwen 4, DeepSeek V4/R1, gpt-oss, Llama 4, Gemma 4, Mistral 5, Phi-4, OLMo.',
    url: 'https://huggingface.co/models'
  }
];

export const LOCAL_RUNNERS = [
  {
    name: 'Ollama',
    type: 'Terminal (1 comando)',
    platforms: 'Windows · macOS · Linux',
    description: 'La forma más rápida de correr modelos locales (`ollama run qwen3`, `ollama run gpt-oss:20b`, `ollama run phi4`).',
    url: 'https://ollama.com/library'
  },
  {
    name: 'LM Studio',
    type: 'App Gráfica (sin código)',
    platforms: 'Windows · macOS · Linux',
    description: 'Interfaz visual tipo ChatGPT para buscar pesos GGUF comprimidos (Q4/Q8) en Hugging Face y chatear 100% offline.',
    url: 'https://lmstudio.ai/'
  },
  {
    name: 'Hugging Face Hub',
    type: 'Repositorio Oficial de Pesos',
    platforms: 'Web · CLI · Transformers',
    description: 'Descarga directa de pesos originales FP16 y cuantizaciones comunitarias (GGUF, AWQ, MXFP4).',
    url: 'https://huggingface.co/models'
  },
  {
    name: 'llama.cpp',
    type: 'Motor C++ Alto Rendimiento',
    platforms: 'CPU · NVIDIA · AMD · Apple Silicon',
    description: 'Motor abierto que permite correr modelos comprimidos Q4/Q8 incluso en laptops sin GPU dedicada.',
    url: 'https://github.com/ggml-org/llama.cpp'
  },
  {
    name: 'vLLM',
    type: 'Servidor Producción GPU',
    platforms: 'Linux · Docker · Servidores',
    description: 'Despliegue multi-usuario de alto rendimiento con API compatible con OpenAI para empresas.',
    url: 'https://docs.vllm.ai/'
  }
];

const MODEL_LINKS_MAP = {
  'openai-gpt-oss': { hf: 'https://huggingface.co/openai/gpt-oss-120b', ollama: 'https://ollama.com/library/gpt-oss', official: 'https://github.com/openai/gpt-oss' },
  'microsoft-phi-4': { hf: 'https://huggingface.co/microsoft/phi-4', ollama: 'https://ollama.com/library/phi4', official: 'https://huggingface.co/microsoft/phi-4' },
  'ai2-olmo': { hf: 'https://huggingface.co/allenai', ollama: 'https://ollama.com/library/olmo2', official: 'https://allenai.org/olmo' },
  'nvidia-nemotron': { hf: 'https://huggingface.co/nvidia', ollama: 'https://ollama.com/library/nemotron', official: 'https://build.nvidia.com/' },
  'qwen-3-coder': { hf: 'https://huggingface.co/Qwen', ollama: 'https://ollama.com/library/qwen3', official: 'https://chat.qwen.ai/' },
  'qwen-4-ecosystem': { hf: 'https://huggingface.co/Qwen', ollama: 'https://ollama.com/library/qwen3', official: 'https://chat.qwen.ai/' },
  'deepseek-r1': { hf: 'https://huggingface.co/deepseek-ai/DeepSeek-R1', ollama: 'https://ollama.com/library/deepseek-r1', official: 'https://chat.deepseek.com/' },
  'deepseek-v4': { hf: 'https://huggingface.co/deepseek-ai', ollama: 'https://ollama.com/search?q=deepseek', official: 'https://api-docs.deepseek.com/' },
  'gemma-4-local': { hf: 'https://huggingface.co/google', ollama: 'https://ollama.com/library/gemma3', official: 'https://ai.google.dev/gemma' },
  'llama-3-1-405b': { hf: 'https://huggingface.co/meta-llama', ollama: 'https://ollama.com/library/llama3.1', official: 'https://www.llama.com/' },
  'llama-4': { hf: 'https://huggingface.co/meta-llama', ollama: 'https://ollama.com/library/llama4', official: 'https://www.llama.com/' },
  'mistral-7b-llama2': { hf: 'https://huggingface.co/mistralai/Mistral-7B-v0.1', ollama: 'https://ollama.com/library/mistral', official: 'https://mistral.ai/' },
  'mistral-large-4-v5': { hf: 'https://huggingface.co/mistralai', ollama: 'https://ollama.com/library/mistral-small', official: 'https://mistral.ai/models' },
  'glm-kimi-gemma-local': { hf: 'https://huggingface.co/zai-org', ollama: 'https://ollama.com/library/glm4', official: 'https://www.kimi.com/' },
  'grok-5-beta': { official: 'https://x.ai/grok' },
  'grok-4-7': { official: 'https://docs.grok.com/developers/models' },
  'gpt-6-3-astra': { official: 'https://developers.openai.com/api/docs/models' },
  'claude-opus-5-6': { official: 'https://www.anthropic.com/claude/opus' },
  'gemini-4-carbon': { official: 'https://aistudio.google.com/docs/models' }
};

export function getModelAccessMeta(m) {
  const custom = MODEL_LINKS_MAP[m.id] || {};
  let subscription = 'Solo API / Legado';
  if (m.pcDownload.available) {
    subscription = 'Gratis ($0/mes en PC) · API opcional económica';
  } else if (m.family === 'OpenAI') {
    subscription = 'ChatGPT Gratis / Plus $20/mes / Pro $200/mes';
  } else if (m.family === 'Anthropic') {
    subscription = 'Claude Gratis / Pro $20/mes / Max $100–$200/mes';
  } else if (m.family === 'Google') {
    subscription = 'Gemini Gratis / AI Plus $4.99 / Pro $19.99 / Ultra $99.99+';
  } else if (m.family === 'xAI') {
    subscription = m.id === 'grok-5-beta'
      ? 'Beta cerrada por solicitud · Próximamente en Ultra $200/mes'
      : 'X Subscription $8–$30/mes (Grok Premium $30) / Ultra $200';
  } else if (m.id === 'minimax-m2-7') {
    subscription = 'API por uso ($0.60/$2.40 por 1M) · OpenRouter';
  }

  const links = [];
  if (m.pcDownload.available) {
    links.push({ label: 'Hugging Face', url: custom.hf || 'https://huggingface.co/models' });
    links.push({ label: 'Ollama', url: custom.ollama || 'https://ollama.com/library' });
    links.push({ label: 'LM Studio', url: 'https://lmstudio.ai/' });
  } else if (custom.official) {
    links.push({ label: 'Web / API Oficial', url: custom.official });
  }

  return {
    apiPrice: m.specs.costOrVram,
    subscription,
    links
  };
}

export const AI_MODELS = [
  // ===================== GOOGLE (PRE-GEMINI → GEMINI 4) =====================
  {
    id: 'palm-2-bard',
    name: 'PaLM 2 / Bard (Pre-Gemini)',
    provider: 'Google',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube (descontinuado)',
    eraId: 'era-1',
    releaseDate: '10 May 2023',
    phaseDuration: '~7 meses antes de Gemini 1.0',
    status: 'Retirado',
    isReasoning: false,
    modality: {
      isMultimodal: false,
      label: 'Solo Texto y Código (pre-multimodal)',
      supports: ['Texto', 'Código básico', 'Traducción multilingüe']
    },
    pcDownload: {
      available: false,
      params: 'No publicado (~340B est. versión Unicorn)',
      fp16Size: 'No descargable (API cerrada)',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Modelo cerrado de Google previo a la arquitectura Gemini.',
      hardware: 'Solo servidores Google Cloud',
      bestFor: 'Referencia histórica de la transición de Google desde Bard hacia Gemini.'
    },
    skills: ['analytic'],
    eraRivalIds: ['gpt-3-5-turbo', 'gpt-4-classic', 'claude-2', 'mistral-7b-llama2'],
    surpassedByIds: ['gemini-4-carbon', 'gemma-4-local', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Última generación de la familia PaLM que impulsó Google Bard antes de unificar equipos en Google DeepMind.',
    capabilitySummary: 'Muy rápido y bueno en idiomas/resúmenes en 2023, pero sufría alucinaciones frecuentes y quedaba por detrás de GPT-4 en lógica y programación.',
    whatItDoesNow: 'Reemplazado totalmente por la familia Gemini (y en local por Gemma). Hoy cualquier modelo abierto de 4 GB en laptop lo supera ampliamente.',
    contemporaries: 'Compitió contra GPT-3.5, GPT-4 y Claude 2 en 2023.',
    hallucinationLevel: 'Alta',
    metrics: { logicReasoning: 45, hallucinationControl: 41, codingFullstack: 43, scientificAnalysis: 44, agenticAutonomy: 26 },
    realWorldCapabilities: {
      programming: 'Generaba funciones cortas y traducciones de sintaxis, pero no sostenía proyectos completos.',
      scienceAndDocs: 'Resumía textos cortos; alucinaba citas y datos numéricos.'
    },
    specs: { context: '8K – 32K', costOrVram: 'Retirado (era Vertex AI)', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemini-1-0',
    name: 'Gemini 1.0 Pro / Ultra',
    provider: 'Google DeepMind',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '6 Dic 2023',
    phaseDuration: '~3 meses antes de Gemini 1.5',
    status: 'Retirado',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo (Texto + Imagen)',
      supports: ['Texto', 'Imagen', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Nano 1.8B/3.25B solo en Pixel)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible (Nano embebido en Android)',
      compressionNote: 'Pro y Ultra eran solo nube.',
      hardware: 'Nube Google AI Studio / Vertex',
      bestFor: 'Primera generación multimodal nativa de Google.'
    },
    skills: ['multimodal'],
    eraRivalIds: ['gpt-4-classic', 'claude-2', 'mistral-7b-llama2'],
    surpassedByIds: ['gemini-4-carbon', 'gemma-4-local', 'qwen-4-ecosystem', 'deepseek-v4'],
    inDevelopmentSummary: 'Primera arquitectura multimodal entrenada de forma nativa sobre texto, imagen y audio desde cero.',
    capabilitySummary: 'Marcó el renacimiento de Google frente a GPT-4, aunque su versión 1.0 aún era irregular en código complejo y razonamiento largo.',
    whatItDoesNow: 'Retirado. Superado incluso por modelos pequeños locales de 2026 como Gemma 4 o Qwen4-35B-A3B.',
    contemporaries: 'Compitió contra GPT-4 Turbo y Claude 2.1.',
    hallucinationLevel: 'Media-Alta',
    metrics: { logicReasoning: 58, hallucinationControl: 55, codingFullstack: 56, scientificAnalysis: 60, agenticAutonomy: 40 },
    realWorldCapabilities: {
      programming: 'Prototipos web sencillos y consultas SQL básicas.',
      scienceAndDocs: 'Lectura inicial de gráficos e imágenes de laboratorio.'
    },
    specs: { context: '32K', costOrVram: 'Retirado', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google DeepMind',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '15 Feb 2024',
    phaseDuration: '~10 meses líder en contexto masivo',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo (Texto, Imagen, Audio, Video)',
      supports: ['Texto', 'Imagen', 'Audio', 'Video largo (horas)', 'PDFs']
    },
    pcDownload: {
      available: false,
      params: 'MoE cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube; su gran ventaja fue la ventana de 2M tokens.',
      hardware: 'Nube Google AI Studio / Vertex',
      bestFor: 'Análisis de videos, libros y repositorios enteros en una sola consulta.'
    },
    skills: ['multimodal', 'science'],
    eraRivalIds: ['claude-3-opus', 'claude-3-5-sonnet', 'gpt-4o', 'llama-3-1-405b'],
    surpassedByIds: ['gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Arquitectura Mixture-of-Experts (MoE) con ventana de hasta 2 millones de tokens.',
    capabilitySummary: 'Revolucionó el procesamiento de documentos gigantes, videos largos y bases de código sin necesidad de fragmentación RAG.',
    whatItDoesNow: 'Superado por Gemini 2.5/3/4 y por DeepSeek V4.1 Flash (1M contexto a $0.08/1M) y Qwen 4 en open-weight.',
    contemporaries: 'Compitió contra GPT-4o, Claude 3 Opus / 3.5 Sonnet y Llama 3.1 405B.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 70, hallucinationControl: 71, codingFullstack: 70, scientificAnalysis: 77, agenticAutonomy: 58 },
    realWorldCapabilities: {
      programming: 'Auditaba repositorios completos para alinear modelos de datos.',
      scienceAndDocs: 'Cruzaba decenas de papers científicos o balances económicos completos.'
    },
    specs: { context: '2,000,000 tokens', costOrVram: '$1.25 / $5 por 1M tokens', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro (Thinking)',
    provider: 'Google DeepMind',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-3',
    releaseDate: '25 Mar 2025',
    phaseDuration: '~8 meses antes de Gemini 3',
    status: 'Histórico',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo + Razonamiento',
      supports: ['Texto', 'Imagen', 'Audio', 'Video', 'Código largo']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Thinking MoE)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo API nube.',
      hardware: 'Nube Google AI Studio / Vertex',
      bestFor: 'Razonamiento profundo sobre repositorios y documentos multimodales.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science'],
    eraRivalIds: ['openai-o3', 'deepseek-r1', 'claude-3-7-sonnet', 'claude-opus-4'],
    surpassedByIds: ['gemini-4-carbon', 'gpt-6-3-astra', 'claude-opus-5-6', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Primer modelo insignia "Thinking" de Google integrando razonamiento interno con 1M de contexto nativo.',
    capabilitySummary: 'Lideró rankings en primavera 2025 combinando lógica avanzada, desarrollo web full-stack y lectura multimodal masiva.',
    whatItDoesNow: 'Superado por Gemini 3.1 / Gemini 4 y ya alcanzado o superado por DeepSeek V4.1 y Qwen 4 en el mundo open-weight.',
    contemporaries: 'Compitió de tú a tú contra OpenAI o3, DeepSeek-R1 y Claude 3.7 Sonnet.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 87, hallucinationControl: 80, codingFullstack: 86, scientificAnalysis: 88, agenticAutonomy: 80 },
    realWorldCapabilities: {
      programming: 'Construía aplicaciones web completas leyendo toda la base de código en un solo prompt.',
      scienceAndDocs: 'Analizaba estudios de laboratorio, PDFs con tablas complejas y grabaciones científicas.'
    },
    specs: { context: '1,000,000 tokens', costOrVram: '$1.25 / $10 por 1M tokens', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemini-3-pro',
    name: 'Gemini 3 / 3.1 Pro & 3.8 Flash',
    provider: 'Google DeepMind',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: 'Nov 2025 (3 Pro) · Feb 2026 (3.1) · Oct 2026 (3.8 Flash)',
    phaseDuration: '~12 meses hasta la familia Gemini 4',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo + Agentes',
      supports: ['Texto', 'Imagen', 'Audio', 'Video', 'Tool Retrieval']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Disponible en API y Google AI Studio.',
      hardware: 'Nube Google',
      bestFor: 'Flujos agénticos rápidos y análisis multimodal de gran volumen.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'agents'],
    eraRivalIds: ['gpt-5-family', 'claude-opus-5-0', 'deepseek-v4', 'llama-4'],
    surpassedByIds: ['gemini-4-carbon', 'gpt-6-3-astra', 'claude-opus-5-6'],
    inDevelopmentSummary: 'Puente entre Gemini 2.5 y Gemini 4 con Tool Retrieval nativo y versiones Flash de muy baja latencia.',
    capabilitySummary: 'Aumentó la confiabilidad en tareas agénticas largas, redujo alucinaciones y bajó fuertemente el costo en la línea Flash.',
    whatItDoesNow: 'Sigue activo para cargas equilibradas; superado en el tope por Gemini 4 Carbon/Neon, GPT-6.3 Astra y Claude Opus 5.6.',
    contemporaries: 'Compitió contra GPT-5 / GPT-5.6, Claude Opus 5 y DeepSeek V4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 92, hallucinationControl: 88, codingFullstack: 91, scientificAnalysis: 92, agenticAutonomy: 90 },
    realWorldCapabilities: {
      programming: 'Desarrollo full-stack sólido con integración de APIs, bases de datos y pruebas.',
      scienceAndDocs: 'Cruce veloz de documentos científicos y gráficos técnicos.'
    },
    specs: { context: '2,000,000 tokens', costOrVram: 'API comercial · Flash muy económico', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon / Neon / Helium',
    provider: 'Google DeepMind',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (3 Niveles)',
    localRunnable: false,
    localNote: 'Solo nube (su versión local abierta es Gemma 4)',
    eraId: 'era-5',
    releaseDate: 'Nov 2026 (Neon) · 18 Dic 2026 (Helium) · Carbon',
    phaseDuration: 'Fase actual (Frontera Dic 2026)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo Total (Texto, Visión, Audio, Video, Media)',
      supports: ['Texto', 'Imagen', 'Audio', 'Video', 'Generación multimedia', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (3 tamaños: Helium < Neon < Carbon)',
      fp16Size: 'No descargable (ver Gemma 4 para PC)',
      compressedQ4Size: 'No disponible en local',
      compressionNote: 'Helium es el nivel veloz/económico; Neon el diario; Carbon el máximo razonamiento.',
      hardware: 'Nube Google AI / Vertex',
      bestFor: 'Investigación científica profunda, problemas de horizonte largo y desarrollo multimodal.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science', 'agents'],
    eraRivalIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'grok-4-7', 'deepseek-v4', 'qwen-4-ecosystem'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6'],
    inDevelopmentSummary: 'Familia escalonada (Helium, Neon, Carbon) para razonamiento de horizonte largo, ciencia avanzada y generación multimedia nativa.',
    capabilitySummary: 'En la cima de diciembre 2026: excelente en literatura científica, análisis de laboratorio con gráficos densos y desarrollo end-to-end.',
    whatItDoesNow: 'Frontera actual de Google DeepMind; compite por el #1 global junto a GPT-6.3 Astra y Claude Opus 5.6.',
    contemporaries: 'Compite hoy contra GPT-6.3 Astra, Claude Opus 5.6, Grok 4.7, DeepSeek V4 Pro y Qwen 4 Max.',
    hallucinationLevel: 'Muy Baja',
    metrics: { logicReasoning: 97, hallucinationControl: 93, codingFullstack: 96, scientificAnalysis: 98, agenticAutonomy: 95 },
    realWorldCapabilities: {
      programming: 'Full-stack completo con BD en tiempo real, análisis de repositorios masivos y multimedia.',
      scienceAndDocs: 'Referente en papers científicos, datos de laboratorio con imágenes complejas y macroeconomía.'
    },
    specs: { context: '2M+ tokens', costOrVram: 'Helium (económico) · Neon (Pro) · Carbon (Ultra)', ecosystem: 'Propietario · Google' }
  },
  {
    id: 'gemma-4-local',
    name: 'Gemma 4 (Open Weight Local)',
    provider: 'Google (Open Weights)',
    family: 'Google',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Descargable PC)',
    localRunnable: true,
    localNote: 'Corre en laptops comunes y smartphones (4–18 GB)',
    eraId: 'era-5',
    releaseDate: '2026',
    phaseDuration: 'Fase actual (estándar local ligero)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Ligero (Texto + Imagen)',
      supports: ['Texto', 'Imagen', 'Código local']
    },
    pcDownload: {
      available: true,
      params: 'Tamaños compactos (4B / 12B / 27B)',
      fp16Size: '~8 GB (4B) · ~24 GB (12B) · ~54 GB (27B)',
      compressedQ4Size: '~2.8 GB (4B Q4) · ~7.5 GB (12B Q4) · ~17 GB (27B Q4)',
      compressionNote: 'Sí soporta compresión GGUF Q4_K_M / Q8_0 sin gran pérdida para uso diario offline.',
      hardware: 'Laptop 8–16 GB RAM (4B/12B) · GPU 24 GB (27B)',
      bestFor: 'Privacidad 100% offline en PC personal, copiloto local y análisis de documentos privados.'
    },
    skills: ['local-pc', 'multimodal', 'coding'],
    eraRivalIds: ['qwen-4-ecosystem', 'mistral-large-4-v5', 'llama-4'],
    surpassedByIds: ['gemini-4-carbon', 'qwen-4-ecosystem', 'deepseek-v4'],
    inDevelopmentSummary: 'Destilación abierta de la investigación Gemini optimizada para hardware de consumo (laptops, Macs y GPUs domésticas).',
    capabilitySummary: 'Increíble eficiencia por gigabyte: su versión de ~17 GB comprimida supera ampliamente a GPT-4 clásico y a Gemini 1.0/1.5 en tareas locales.',
    whatItDoesNow: 'Una de las opciones más prácticas para descargar y correr en PC sin pagar APIs ni subir datos a la nube.',
    contemporaries: 'Compite en local contra Qwen4-35B-A3B, Mistral 5 Nano/Flash y Llama 4 pequeños.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 83, hallucinationControl: 82, codingFullstack: 82, scientificAnalysis: 81, agenticAutonomy: 78 },
    realWorldCapabilities: {
      programming: 'Copiloto offline rápido para scripts, SQL, frontend y edición de archivos locales.',
      scienceAndDocs: 'Analiza PDFs, apuntes médicos o reportes privados sin conexión a internet.'
    },
    specs: { context: '128K', costOrVram: 'Gratis · 3 a 17 GB comprimido (Q4)', ecosystem: 'Hugging Face · Ollama · llama.cpp' }
  },

  // ===================== OPENAI (GPT-3.5 → o3 → GPT-6.3 ASTRA) =====================
  {
    id: 'gpt-3-5-turbo',
    name: 'GPT-3.5 Turbo (ChatGPT)',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube (retirado)',
    eraId: 'era-1',
    releaseDate: '30 Nov 2022',
    phaseDuration: '~4 meses antes de GPT-4',
    status: 'Retirado',
    isReasoning: false,
    modality: {
      isMultimodal: false,
      label: 'Solo Texto',
      supports: ['Texto', 'Código simple']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube.',
      hardware: 'Nube OpenAI',
      bestFor: 'Referencia histórica del inicio de ChatGPT.'
    },
    skills: [],
    eraRivalIds: ['palm-2-bard', 'claude-2', 'mistral-7b-llama2'],
    surpassedByIds: ['gemma-4-local', 'qwen-4-ecosystem', 'mistral-large-4-v5', 'gpt-6-3-astra'],
    inDevelopmentSummary: 'Ajuste por RLHF sobre GPT-3 que convirtió a los LLM en asistentes conversacionales masivos.',
    capabilitySummary: 'Rápido y fluido para redactar borradores en 2022, pero con alta alucinación y lógica muy básica.',
    whatItDoesNow: 'Completamente obsoleto: hoy un modelo de 3 GB en un celular o laptop lo supera por goleada.',
    contemporaries: 'Inauguró la carrera; compitió contra PaLM 2/Bard y los primeros Claude.',
    hallucinationLevel: 'Alta',
    metrics: { logicReasoning: 42, hallucinationControl: 38, codingFullstack: 44, scientificAnalysis: 40, agenticAutonomy: 24 },
    realWorldCapabilities: {
      programming: 'Fragmentos sueltos; rompía proyectos multi-archivo.',
      scienceAndDocs: 'Resúmenes breves con frecuentes citas inventadas.'
    },
    specs: { context: '4K → 16K', costOrVram: 'Retirado', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'gpt-4-classic',
    name: 'GPT-4 (Clásico)',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '14 Mar 2023',
    phaseDuration: '~14 meses como rey indiscutido',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal (Texto + Visión en GPT-4V)',
      supports: ['Texto', 'Imagen (4V)', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (MoE no divulgado)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube.',
      hardware: 'Nube OpenAI',
      bestFor: 'Referencia de la primera ola profesional de IA (2023).'
    },
    skills: ['coding'],
    eraRivalIds: ['claude-2', 'palm-2-bard', 'gemini-1-0', 'mistral-7b-llama2'],
    surpassedByIds: ['gemma-4-local', 'qwen-4-ecosystem', 'mistral-large-4-v5', 'gpt-6-3-astra'],
    inDevelopmentSummary: 'Primer gran salto en seguimiento de instrucciones complejas y visión experimental.',
    capabilitySummary: 'Estándar mundial de 2023 en código y redacción, pero aún sin cadena de pensamiento entrenada.',
    whatItDoesNow: 'Superado hoy incluso por modelos open-weight livianos de 7–20 GB descargables en PC.',
    contemporaries: 'Compitió contra Claude 2, PaLM 2/Bard, Gemini 1.0 y Llama 2.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 62, hallucinationControl: 58, codingFullstack: 60, scientificAnalysis: 61, agenticAutonomy: 42 },
    realWorldCapabilities: {
      programming: 'Scripts y esquemas SQL básicos; requería mucha intervención en full-stack.',
      scienceAndDocs: 'Resumía artículos cortos; requería verificación manual de fórmulas.'
    },
    specs: { context: '8K → 128K', costOrVram: '$30 / $60 inicial', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o (Omni)',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '13 May 2024',
    phaseDuration: '~14 meses como modelo base de ChatGPT',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo (Texto, Voz, Visión)',
      supports: ['Texto', 'Voz en tiempo real', 'Imagen', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo API/ChatGPT.',
      hardware: 'Nube OpenAI',
      bestFor: 'Interacción rápida multimodal de voz e imagen en 2024.'
    },
    skills: ['multimodal'],
    eraRivalIds: ['claude-3-5-sonnet', 'claude-3-opus', 'gemini-1-5-pro', 'llama-3-1-405b'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'qwen-4-ecosystem', 'gemma-4-local'],
    inDevelopmentSummary: 'Unificación nativa de texto, voz y visión a baja latencia y mitad de costo que GPT-4 Turbo.',
    capabilitySummary: 'Rápido y versátil para uso diario, aunque sin razonamiento profundo entrenado.',
    whatItDoesNow: 'Superado por GPT-5/6 y por modelos abiertos descargables en PC como Qwen4-35B-A3B y Gemma 4 27B.',
    contemporaries: 'Rival directo de Claude 3.5 Sonnet, Gemini 1.5 Pro y Llama 3.1 405B.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 71, hallucinationControl: 69, codingFullstack: 74, scientificAnalysis: 72, agenticAutonomy: 62 },
    realWorldCapabilities: {
      programming: 'Buen generalista frontend/backend; se quedaba corto en alta concurrencia.',
      scienceAndDocs: 'Interpretaba gráficos y hojas de cálculo con rapidez.'
    },
    specs: { context: '128K', costOrVram: '$2.50 / $10 por 1M', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'openai-o1',
    name: 'OpenAI o1',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube (retirado)',
    eraId: 'era-3',
    releaseDate: '12 Sep 2024 (Preview) / 5 Dic 2024',
    phaseDuration: '~7 meses antes de o3',
    status: 'Retirado',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Texto + Imagen (Especializado en Razonamiento)',
      supports: ['Texto', 'Imagen (GA)', 'Matemáticas', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Inauguró el cómputo en tiempo de inferencia (Test-Time Compute).',
      hardware: 'Nube OpenAI',
      bestFor: 'Referencia histórica del inicio de los modelos de razonamiento.'
    },
    skills: ['analytic', 'science'],
    eraRivalIds: ['deepseek-r1', 'claude-3-7-sonnet', 'gemini-2-5-pro'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'qwen-4-ecosystem', 'deepseek-v4', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Inauguró el Aprendizaje por Refuerzo para razonamiento paso a paso antes de responder.',
    capabilitySummary: 'Salto histórico en matemáticas, física y algoritmos complejos.',
    whatItDoesNow: 'Retirado; hoy modelos abiertos descargables en una GPU de 24 GB como Qwen4-35B-A3B lo superan con creces.',
    contemporaries: 'Nació sin rival en Sep 2024; cuatro meses después recibió la respuesta de DeepSeek-R1.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 83, hallucinationControl: 76, codingFullstack: 78, scientificAnalysis: 84, agenticAutonomy: 64 },
    realWorldCapabilities: {
      programming: 'Resolvía bugs complejos de algoritmos, pero era lento y caro para frontend.',
      scienceAndDocs: 'Fuerte en estadística avanzada y validación de hipótesis.'
    },
    specs: { context: '200K', costOrVram: '$15 / $60 inicial', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'openai-o3',
    name: 'OpenAI o3',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube (Retirado Dic 2026)',
    eraId: 'era-3',
    releaseDate: '16 Abr 2025',
    phaseDuration: '~16 meses (retirado Ago–Dic 2026)',
    status: 'Retirado',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Razonamiento con Herramientas',
      supports: ['Texto', 'Imagen (zoom visual)', 'Ejecución Python', 'Búsqueda web']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Reemplazado por GPT-5.6 y GPT-6.3 Astra.',
      hardware: 'Solo nube (apagado Dic 2026)',
      bestFor: 'Referencia emblemática de 2025 en razonamiento agéntico.'
    },
    skills: ['analytic', 'coding', 'science', 'agents'],
    eraRivalIds: ['deepseek-r1', 'gemini-2-5-pro', 'claude-3-7-sonnet', 'claude-opus-4'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Integró herramientas (Python, búsqueda, zoom en imágenes) *dentro* de la cadena de pensamiento.',
    capabilitySummary: 'Referente legendario de 2025 en depuración y análisis de datos, aunque tendía a sobre-pensar o alucinar hechos con demasiada seguridad.',
    whatItDoesNow: 'Retirado de ChatGPT (Ago 2026) y API (Dic 2026). Hoy Qwen4-35B-A3B (~20 GB comprimido en PC) y DeepSeek V4.1 Flash ($0.08/1M) lo igualan o superan.',
    contemporaries: 'Compitió contra DeepSeek-R1 (MIT), Gemini 2.5 Pro, Claude 3.7 Sonnet y Claude Opus 4.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 89, hallucinationControl: 73, codingFullstack: 86, scientificAnalysis: 89, agenticAutonomy: 84 },
    realWorldCapabilities: {
      programming: 'Diseñaba esquemas SQL, migraciones y lógica de concurrencia con alto rigor.',
      scienceAndDocs: 'Analizaba datasets de laboratorio ejecutando Python internamente.'
    },
    specs: { context: '200K', costOrVram: '$10/$40 inicial · Retirado Dic 2026', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'gpt-5-family',
    name: 'GPT-5 → GPT-5.6 (Sol / Terra)',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '7 Ago 2025 (GPT-5) · 9 Jul 2026 (5.6)',
    phaseDuration: '~14 meses antes de GPT-6.3',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo + Razonamiento Unificado',
      supports: ['Texto', 'Imagen', 'Audio', 'Código', 'Agentes']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Usa `reasoning.effort` adaptable.',
      hardware: 'Nube OpenAI',
      bestFor: 'Producción estable con control de costo y esfuerzo de razonamiento.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'agents'],
    eraRivalIds: ['claude-opus-5-0', 'gemini-3-pro', 'deepseek-v4', 'llama-4'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4'],
    inDevelopmentSummary: 'Fusionó chat rápido + razonamiento (o3) en una sola familia con niveles Sol, Terra y Luna.',
    capabilitySummary: 'Bajó drásticamente las alucinaciones respecto a o3 y estandarizó agentes de software confiables.',
    whatItDoesNow: 'Superado por GPT-6.3 Astra y alcanzado en código/razonamiento por DeepSeek V4.1 y Qwen 4 Max.',
    contemporaries: 'Compitió contra Claude Opus 4 / 5, Gemini 3 Pro y DeepSeek V4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 92, hallucinationControl: 86, codingFullstack: 92, scientificAnalysis: 91, agenticAutonomy: 90 },
    realWorldCapabilities: {
      programming: 'Plataformas full-stack con autenticación, BD en tiempo real y pruebas.',
      scienceAndDocs: 'Auditoría económica y verificación de protocolos experimentales.'
    },
    specs: { context: '400K', costOrVram: '$4 / $20 por 1M (Sol)', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'gpt-5-4-thinking',
    name: 'GPT-5.4 Thinking / mini',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (De Pago)',
    localRunnable: false,
    localNote: 'Solo nube (ChatGPT, API y Codex)',
    eraId: 'era-4',
    releaseDate: '5 Mar 2026 (Thinking) · 17 Mar 2026 (mini/nano)',
    phaseDuration: '~4 meses antes de GPT-5.6 Sol/Terra',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Razonamiento y Codex',
      supports: ['Texto', 'Imagen', 'Código Codex', 'Agentes']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Thinking / mini / nano)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Disponible vía API y ChatGPT con versiones mini/nano de bajo costo.',
      hardware: 'Nube OpenAI',
      bestFor: 'Rival directo de Claude Opus 4.6 y 4.7 en flujos de trabajo agénticos y programación.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'agents'],
    eraRivalIds: ['claude-opus-4-6', 'claude-opus-4-7', 'gemini-3-pro', 'deepseek-v4'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Reunió los avances de razonamiento, programación en Codex y flujos de trabajo con agentes; 12 días después sumó versiones mini y nano rápidas.',
    capabilitySummary: 'Respuesta inmediata de OpenAI al hito de Claude Opus 4.6 (febrero 2026), destacando en eficiencia y flujos agénticos.',
    whatItDoesNow: 'Superado por GPT-6.3 Astra y Claude Opus 5.6; en costo/velocidad hoy compite contra DeepSeek V4.1 Flash y Qwen 4.',
    contemporaries: 'Contrastó directamente a Claude Opus 4.6 / Sonnet 4.6, Claude 4.7 y Gemini 3.1 Pro en marzo–abril 2026.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 93, hallucinationControl: 89, codingFullstack: 93, scientificAnalysis: 92, agenticAutonomy: 92 },
    realWorldCapabilities: {
      programming: 'Excelente en Codex para proyectos full-stack, pruebas y depuración multi-archivo.',
      scienceAndDocs: 'Análisis económico y técnico preciso con versiones mini/nano para alto volumen.'
    },
    specs: { context: '400K', costOrVram: 'De Pago (mini/nano económicos)', ecosystem: 'Propietario · OpenAI' }
  },
  {
    id: 'gpt-6-3-astra',
    name: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Flagship)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-5',
    releaseDate: 'Dic 2026',
    phaseDuration: 'Fase actual (Frontera Dic 2026)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo + Razonamiento Flagship',
      supports: ['Texto', 'Imagen', 'Audio', 'Código', 'Agentes multi-paso']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Flagship)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Disponible en Responses API y Agents API.',
      hardware: 'Nube OpenAI',
      bestFor: 'Razonamiento complejo, ingeniería full-stack autónoma y análisis científico de frontera.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science', 'agents'],
    eraRivalIds: ['claude-opus-5-6', 'gemini-4-carbon', 'grok-4-7', 'deepseek-v4', 'qwen-4-ecosystem'],
    surpassedByIds: ['claude-opus-5-6', 'gemini-4-carbon'],
    inDevelopmentSummary: 'Modelo insignia de OpenAI para razonamiento complejo, programación de horizonte largo y orquestación multi-agente.',
    capabilitySummary: 'Máximo nivel de OpenAI: razona, ejecuta y valida arquitecturas completas con bajísima alucinación.',
    whatItDoesNow: 'Frontera absoluta de diciembre 2026 junto a Claude Opus 5.6 y Gemini 4 Carbon.',
    contemporaries: 'Duelo directo contra Claude Opus 5.6, Gemini 4 Carbon, Grok 4.7 y DeepSeek V4 Pro.',
    hallucinationLevel: 'Muy Baja',
    metrics: { logicReasoning: 98, hallucinationControl: 93, codingFullstack: 97, scientificAnalysis: 96, agenticAutonomy: 97 },
    realWorldCapabilities: {
      programming: 'Sistemas completos: landing responsive, backend escalable, BD en tiempo real, colas y caché.',
      scienceAndDocs: 'Análisis científico de frontera, modelado económico avanzado y verificación paso a paso.'
    },
    specs: { context: '1M+ tokens', costOrVram: 'Tier Flagship · OpenAI API', ecosystem: 'Propietario · OpenAI' }
  },

  // ===================== ANTHROPIC (CLAUDE 2 → OPUS 5.6) =====================
  {
    id: 'claude-2',
    name: 'Claude 2 / 2.1',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '11 Jul 2023',
    phaseDuration: '~8 meses antes de Claude 3',
    status: 'Retirado',
    isReasoning: false,
    modality: {
      isMultimodal: false,
      label: 'Solo Texto (Contexto largo 200K)',
      supports: ['Texto largo', 'PDFs', 'Código básico']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube.',
      hardware: 'Nube Anthropic',
      bestFor: 'Referencia histórica de lectura de documentos largos en 2023.'
    },
    skills: ['science'],
    eraRivalIds: ['gpt-4-classic', 'palm-2-bard', 'gemini-1-0', 'mistral-7b-llama2'],
    surpassedByIds: ['claude-opus-5-6', 'gemma-4-local', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Constitutional AI con ventana de 100K–200K tokens y menor tendencia a inventar cuando no sabía.',
    capabilitySummary: 'Gran lector de PDFs y contratos en 2023, aunque limitado en lógica matemática y código difícil.',
    whatItDoesNow: 'Retirado; cualquier modelo abierto actual de 8–16 GB en PC lo supera con facilidad.',
    contemporaries: 'Principal rival de GPT-4 en 2023 junto con Bard (PaLM 2).',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 54, hallucinationControl: 64, codingFullstack: 53, scientificAnalysis: 62, agenticAutonomy: 36 },
    realWorldCapabilities: {
      programming: 'Explicaba código y módulos sueltos; débil en full-stack.',
      scienceAndDocs: 'Analizaba reportes económicos y papers largos en 200K.'
    },
    specs: { context: '100K → 200K', costOrVram: 'Retirado', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '4 Mar 2024',
    phaseDuration: '~3.5 meses hasta Claude 3.5 Sonnet',
    status: 'Retirado',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal (Texto + Visión)',
      supports: ['Texto', 'Imagen / Gráficos', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Primer miembro de la familia Opus.',
      hardware: 'Nube Anthropic',
      bestFor: 'Referencia del nacimiento de la familia Opus (escritura y análisis profundo).'
    },
    skills: ['analytic', 'science'],
    eraRivalIds: ['gpt-4-classic', 'gpt-4o', 'gemini-1-5-pro', 'llama-3-1-405b'],
    surpassedByIds: ['claude-opus-5-6', 'qwen-4-ecosystem', 'gemma-4-local', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Inauguró la jerarquía Haiku / Sonnet / Opus y superó por primera vez a GPT-4 en evaluación humana.',
    capabilitySummary: 'Profundidad de escritura y análisis documental superior a GPT-4, aunque costoso ($15/$75) y lento.',
    whatItDoesNow: 'Retirado; hoy incluso Gemma 4 27B (~17 GB Q4) y Qwen4-35B-A3B (~20 GB Q4) en PC lo superan.',
    contemporaries: 'Destronó a GPT-4 Turbo en primavera 2024 y compitió contra Gemini 1.5 Pro.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 71, hallucinationControl: 74, codingFullstack: 71, scientificAnalysis: 73, agenticAutonomy: 56 },
    realWorldCapabilities: {
      programming: 'Arquitectura clara, luego superado en código por 3.5 Sonnet.',
      scienceAndDocs: 'Gran lector de papers científicos y reportes económicos.'
    },
    specs: { context: '200K', costOrVram: '$15 / $75 inicial', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '20 Jun 2024',
    phaseDuration: '~8 meses como rey de programación',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: true,
      label: 'Multimodal (Texto + Visión + Computer Use)',
      supports: ['Texto', 'Imagen', 'Interfaz gráfica', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo API nube.',
      hardware: 'Nube Anthropic',
      bestFor: 'El modelo que masificó la programación asistida por IA en 2024.'
    },
    skills: ['coding', 'multimodal'],
    eraRivalIds: ['gpt-4o', 'gemini-1-5-pro', 'llama-3-1-405b'],
    surpassedByIds: ['claude-opus-5-6', 'qwen-4-ecosystem', 'deepseek-v4', 'mistral-large-4-v5', 'gemma-4-local'],
    inDevelopmentSummary: 'Salto masivo en ingeniería de software, Artifacts interactivos y control de pantalla.',
    capabilitySummary: 'El favorito de los desarrolladores en 2024 por código limpio y baja alucinación de APIs.',
    whatItDoesNow: 'Superado por toda la serie Claude 4/5 y por modelos locales descargables de 2026 como Qwen4-35B-A3B.',
    contemporaries: 'Superó a GPT-4o en código; compitió contra Gemini 1.5 Pro y Llama 3.1 405B.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 74, hallucinationControl: 76, codingFullstack: 80, scientificAnalysis: 74, agenticAutonomy: 68 },
    realWorldCapabilities: {
      programming: 'Landings limpias, APIs REST y SQL multi-archivo con IDE agéntico.',
      scienceAndDocs: 'Síntesis clara de papers y tablas económicas.'
    },
    specs: { context: '200K', costOrVram: '$3 / $15 por 1M', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-3-7-sonnet',
    name: 'Claude 3.7 Sonnet (Thinking)',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-3',
    releaseDate: '24 Feb 2025',
    phaseDuration: '~3 meses antes de Claude 4',
    status: 'Histórico',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Pensamiento Híbrido',
      supports: ['Texto', 'Imagen', 'Código agéntico', 'Terminal']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube.',
      hardware: 'Nube Anthropic',
      bestFor: 'Primer modelo híbrido rápido + razonamiento extendido de Anthropic.'
    },
    skills: ['analytic', 'coding', 'agents'],
    eraRivalIds: ['openai-o3', 'deepseek-r1', 'gemini-2-5-pro'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Alternaba respuesta instantánea y "Extended Thinking" visible, junto al estreno de Claude Code.',
    capabilitySummary: 'Gran salto en refactorización y programación en terminal.',
    whatItDoesNow: 'Superado por Claude Opus 4/5 y por Qwen 4 / DeepSeek V4.1 en pesos abiertos.',
    contemporaries: 'Compitió con DeepSeek-R1, OpenAI o3 y Gemini 2.5 Pro.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 84, hallucinationControl: 80, codingFullstack: 88, scientificAnalysis: 83, agenticAutonomy: 83 },
    realWorldCapabilities: {
      programming: 'Refactorización multi-archivo y ejecución de pruebas desde terminal.',
      scienceAndDocs: 'Exponía paso a paso el análisis de informes técnicos.'
    },
    specs: { context: '200K', costOrVram: '$3 / $15 por 1M', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4 & Sonnet 4',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '22 May 2025',
    phaseDuration: '~11 meses (deprecado Abr 2026)',
    status: 'Histórico',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Agentes Sostenidos',
      supports: ['Texto', 'Imagen', 'Herramientas paralelas', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube.',
      hardware: 'Nube Anthropic',
      bestFor: 'Sesiones prolongadas de ingeniería de software y auditoría.'
    },
    skills: ['analytic', 'coding', 'science', 'agents'],
    eraRivalIds: ['openai-o3', 'gpt-5-family', 'gemini-2-5-pro', 'deepseek-r1'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Razonamiento extendido con uso paralelo de herramientas y memoria de trabajo prolongada.',
    capabilitySummary: 'Consolidó a Opus como referente en programación autónoma sostenida y baja alucinación.',
    whatItDoesNow: 'Superado por Claude Opus 5.x (a menos de un tercio del precio) y alcanzado por DeepSeek V4.1 y Qwen 4.',
    contemporaries: 'Compitió contra OpenAI o3, GPT-5 y Gemini 2.5/3 Pro.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 91, hallucinationControl: 88, codingFullstack: 93, scientificAnalysis: 90, agenticAutonomy: 91 },
    realWorldCapabilities: {
      programming: 'Apps full-stack completas con backend, SQL y pruebas.',
      scienceAndDocs: 'Revisión científica y económica fiable sin inventar fuentes.'
    },
    specs: { context: '200K', costOrVram: '$15 / $75 (Opus 4)', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-4-5',
    name: 'Claude Opus 4.5 & Sonnet 4.5',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (De Pago)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '29 Sep 2025 (Sonnet) · 24 Nov 2025 (Opus 4.5)',
    phaseDuration: '~2.5 meses antes del hito 4.6',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Infinite Chats y Hojas de Cálculo',
      supports: ['Texto', 'Imagen', 'Código', 'Hojas de cálculo / Oficina']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo nube (API / Claude.ai).',
      hardware: 'Nube Anthropic',
      bestFor: 'Introdujo Infinite Chats para evitar cortes de ventana de contexto y dio un salto en código y oficina.'
    },
    skills: ['analytic', 'coding', 'science', 'agents'],
    eraRivalIds: ['gpt-5-family', 'gemini-3-pro', 'deepseek-r1', 'llama-4'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Anthropic estrenó "Infinite Chats" para eliminar errores por límite de contexto y mejoró notablemente la generación de hojas de cálculo y código.',
    capabilitySummary: 'Puente clave de finales de 2025: elevó la fiabilidad en tareas de oficina y desarrollo respecto a Opus 4.',
    whatItDoesNow: 'Superado en todo por Claude 4.6–5.6, GPT-6.3 Astra y Gemini 4; hoy modelos abiertos gratuitos en PC como Qwen4-35B-A3B (~20 GB Q4) y DeepSeek V4.1 ($0.08/1M) igualan o superan su calidad.',
    contemporaries: 'Compitió contra GPT-5 (Ago 2025), Gemini 3 Pro Preview (Nov 2025) y Llama 4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 92, hallucinationControl: 89, codingFullstack: 93, scientificAnalysis: 91, agenticAutonomy: 91 },
    realWorldCapabilities: {
      programming: 'Gran estabilidad en sesiones largas gracias a Infinite Chats y edición multi-archivo.',
      scienceAndDocs: 'Creación y auditoría de hojas de cálculo financieras y reportes técnicos.'
    },
    specs: { context: '200K + Infinite Chats', costOrVram: 'De Pago · API Anthropic', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-4-6',
    name: 'Claude Opus 4.6 & Sonnet 4.6',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (De Pago · Hito)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '5 Feb 2026 (Opus 4.6) · 17 Feb 2026 (Sonnet 4.6)',
    phaseDuration: '~2.5 meses como referente agéntico (activo hasta Feb 2027)',
    status: 'Activo (Hito 2026)',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Agent Teams + 1M Contexto + Office',
      supports: ['Texto (1M)', 'Visión / Computer Use', 'Agent Teams', 'Excel & PowerPoint', 'Código']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Opus 4.6 y Sonnet 4.6 a 5× menos costo)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Sonnet 4.6 democratizó casi el nivel de Opus a 5× menor precio.',
      hardware: 'Nube Anthropic / Bedrock / Vertex',
      bestFor: 'Marcó un hito en equipos de agentes (Agent Teams), contexto de 1M tokens, finanzas y programación autónoma.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science', 'agents'],
    eraRivalIds: ['gpt-5-4-thinking', 'gemini-3-pro', 'deepseek-v4', 'minimax-m2-7'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'HITO HISTÓRICO de febrero 2026: estrenó Agent Teams (equipos de agentes coordinados), ventana de 1 millón de tokens e integración directa con Excel y PowerPoint.',
    capabilitySummary: 'Lideró la industria en agentic coding, computer use, búsqueda y finanzas. Sonnet 4.6 (17 Feb) sorprendió al superar en preferencia a Opus 4.5 costando 5× menos.',
    whatItDoesNow: 'Superado en todos sus términos por Claude Opus 5.6, GPT-6.3 Astra y Gemini 4 Carbon. En opciones más generalistas o gratuitas/open-source, DeepSeek V4.1 Flash ($0.08/1M) y Qwen4-35B-A3B (gratis en PC, ~20 GB Q4) ya mantienen un nivel competitivo.',
    contemporaries: 'Contrastó directamente contra GPT-5.4 Thinking (5 Mar 2026), Gemini 3.1 Pro (19 Feb 2026) y el lanzamiento de DeepSeek V4 (Abr 2026).',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 94, hallucinationControl: 91, codingFullstack: 95, scientificAnalysis: 93, agenticAutonomy: 94 },
    realWorldCapabilities: {
      programming: 'Coordinaba equipos de agentes para construir frontend, backend, BD en tiempo real y pruebas en paralelo.',
      scienceAndDocs: 'Referente en finanzas, Excel/PowerPoint automatizados y análisis de expedientes de hasta 1M tokens.'
    },
    specs: { context: '1,000,000 tokens', costOrVram: 'De Pago (Sonnet 4.6 5× más barato)', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-4-7',
    name: 'Claude Opus 4.7',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (De Pago)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '16 Abr 2026',
    phaseDuration: '~6 semanas (rápidamente sucedido por 4.8)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Nuevo Tokenizador + Ingeniería Avanzada',
      supports: ['Texto (1M)', 'Imagen', 'Código avanzado', 'Agentes']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (estrenó nuevo tokenizador)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Estrenó el nuevo tokenizador usado luego en 4.8 y serie 5.',
      hardware: 'Nube Anthropic',
      bestFor: 'Tareas muy difíciles de ingeniería de software, aunque recordado por sus rechazos excesivos.'
    },
    skills: ['analytic', 'coding', 'agents'],
    eraRivalIds: ['gpt-5-4-thinking', 'deepseek-v4', 'gemini-3-pro', 'minimax-m2-7'],
    surpassedByIds: ['claude-opus-4-8', 'claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Mejora sobre Opus 4.6 en ingeniería de software extrema con un nuevo tokenizador, pero generó polémica en la comunidad por filtros demasiado estrictos.',
    capabilitySummary: 'Muy potente en problemas técnicos duros, pero usuarios de Claude Code reportaron un pico de rechazos injustificados en abril 2026, lo que aceleró la salida de 4.8.',
    whatItDoesNow: 'Superado rápidamente por Opus 4.8 (May 2026) y por toda la frontera de Dic 2026 (Opus 5.6, GPT-6.3 Astra, Gemini 4, DeepSeek V4.1).',
    contemporaries: 'Compitió en abril 2026 contra GPT-5.4 Thinking, DeepSeek V4 Preview (24 Abr 2026) y Gemini 3.1 Pro.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 94, hallucinationControl: 92, codingFullstack: 95, scientificAnalysis: 93, agenticAutonomy: 92 },
    realWorldCapabilities: {
      programming: 'Resolvía bugs de arquitectura muy complejos, aunque ocasionalmente frenaba tareas benignas por falsos positivos de seguridad.',
      scienceAndDocs: 'Alto rigor técnico y matemático con bajo índice de alucinación.'
    },
    specs: { context: '1,000,000 tokens', costOrVram: 'De Pago · API Anthropic', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-4-8',
    name: 'Claude Opus 4.8',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (De Pago)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '28 May 2026',
    phaseDuration: '~3 meses antes de la serie Claude 5',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Multi-Subagente + Auto-verificación',
      supports: ['Texto (1M)', 'Imagen', 'Subagentes Claude Code', 'Modo rápido económico']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado ($5 / $25 por 1M tokens)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Introdujo un modo rápido más barato y mejor auto-verificación.',
      hardware: 'Nube Anthropic',
      bestFor: 'Agentes de programación de horizonte largo coordinando múltiples subagentes.'
    },
    skills: ['analytic', 'coding', 'science', 'agents'],
    eraRivalIds: ['gpt-5-family', 'gpt-5-4-thinking', 'deepseek-v4', 'gemini-3-pro'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem'],
    inDevelopmentSummary: 'Lanzado menos de 2 meses después de 4.7: corrigió los falsos rechazos, añadió auto-verificación más sólida y flujos en Claude Code para coordinar muchos subagentes.',
    capabilitySummary: 'Culminación de la serie Claude 4: excelente balance entre confiabilidad, velocidad en modo rápido y proyectos largos de ingeniería.',
    whatItDoesNow: 'Superado por Claude Opus 5.6 (a menor precio: $4/$20 vs $5/$25), GPT-6.3 Astra y Gemini 4 Carbon; en open-weight, DeepSeek V4 Pro y Qwen 4 Max compiten en su rango.',
    contemporaries: 'Compitió contra GPT-5.4 / GPT-5.6 Sol (Jul 2026), DeepSeek V4 y Gemini 3.1 Pro.',
    hallucinationLevel: 'Muy Baja',
    metrics: { logicReasoning: 95, hallucinationControl: 93, codingFullstack: 96, scientificAnalysis: 94, agenticAutonomy: 95 },
    realWorldCapabilities: {
      programming: 'Orquestaba múltiples subagentes en repositorios grandes con auto-verificación de pruebas.',
      scienceAndDocs: 'Auditoría documental empresarial y científica de muy alta consistencia.'
    },
    specs: { context: '1,000,000 tokens', costOrVram: '$5 / $25 por 1M tokens', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-5-0',
    name: 'Claude Opus 5.0 / 5.5 (Serie 5)',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: 'Mid 2026 (Opus 5 / 5.5)',
    phaseDuration: '~6 meses antes de Opus 5.6',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Razonamiento Avanzado',
      supports: ['Texto', 'Imagen', 'PDFs complejos', 'Código agéntico']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Serie previa directa a Opus 5.6.',
      hardware: 'Nube Anthropic / Bedrock / Vertex',
      bestFor: 'Ingeniería compleja, investigación crítica y análisis financiero.'
    },
    skills: ['analytic', 'coding', 'science', 'agents'],
    eraRivalIds: ['gpt-5-family', 'gemini-3-pro', 'deepseek-v4', 'grok-4-7'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra', 'gemini-4-carbon', 'deepseek-v4'],
    inDevelopmentSummary: 'Llevó la serie Opus a precios mucho más accesibles y mayor estabilidad en tareas largas de investigación y código.',
    capabilitySummary: 'Saltó en precisión lógica y control de alucinaciones, abriendo paso a la clase Fable/Mythos 5.2 y Opus 5.6.',
    whatItDoesNow: 'Superado por su sucesor directo Claude Opus 5.6 (Dic 2026) y empatado en varios benchmarks por DeepSeek V4 Pro y Qwen 4 Max.',
    contemporaries: 'Compitió contra GPT-5.6 Sol, Gemini 3.1 Pro, Grok 4.6 y DeepSeek V4.',
    hallucinationLevel: 'Muy Baja',
    metrics: { logicReasoning: 94, hallucinationControl: 92, codingFullstack: 95, scientificAnalysis: 94, agenticAutonomy: 93 },
    realWorldCapabilities: {
      programming: 'Sistemas modulares full-stack con migraciones SQL seguras y alta calidad de código.',
      scienceAndDocs: 'Análisis riguroso de estudios clínicos, laboratorios y balances económicos.'
    },
    specs: { context: '500K – 1M', costOrVram: 'API Anthropic (reemplazado por 5.6)', ecosystem: 'Propietario · Anthropic' }
  },
  {
    id: 'claude-opus-5-6',
    name: 'Claude Opus 5.6 & Sonnet 5.6',
    provider: 'Anthropic',
    family: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Flagship)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-5',
    releaseDate: '21 Dic 2026',
    phaseDuration: 'Fase actual (recién lanzado)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Avanzado (Texto, Visión, Diseño 3D, Código)',
      supports: ['Texto', 'Imagen', 'Diseño 3D/visual', 'PDFs', 'Agentes']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (Flagship)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Cuesta $4/$20 por 1M tokens (menos de 1/3 de Opus 4).',
      hardware: 'Nube Anthropic / Bedrock / Vertex',
      bestFor: 'Máxima calidad de código, diseño visual/3D y mínima alucinación.'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science', 'agents'],
    eraRivalIds: ['gpt-6-3-astra', 'gemini-4-carbon', 'grok-4-7', 'deepseek-v4', 'qwen-4-ecosystem'],
    surpassedByIds: ['gpt-6-3-astra', 'gemini-4-carbon'],
    inDevelopmentSummary: 'Profundidad en programación compleja, trabajo visual/3D y mayor puntaje histórico de Claude (65.2 en Artificial Analysis v5.1.1).',
    capabilitySummary: 'Líder en código mantenible, criterio arquitectónico y honestidad epistémica. Sonnet 5.6 da investigación nivel Opus a $2/$10.',
    whatItDoesNow: 'Frontera actual de Anthropic; compite por el liderazgo absoluto contra GPT-6.3 Astra y Gemini 4 Carbon.',
    contemporaries: 'Compite contra GPT-6.3 Astra, Gemini 4 Carbon, DeepSeek V4 Pro y Qwen 4 Max.',
    hallucinationLevel: 'Muy Baja',
    metrics: { logicReasoning: 97, hallucinationControl: 95, codingFullstack: 98, scientificAnalysis: 96, agenticAutonomy: 96 },
    realWorldCapabilities: {
      programming: 'Frontend pulido, backend modular, alineación estricta de BD en tiempo real y refactor seguro.',
      scienceAndDocs: 'Revisión crítica de papers científicos, informes financieros auditables y protocolos de laboratorio.'
    },
    specs: { context: '1M tokens', costOrVram: '$4 / $20 (Opus) · $2 / $10 (Sonnet)', ecosystem: 'Propietario · Anthropic' }
  },

  // ===================== OPEN SOURCE / CHINA / EUROPA / xAI =====================
  {
    id: 'mistral-7b-llama2',
    name: 'Mistral 7B & Llama 2 70B',
    provider: 'Mistral AI (EU) / Meta (US)',
    family: 'Mistral / Meta',
    logoKey: 'mistral',
    region: 'eu',
    regionLabel: 'Europa / EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Descargable PC)',
    localRunnable: true,
    localNote: 'Mistral 7B corre en casi cualquier PC (4.5 GB Q4)',
    eraId: 'era-1',
    releaseDate: 'Jul – Sep 2023',
    phaseDuration: '~9 meses como base open-source',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: false,
      label: 'Solo Texto',
      supports: ['Texto', 'Código simple']
    },
    pcDownload: {
      available: true,
      params: '7B (Mistral) · 70B (Llama 2)',
      fp16Size: '~14.5 GB (7B) · ~140 GB (70B)',
      compressedQ4Size: '~4.4 GB (7B Q4) · ~40 GB (70B Q4)',
      compressionNote: 'Popularizaron el formato GGUF comprimido (Q4_K_M) en llama.cpp y Ollama.',
      hardware: 'Laptop 8 GB RAM (7B Q4) · Mac/GPU 48 GB (70B Q4)',
      bestFor: 'Referencia histórica del inicio de la IA local en PC.'
    },
    skills: ['local-pc'],
    eraRivalIds: ['gpt-3-5-turbo', 'gpt-4-classic', 'claude-2', 'palm-2-bard'],
    surpassedByIds: ['gemma-4-local', 'qwen-4-ecosystem', 'mistral-large-4-v5', 'llama-4'],
    inDevelopmentSummary: 'Demostraron que modelos pequeños con Grouped-Query Attention podían correr localmente en laptops.',
    capabilitySummary: 'Rápidos y privados en PC en 2023, pero con alta alucinación y lógica básica.',
    whatItDoesNow: 'Superados por modelos locales modernos del mismo tamaño (Gemma 4, Mistral 5 Nano, Qwen4-35B-A3B).',
    contemporaries: 'Alternativa abierta a GPT-3.5 en 2023.',
    hallucinationLevel: 'Alta',
    metrics: { logicReasoning: 40, hallucinationControl: 42, codingFullstack: 38, scientificAnalysis: 39, agenticAutonomy: 25 },
    realWorldCapabilities: {
      programming: 'Autocompletado local básico.',
      scienceAndDocs: 'Clasificación y resumen simple offline.'
    },
    specs: { context: '4K – 32K', costOrVram: 'Gratis · ~4.4 GB (7B Q4)', ecosystem: 'Hugging Face · Ollama' }
  },
  {
    id: 'llama-3-1-405b',
    name: 'Llama 3.1 (8B / 70B / 405B)',
    provider: 'Meta',
    family: 'Meta',
    logoKey: 'meta',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Descargable PC)',
    localRunnable: true,
    localNote: '8B (~5 GB Q4) y 70B (~42 GB Q4) en PC/Mac',
    eraId: 'era-2',
    releaseDate: '23 Jul 2024',
    phaseDuration: '~9 meses estándar abierto occidental',
    status: 'Histórico',
    isReasoning: false,
    modality: {
      isMultimodal: false,
      label: 'Solo Texto (Visión añadida luego en 3.2)',
      supports: ['Texto', 'Código', 'Herramientas']
    },
    pcDownload: {
      available: true,
      params: '8B · 70B · 405B (Denso)',
      fp16Size: '~16 GB (8B) · ~140 GB (70B) · ~810 GB (405B)',
      compressedQ4Size: '~4.9 GB (8B Q4) · ~42 GB (70B Q4) · ~230 GB (405B Q4)',
      compressionNote: 'Al ser denso, el 70B requiere ~42 GB comprimido (Q4); ideal en Mac Studio 64 GB o 2×GPU 24 GB.',
      hardware: 'PC 8 GB (8B) · Mac 64 GB / 2×RTX 4090 (70B) · Servidor (405B)',
      bestFor: 'Fine-tuning empresarial privado y backend on-premise en 2024.'
    },
    skills: ['local-pc', 'coding'],
    eraRivalIds: ['gpt-4o', 'claude-3-5-sonnet', 'gemini-1-5-pro'],
    surpassedByIds: ['llama-4', 'qwen-4-ecosystem', 'deepseek-v4', 'mistral-large-4-v5', 'gemma-4-local'],
    inDevelopmentSummary: 'Primer modelo abierto en alcanzar paridad con GPT-4 clásico y permitir destilación sintética.',
    capabilitySummary: 'Consolidó a Ollama y Hugging Face en producción privada.',
    whatItDoesNow: 'Superado por Llama 4, Qwen4-35B-A3B (más rápido y liviano por ser MoE) y Mistral 5.',
    contemporaries: 'Compitió contra GPT-4o, Claude 3.5 Sonnet y Mistral Large 2.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 66, hallucinationControl: 65, codingFullstack: 66, scientificAnalysis: 65, agenticAutonomy: 52 },
    realWorldCapabilities: {
      programming: 'Sólido para microservicios, SQL y backend privado.',
      scienceAndDocs: 'Base muy usada para fine-tuning médico y legal local.'
    },
    specs: { context: '128K', costOrVram: 'Gratis · 5 GB (8B) / 42 GB (70B Q4)', ecosystem: 'Hugging Face · Meta' }
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1 (671B MoE + Destilados)',
    provider: 'DeepSeek',
    family: 'DeepSeek',
    logoKey: 'deepseek',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Licencia MIT)',
    localRunnable: true,
    localNote: 'Destilados 14B/32B en PC (9–20 GB Q4) · 671B en servidor',
    eraId: 'era-3',
    releaseDate: '20 Ene 2025',
    phaseDuration: '~15 meses referente del shock open-source',
    status: 'Histórico',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Especializado en Razonamiento (Solo Texto y Código)',
      supports: ['Razonamiento paso a paso', 'Matemáticas', 'Código']
    },
    pcDownload: {
      available: true,
      params: '671B MoE (37B activos) · Destilados 7B / 14B / 32B / 70B',
      fp16Size: '~1.3 TB (671B FP16) · ~65 GB (32B FP16)',
      compressedQ4Size: '~380–404 GB (671B Q4) · ~20 GB (32B Q4) · ~9 GB (14B Q4)',
      compressionNote: 'El modelo completo necesita servidor/Mac Ultra 512 GB, pero sus destilados Q4 (9–20 GB) corren en cualquier PC moderna.',
      hardware: 'PC 16–24 GB VRAM (destilados 14B/32B Q4) · Clúster (671B)',
      bestFor: 'Razonamiento matemático, algoritmos y trazas auditables bajo licencia MIT.'
    },
    skills: ['analytic', 'coding', 'science', 'local-pc'],
    eraRivalIds: ['openai-o1', 'openai-o3', 'gemini-2-5-pro', 'claude-3-7-sonnet'],
    surpassedByIds: ['deepseek-v4', 'qwen-4-ecosystem', 'gpt-6-3-astra', 'claude-opus-5-6', 'mistral-large-4-v5'],
    inDevelopmentSummary: 'Razonamiento puro por RL (GRPO) con cadena de pensamiento abierta bajo licencia MIT.',
    capabilitySummary: 'El momento "Sputnik" de 2025: igualó a o1 a ~95% menos costo e impulsó la ola open-weight china.',
    whatItDoesNow: 'Superado por su sucesor DeepSeek V4 / V4.1 Flash y por Qwen4-35B-A3B en PC local.',
    contemporaries: 'Compitió contra OpenAI o1, o3, Gemini 2.5 Pro y Claude 3.7.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 84, hallucinationControl: 72, codingFullstack: 80, scientificAnalysis: 83, agenticAutonomy: 67 },
    realWorldCapabilities: {
      programming: 'Potente en algoritmos, backend y SQL; menor fineza visual en frontend.',
      scienceAndDocs: 'Gran capacidad matemática con trazas lógicas auditables.'
    },
    specs: { context: '128K', costOrVram: '$0.55/$2.19 API · 9–20 GB destilados Q4', ecosystem: 'Hugging Face · MIT' }
  },
  {
    id: 'llama-4',
    name: 'Meta Llama 4 (Scout / Maverick)',
    provider: 'Meta',
    family: 'Meta',
    logoKey: 'meta',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Descargable PC/Servidor)',
    localRunnable: true,
    localNote: 'Scout 109B MoE (17B activos) corre en ~60–65 GB Q4',
    eraId: 'era-4',
    releaseDate: 'Abr 2025 – 2026',
    phaseDuration: '~14 meses en producción abierta',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo (Texto + Imagen)',
      supports: ['Texto', 'Imagen', 'Contexto ultralargo', 'Código']
    },
    pcDownload: {
      available: true,
      params: 'Scout 109B MoE (17B activos) · Maverick 400B MoE (17B activos)',
      fp16Size: '~218 GB (Scout FP16) · ~800 GB (Maverick FP16)',
      compressedQ4Size: '~62 GB (Scout Q4) · ~225 GB (Maverick Q4)',
      compressionNote: 'Gracias a MoE (17B activos), Scout Q4 (~62 GB) genera muy rápido en Mac Studio 96–128 GB o servidor de 2×GPU.',
      hardware: 'Mac Studio 96–128 GB o servidor 80 GB VRAM (Scout Q4)',
      bestFor: 'Despliegue empresarial privado con ventanas de contexto enormes.'
    },
    skills: ['local-pc', 'multimodal', 'coding'],
    eraRivalIds: ['gpt-5-family', 'deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5'],
    surpassedByIds: ['qwen-4-ecosystem', 'deepseek-v4', 'gpt-6-3-astra', 'claude-opus-5-6'],
    inDevelopmentSummary: 'Salto de Meta a MoE multimodal nativo con ventanas de contexto de millones de tokens.',
    capabilitySummary: 'Amplio soporte en ecosistema occidental, aunque Qwen lo superó en descargas de Hugging Face en 2026.',
    whatItDoesNow: 'Muy útil en empresas estadounidenses con políticas estrictas de origen de software; superado en eficiencia local por Qwen4-35B-A3B.',
    contemporaries: 'Compite contra Qwen 4, DeepSeek V4 y Mistral Large 4.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 84, hallucinationControl: 80, codingFullstack: 83, scientificAnalysis: 82, agenticAutonomy: 79 },
    realWorldCapabilities: {
      programming: 'Backends, bases de datos y pipelines de datos en servidores propios.',
      scienceAndDocs: 'Análisis multimodal de documentos internos privados.'
    },
    specs: { context: '1M – 10M (Scout)', costOrVram: 'Gratis · ~62 GB (Scout Q4)', ecosystem: 'Hugging Face · Meta' }
  },
  {
    id: 'deepseek-v4',
    name: 'DeepSeek V4 Pro & V4.1 Flash',
    provider: 'DeepSeek',
    family: 'DeepSeek',
    logoKey: 'deepseek',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight + API ultrabarata',
    localRunnable: true,
    localNote: 'V4.1 Flash (13B activos) en estación 160 GB · API $0.08/1M',
    eraId: 'era-5',
    releaseDate: '24 Abr 2026 (V4) · Nov–Dic 2026 (V4.1 Flash)',
    phaseDuration: 'Fase actual (Frontera Open-Weight)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Razonamiento y Código (1M contexto)',
      supports: ['Texto', 'Código', 'Documentos largos (1M)', 'Visión', 'Agentes']
    },
    pcDownload: {
      available: true,
      params: 'V4.1 Flash: 284B MoE (13B activos) · V4 Pro: 1.6T MoE (49B activos)',
      fp16Size: '~568 GB (Flash FP16) · ~3.2 TB (Pro FP16)',
      compressedQ4Size: '~150–165 GB (Flash Q4) · ~820 GB (Pro Q4)',
      compressionNote: 'V4.1 Flash comprimido Q4 (~160 GB) corre en Mac Studio 192 GB o estación multi-GPU; su API cuesta solo $0.08/$0.33.',
      hardware: 'Estación 192 GB RAM / Servidor GPU (Flash Q4) · API ultraeconómica',
      bestFor: 'Razonamiento y programación de nivel frontera con contexto de 1M tokens a costo mínimo.'
    },
    skills: ['analytic', 'coding', 'science', 'local-pc', 'agents'],
    eraRivalIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'qwen-4-ecosystem'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon'],
    inDevelopmentSummary: 'MoE masivo eficiente (13B activos en Flash, 49B en Pro) con ventana de 1M tokens y agentes de código.',
    capabilitySummary: 'Supera con holgura al OpenAI o3 de 2025 y compite de cerca con los flagships cerrados de fines de 2026 por una fracción del precio.',
    whatItDoesNow: 'Estándar de oro en relación calidad/precio para programación, ciencia y agentes en diciembre 2026.',
    contemporaries: 'Compite hoy contra GPT-6.3 Astra, Claude Opus 5.6, Gemini 4 Neon/Carbon y Qwen 4 Max.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 94, hallucinationControl: 87, codingFullstack: 93, scientificAnalysis: 92, agenticAutonomy: 91 },
    realWorldCapabilities: {
      programming: 'Arquitectura backend, SQL avanzado, sistemas distribuidos y apps web completas.',
      scienceAndDocs: 'Bibliotecas enteras de papers científicos y series económicas de hasta 1M tokens.'
    },
    specs: { context: '1,000,000 tokens', costOrVram: '$0.08/$0.33 API · ~160 GB (Flash Q4)', ecosystem: 'Hugging Face · DeepSeek' }
  },
  {
    id: 'qwen-4-ecosystem',
    name: 'Qwen 4 Max & Qwen4-35B-A3B',
    provider: 'Alibaba Cloud (Qwen)',
    family: 'Qwen',
    logoKey: 'qwen',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight PC (35B-A3B) · Max API',
    localRunnable: true,
    localNote: 'Qwen4-35B-A3B pesa ~20 GB comprimido (Q4): vuela en PC de 24–32 GB',
    eraId: 'era-5',
    releaseDate: '16 Nov 2026 (Max) · 4 Dic 2026 (35B-A3B)',
    phaseDuration: 'Fase actual (#1 en Hugging Face)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal (Familia Qwen-VL / Audio) + Razonamiento',
      supports: ['Texto multilingüe', 'Código', 'Imagen (VL)', 'Agentes']
    },
    pcDownload: {
      available: true,
      params: 'Qwen4-35B-A3B: 35B MoE (solo 3B activos por token)',
      fp16Size: '~70 GB (FP16 sin comprimir)',
      compressedQ4Size: '~20–22 GB (GGUF Q4_K_M) · ~37 GB (Q8_0)',
      compressionNote: '¡Joya para PC! Al activar solo 3B parámetros por token, en Q4 (~20 GB) corre rapidísimo en una RTX 4090/5090 (24 GB) o MacBook Pro 32 GB.',
      hardware: 'PC con GPU 24 GB o Mac 32 GB RAM (Q4)',
      bestFor: 'El mejor modelo descargable en PC personal de 2026 para programar, razonar y analizar documentos en español.'
    },
    skills: ['analytic', 'coding', 'science', 'local-pc', 'agents'],
    eraRivalIds: ['deepseek-v4', 'mistral-large-4-v5', 'llama-4', 'gpt-6-3-astra', 'claude-opus-5-6'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon'],
    inDevelopmentSummary: 'MoE ultra-eficiente (35B totales / 3B activos) que acapara el 69% de los nuevos fine-tunes en Hugging Face.',
    capabilitySummary: 'Líder indiscutible del open-source en PC: supera al mítico OpenAI o3 de 2025 corriendo localmente en tu escritorio sin pagar por token.',
    whatItDoesNow: 'Referente #1 para descargar en PC/estación local y para fine-tuning empresarial.',
    contemporaries: 'Compite contra DeepSeek V4.1, Mistral Large 4/5, Llama 4 y las APIs cerradas de EE.UU.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 93, hallucinationControl: 88, codingFullstack: 93, scientificAnalysis: 91, agenticAutonomy: 90 },
    realWorldCapabilities: {
      programming: 'Backends, bases de datos, frontend responsive y agentes locales sin fuga de código.',
      scienceAndDocs: 'Multilingüe excepcional (español/inglés/chino) para análisis económico y científico offline.'
    },
    specs: { context: '256K – 1M', costOrVram: 'Gratis · ~20 GB comprimido (Q4) / ~70 GB FP16', ecosystem: 'Hugging Face (#1)' }
  },
  {
    id: 'mistral-large-4-v5',
    name: 'Mistral Large 4 & Mistral 5 Nano/Flash',
    provider: 'Mistral AI',
    family: 'Mistral / Meta',
    logoKey: 'mistral',
    region: 'eu',
    regionLabel: 'Europa (Francia)',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Soberanía Europea)',
    localRunnable: true,
    localNote: 'Mistral 5 Nano/Flash en PC (6–18 GB Q4) · Large 4 en servidor',
    eraId: 'era-5',
    releaseDate: '6 Oct 2026 (Large 4) · 17 Dic 2026 (Mistral 5)',
    phaseDuration: 'Fase actual (Campeón Europeo)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + OCR 4.1 y Audio Voxtral 3',
      supports: ['Texto', 'Imagen', 'OCR documental avanzado', 'Audio 53 idiomas', 'Código']
    },
    pcDownload: {
      available: true,
      params: 'Mistral 5 Nano/Flash (compactos) · Large 4 (open-weight servidor)',
      fp16Size: '~16–36 GB (Nano/Flash FP16) · ~240+ GB (Large 4 FP16)',
      compressedQ4Size: '~6–18 GB (Mistral 5 Q4) · ~70–130 GB (Large 4 Q4)',
      compressionNote: 'Mistral 5 Nano/Flash comprimidos Q4 corren en laptops/GPUs de 8–24 GB; Large 4 en servidor corporativo o VPC europea.',
      hardware: 'Laptop/GPU 8–24 GB (Mistral 5) · Servidor GPU (Large 4)',
      bestFor: 'Privacidad europea (RGPD), extracción OCR de documentos económicos/laboratorio y despliegue on-premise.'
    },
    skills: ['coding', 'multimodal', 'science', 'local-pc', 'agents'],
    eraRivalIds: ['qwen-4-ecosystem', 'deepseek-v4', 'llama-4', 'gemma-4-local'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon'],
    inDevelopmentSummary: 'IA soberana europea open-weight acompañada de OCR 4.1 (documentos estructurados) y Voxtral 3 (audio).',
    capabilitySummary: 'Alternativa europea de primer nivel: combina pesos abiertos, cumplimiento legal estricto y precios muy competitivos ($0.70/$2.10).',
    whatItDoesNow: 'Mejor opción open-weight europea para empresas y gobiernos que requieren soberanía de datos.',
    contemporaries: 'Compite contra Qwen 4, DeepSeek V4.1 y Llama 4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 90, hallucinationControl: 88, codingFullstack: 90, scientificAnalysis: 89, agenticAutonomy: 88 },
    realWorldCapabilities: {
      programming: 'Desarrollo full-stack on-premise con datos regulados.',
      scienceAndDocs: 'Brilla extrayendo tablas exactas de PDFs financieros y reportes de laboratorio (con OCR 4.1).'
    },
    specs: { context: '256K', costOrVram: '$0.70/$2.10 API · 6–18 GB (Mistral 5 Q4)', ecosystem: 'Hugging Face · Europa' }
  },
  {
    id: 'grok-4-7',
    name: 'Grok 4.7',
    provider: 'xAI / SpaceXSI',
    family: 'xAI',
    logoKey: 'xai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Solo Nube)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-5',
    releaseDate: '21 Sep 2026',
    phaseDuration: 'Fase actual (~3 meses)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Nativo (Texto, Imagen, Voz 2.0)',
      supports: ['Texto', 'Imagen', 'Voz Speech-to-Speech', 'Datos en tiempo real']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (~1.5T+ escala Colossus)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Solo API comercial.',
      hardware: 'Nube xAI',
      bestFor: 'Análisis con información en tiempo real, voz interactiva y código ágil.'
    },
    skills: ['analytic', 'coding', 'multimodal'],
    eraRivalIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon'],
    inDevelopmentSummary: 'Base model ampliado sobre clúster Colossus con multimodalidad mejorada y Grok Voice 2.0.',
    capabilitySummary: 'Rápido en razonamiento, actualidad y prototipado de software.',
    whatItDoesNow: 'Cuarto gran competidor propietario estadounidense de fines de 2026.',
    contemporaries: 'Compite contra GPT-6.3 Astra, Claude Opus 5.6 y Gemini 4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 93, hallucinationControl: 86, codingFullstack: 92, scientificAnalysis: 90, agenticAutonomy: 90 },
    realWorldCapabilities: {
      programming: 'Prototipado full-stack rápido y depuración interactiva.',
      scienceAndDocs: 'Análisis económico conectado a actualidad y síntesis técnica.'
    },
    specs: { context: '256K+', costOrVram: 'API comercial · xAI', ecosystem: 'Propietario · xAI' }
  },
  {
    id: 'glm-kimi-gemma-local',
    name: 'GLM-5.4 & Kimi K3.1 Pro',
    provider: 'Zhipu AI / Moonshot AI',
    family: 'China Open',
    logoKey: 'kimi',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Hugging Face)',
    localRunnable: true,
    localNote: 'Versiones cuantizadas Q4 en estación/servidor (40–180 GB)',
    eraId: 'era-5',
    releaseDate: 'Oct – Dic 2026',
    phaseDuration: 'Fase actual',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Contexto Largo y Agentes',
      supports: ['Texto largo', 'Código', 'Visión', 'Agentes']
    },
    pcDownload: {
      available: true,
      params: 'MoE grandes (variantes abiertas en Hugging Face)',
      fp16Size: '~140–600 GB según variante',
      compressedQ4Size: '~40–180 GB (Q4_K_M / AWQ)',
      compressionNote: 'Pensados para estaciones de trabajo potentes (64–256 GB RAM) o despliegue en servidor propio.',
      hardware: 'Mac Studio 64–256 GB o servidor GPU',
      bestFor: 'Lectura de expedientes gigantes, agentes de código chinos y alternativas a APIs cerradas.'
    },
    skills: ['coding', 'science', 'local-pc', 'agents'],
    eraRivalIds: ['deepseek-v4', 'qwen-4-ecosystem', 'mistral-large-4-v5', 'llama-4'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4'],
    inDevelopmentSummary: 'Pilares del ecosistema chino en Hugging Face: Kimi K3.1 en contexto/código y GLM-5.4 en agentes.',
    capabilitySummary: 'Superan a los modelos de 2025 (como o3) en contexto largo y agentes a costos mínimos.',
    whatItDoesNow: 'Excelentes alternativas open-weight en producción para equipos que buscan diversidad fuera de EE.UU.',
    contemporaries: 'Compiten con DeepSeek V4.1, Qwen 4 y Mistral Large 4.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 89, hallucinationControl: 85, codingFullstack: 89, scientificAnalysis: 88, agenticAutonomy: 87 },
    realWorldCapabilities: {
      programming: 'Apps web y agentes de código de bajo costo.',
      scienceAndDocs: 'Lectura de informes financieros extensos y expedientes largos.'
    },
    specs: { context: '256K – 1M', costOrVram: 'Pesos abiertos HF · 40–180 GB Q4', ecosystem: 'Hugging Face · China Open' }
  },
  {
    id: 'minimax-m2-7',
    name: 'MiniMax-M2.7 (Highspeed)',
    provider: 'MiniMax',
    family: 'China Open',
    logoKey: 'qwen',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'proprietary',
    licenseLabel: 'API Económica (Generalista Veloz)',
    localRunnable: false,
    localNote: 'API comercial económica ($0.60 / $2.40 por 1M)',
    eraId: 'era-5',
    releaseDate: '2026',
    phaseDuration: 'Fase actual (generalista rápido)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal Veloz (Texto, Audio/Voz, Código)',
      supports: ['Texto (204K)', 'Código rápido', 'Audio/Voz', 'Agentes']
    },
    pcDownload: {
      available: false,
      params: 'MoE optimizado para alta velocidad',
      fp16Size: 'Servicio API (no descarga directa)',
      compressedQ4Size: 'No aplica (API $0.60 / $2.40)',
      compressionNote: 'Pensado como generalista de pago ultrabarato y alta velocidad.',
      hardware: 'Nube MiniMax / OpenRouter',
      bestFor: 'Aplicaciones en tiempo real, chatbots de alto tráfico y código ágil a muy bajo costo.'
    },
    skills: ['coding', 'multimodal', 'agents'],
    eraRivalIds: ['claude-opus-4-6', 'gpt-5-4-thinking', 'deepseek-v4', 'qwen-4-ecosystem'],
    surpassedByIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4'],
    inDevelopmentSummary: 'Modelo chino de alta velocidad con 204K de contexto y salida muy rápida a $0.60/$2.40 por millón de tokens.',
    capabilitySummary: 'Alternativa generalista de pago muy económica que mantiene gran parte de la calidad de modelos flagship de principios de 2026 a una fracción del precio.',
    whatItDoesNow: 'Muy popular en routers API (OpenRouter) para flujos rápidos de producto y agentes económicos.',
    contemporaries: 'Compite contra DeepSeek V4.1 Flash, Qwen 4 Flash, Gemini Helium y GPT-5.4 mini.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 88, hallucinationControl: 84, codingFullstack: 89, scientificAnalysis: 86, agenticAutonomy: 87 },
    realWorldCapabilities: {
      programming: 'Generación muy rápida de frontend, endpoints y automatizaciones económicas.',
      scienceAndDocs: 'Síntesis veloz de reportes extensos de hasta 204K tokens.'
    },
    specs: { context: '204,800 tokens', costOrVram: '$0.60 / $2.40 por 1M tokens', ecosystem: 'API · China' }
  },
  {
    id: 'grok-5-beta',
    name: 'Grok 5 (Beta)',
    provider: 'xAI / SpaceXSI',
    family: 'xAI',
    logoKey: 'xai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Beta Cerrada)',
    localRunnable: false,
    localNote: 'Solo nube (acceso beta por solicitud)',
    eraId: 'era-5',
    releaseDate: '31 Dic 2026 (Beta Cerrada)',
    phaseDuration: 'Recién anunciado (Ene 2027)',
    status: 'Frontera Actual',
    isReasoning: true,
    modality: {
      isMultimodal: true,
      label: 'Multimodal + Razonamiento y Código (Colossus 2)',
      supports: ['Texto', 'Código avanzado', 'Razonamiento', 'Conocimiento profesional']
    },
    pcDownload: {
      available: false,
      params: 'Cerrado (entrenado en Colossus 2)',
      fp16Size: 'No descargable',
      compressedQ4Size: 'No disponible',
      compressionNote: 'Anunciado por Elon Musk el 30 Dic 2026 y publicado en beta cerrada el 31 Dic 2026.',
      hardware: 'Nube xAI / SpaceXSI',
      bestFor: 'Salto gigante sobre Grok 4.7 en código y trabajo intelectual (60 en Artificial Analysis vs 34 de Grok 4.7).'
    },
    skills: ['analytic', 'coding', 'multimodal', 'science', 'agents'],
    eraRivalIds: ['gpt-6-3-astra', 'claude-opus-5-6', 'gemini-4-carbon', 'deepseek-v4', 'qwen-4-ecosystem'],
    surpassedByIds: ['claude-opus-5-6', 'gpt-6-3-astra'],
    inDevelopmentSummary: 'Lanzado en beta cerrada el 31 de diciembre de 2026 tras entrenarse en Colossus 2: dio un salto masivo respecto a Grok 4.7 (60 vs 34 en Artificial Analysis).',
    capabilitySummary: 'Coloca a xAI justo entre GPT-6.3 Astra (61) y Gemini 4 Neon (59), a solo 5 puntos de Claude Opus 5.6 (65.2), aunque aún requiere aprobación beta y no tiene fecha de apertura total.',
    whatItDoesNow: 'Disponible solo para equipos aprobados en beta cerrada; xAI indica "próximamente" para el plan Ultra de $200/mes mientras el público general sigue en Grok 4.7.',
    contemporaries: 'Compite directamente en el cierre 2026 / inicio 2027 contra Claude Opus 5.6, GPT-6.3 Astra y Gemini 4 Carbon/Neon.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 96, hallucinationControl: 91, codingFullstack: 96, scientificAnalysis: 94, agenticAutonomy: 94 },
    realWorldCapabilities: {
      programming: 'Gran salto en ingeniería de software compleja y resolución autónoma de repositorios.',
      scienceAndDocs: 'Análisis técnico y cuantitativo a nivel de frontera estadounidense.'
    },
    specs: { context: '256K+', costOrVram: 'Beta cerrada · Plan Ultra $200/mes próximamente', ecosystem: 'Propietario · xAI' }
  },
  {
    id: 'openai-gpt-oss',
    name: 'OpenAI gpt-oss-120b & gpt-oss-20b',
    provider: 'OpenAI (Open Weight)',
    family: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Source (Apache 2.0 · PC)',
    localRunnable: true,
    localNote: 'gpt-oss-20b (3.6B activos) corre en PC 16 GB · 120b en 1 GPU de 80 GB',
    eraId: 'era-4',
    releaseDate: '5 Ago 2025',
    phaseDuration: 'Activo (estándar abierto de OpenAI)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Especializado en Razonamiento, Código y Agentes (Texto)',
      supports: ['Razonamiento', 'Código', 'Llamada de herramientas', 'Apache 2.0']
    },
    pcDownload: {
      available: true,
      params: '120b: 117B MoE (5.1B activos) · 20b: 21B MoE (3.6B activos)',
      fp16Size: '~234 GB (120b) · ~42 GB (20b)',
      compressedQ4Size: '~65 GB MXFP4 (120b en 1×H100 80 GB) · ~13 GB MXFP4/Q4 (20b en PC 16 GB)',
      compressionNote: 'Post-entrenado nativamente con cuantización MXFP4 de OpenAI bajo licencia permisiva Apache 2.0.',
      hardware: 'Laptop/PC 16 GB RAM (20b) · 1×GPU 80 GB o Mac 96 GB (120b)',
      bestFor: 'Correr razonamiento oficial de OpenAI 100% local en PC sin pagar API y con licencia comercial Apache 2.0.'
    },
    skills: ['analytic', 'coding', 'local-pc', 'agents'],
    eraRivalIds: ['deepseek-r1', 'llama-4', 'qwen-3-coder', 'mistral-large-4-v5'],
    surpassedByIds: ['qwen-4-ecosystem', 'deepseek-v4', 'gpt-6-3-astra', 'claude-opus-5-6'],
    inDevelopmentSummary: 'Histórico regreso de OpenAI a los pesos abiertos (licencia Apache 2.0) con dos modelos MoE de razonamiento optimizados en MXFP4.',
    capabilitySummary: 'gpt-oss-20b entrega razonamiento sorprendente en una PC doméstica de 16 GB; gpt-oss-120b ofrece calidad de producción en una sola GPU de 80 GB.',
    whatItDoesNow: 'Muy usado en Ollama y LM Studio por desarrolladores que quieren pesos abiertos de origen estadounidense con licencia Apache 2.0.',
    contemporaries: 'Compitió contra DeepSeek-R1, Qwen 3, Llama 4 y Mistral en el segmento abierto.',
    hallucinationLevel: 'Baja-Media',
    metrics: { logicReasoning: 88, hallucinationControl: 83, codingFullstack: 87, scientificAnalysis: 86, agenticAutonomy: 86 },
    realWorldCapabilities: {
      programming: 'Generación local de APIs, SQL, scripts y agentes de código offline.',
      scienceAndDocs: 'Razonamiento paso a paso sobre documentos técnicos confidenciales en local.'
    },
    specs: { context: '128K', costOrVram: 'Gratis (Apache 2.0) · ~13 GB (20b) / ~65 GB (120b)', ecosystem: 'Hugging Face · Ollama · LM Studio' }
  },
  {
    id: 'microsoft-phi-4',
    name: 'Microsoft Phi-4 (14B)',
    provider: 'Microsoft Research',
    family: 'Open Source EE.UU.',
    logoKey: 'huggingface',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Source (Licencia MIT · PC)',
    localRunnable: true,
    localNote: 'Corre fluido en laptops sin GPU dedicada (~8.5 GB Q4)',
    eraId: 'era-3',
    releaseDate: 'Dic 2024 – 2026',
    phaseDuration: 'Activo (referente SLM en laptops)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Especializado Compacto (Texto, Matemáticas y Lógica)',
      supports: ['Matemáticas', 'Lógica', 'Código local', 'Licencia MIT']
    },
    pcDownload: {
      available: true,
      params: '14B (Denso compacto)',
      fp16Size: '~28 GB (FP16 sin comprimir)',
      compressedQ4Size: '~8.5 GB (GGUF Q4_K_M) · ~15 GB (Q8_0)',
      compressionNote: 'Entrenado con datos sintéticos de altísima calidad; en Q4 (~8.5 GB) cabe en casi cualquier PC moderna.',
      hardware: 'Laptop 16 GB RAM o GPU de 12 GB (RTX 3060/4070)',
      bestFor: 'Razonamiento lógico y código en laptops modestas sin internet.'
    },
    skills: ['analytic', 'coding', 'local-pc'],
    eraRivalIds: ['gemma-4-local', 'mistral-7b-llama2', 'openai-gpt-oss'],
    surpassedByIds: ['qwen-4-ecosystem', 'gemma-4-local', 'openai-gpt-oss', 'deepseek-v4'],
    inDevelopmentSummary: 'Modelo pequeño (SLM) estadounidense entrenado con currículos sintéticos de alta densidad que rinde por encima de su tamaño en matemáticas y lógica.',
    capabilitySummary: 'Favorito para laptops sin GPU potente: con solo ~8.5 GB comprimido ofrece respuestas limpias y rápidas bajo licencia MIT.',
    whatItDoesNow: 'Estándar clásico en Ollama y LM Studio para equipos con poca VRAM junto a Gemma 4 (4B/12B).',
    contemporaries: 'Compite en PC modesta contra Gemma 4 (12B) y Mistral 5 Nano.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 80, hallucinationControl: 79, codingFullstack: 78, scientificAnalysis: 80, agenticAutonomy: 70 },
    realWorldCapabilities: {
      programming: 'Excelente copiloto offline para Python, SQL y lógica de negocio en laptop.',
      scienceAndDocs: 'Resolución matemática y revisión de apuntes técnicos sin conexión.'
    },
    specs: { context: '16K – 128K', costOrVram: 'Gratis (MIT) · ~8.5 GB comprimido (Q4)', ecosystem: 'Hugging Face · Ollama · LM Studio' }
  },
  {
    id: 'ai2-olmo',
    name: 'AI2 OLMo 2 / OLMo 3 (100% Open Source)',
    provider: 'Allen Institute for AI (AI2)',
    family: 'Open Source EE.UU.',
    logoKey: 'huggingface',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: '100% Open Source (Pesos + Datos + Código)',
    localRunnable: true,
    localNote: '7B (~4.5 GB Q4) · 13B (~8 GB Q4) · 32B (~19 GB Q4)',
    eraId: 'era-4',
    releaseDate: '2025 – 2026',
    phaseDuration: 'Activo (referente transparencia total)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Texto y Ciencia Abierta (Apache 2.0 Total)',
      supports: ['Pesos abiertos', 'Dataset abierto', 'Código de entrenamiento', 'Auditoría científica']
    },
    pcDownload: {
      available: true,
      params: '7B · 13B · 32B (Denso)',
      fp16Size: '~14 GB (7B) · ~26 GB (13B) · ~64 GB (32B)',
      compressedQ4Size: '~4.5 GB (7B Q4) · ~8 GB (13B Q4) · ~19 GB (32B Q4)',
      compressionNote: 'A diferencia de los modelos solo "open-weight", OLMo libera también todo el dataset y recetas de entrenamiento bajo Apache 2.0.',
      hardware: 'Laptop 8–16 GB (7B/13B) · GPU 24 GB (32B Q4)',
      bestFor: 'Universidades, investigación científica reproducible y empresas que exigen transparencia legal total.'
    },
    skills: ['science', 'local-pc', 'analytic'],
    eraRivalIds: ['microsoft-phi-4', 'llama-4', 'gemma-4-local'],
    surpassedByIds: ['qwen-4-ecosystem', 'openai-gpt-oss', 'deepseek-v4'],
    inDevelopmentSummary: 'El referente mundial de verdadera IA Open Source (no solo pesos): incluye corpus de datos, checkpoints intermedios y código Apache 2.0.',
    capabilitySummary: 'Imprescindible en entornos académicos y regulados donde se debe auditar con qué datos exactos fue entrenado el modelo.',
    whatItDoesNow: 'Estándar de transparencia científica en EE.UU. y Europa; corre fácil en Ollama y LM Studio.',
    contemporaries: 'Compite por transparencia total frente a Llama 4, Gemma 4 y Qwen.',
    hallucinationLevel: 'Media',
    metrics: { logicReasoning: 79, hallucinationControl: 80, codingFullstack: 76, scientificAnalysis: 82, agenticAutonomy: 72 },
    realWorldCapabilities: {
      programming: 'Sólido para desarrollo abierto, fine-tuning reproducible y pipelines académicos.',
      scienceAndDocs: 'Ideal para laboratorios que requieren reproducibilidad auditable.'
    },
    specs: { context: '32K – 64K', costOrVram: 'Gratis (Apache 2.0 Total) · 4.5 a 19 GB Q4', ecosystem: 'Hugging Face · Ollama · AI2' }
  },
  {
    id: 'nvidia-nemotron',
    name: 'NVIDIA Nemotron (Nano / Super / Ultra)',
    provider: 'NVIDIA',
    family: 'Open Source EE.UU.',
    logoKey: 'huggingface',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight Empresarial (PC / GPU)',
    localRunnable: true,
    localNote: 'Nano (9B: ~5.5 GB Q4) · Super (49B: ~29 GB Q4) · Ultra (253B)',
    eraId: 'era-4',
    releaseDate: '2025 – 2026',
    phaseDuration: 'Activo (optimizado para GPUs RTX/H100)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Especializado en Razonamiento y Agentes Empresariales',
      supports: ['Razonamiento on/off', 'Agentes', 'Código', 'Optimizado TensorRT/RTX']
    },
    pcDownload: {
      available: true,
      params: 'Nano 9B · Super 49B · Ultra 253B',
      fp16Size: '~18 GB (9B) · ~98 GB (49B) · ~506 GB (253B)',
      compressedQ4Size: '~5.5 GB (Nano Q4) · ~29 GB (Super Q4) · ~140 GB (Ultra Q4)',
      compressionNote: 'Arquitectura podada y destilada por NVIDIA para máxima velocidad tokens/seg en GPUs RTX y servidores.',
      hardware: 'GPU 8 GB (Nano) · GPU 32 GB / Mac 48 GB (Super) · Servidor (Ultra)',
      bestFor: 'Agentes empresariales locales y alto rendimiento en tarjetas gráficas NVIDIA.'
    },
    skills: ['analytic', 'coding', 'local-pc', 'agents'],
    eraRivalIds: ['openai-gpt-oss', 'llama-4', 'qwen-3-coder', 'mistral-large-4-v5'],
    surpassedByIds: ['qwen-4-ecosystem', 'deepseek-v4', 'gpt-6-3-astra'],
    inDevelopmentSummary: 'Familia open-weight de NVIDIA con interruptor de razonamiento (on/off) y destilación orientada a latencia mínima en GPUs.',
    capabilitySummary: 'Gran rendimiento empresarial en agentes y código local, especialmente en hardware NVIDIA RTX/Data Center.',
    whatItDoesNow: 'Muy adoptado en despliegues corporativos on-premise y estaciones de trabajo con GPU NVIDIA.',
    contemporaries: 'Compite contra gpt-oss, Llama 4 y Qwen en despliegue local.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 87, hallucinationControl: 85, codingFullstack: 86, scientificAnalysis: 85, agenticAutonomy: 87 },
    realWorldCapabilities: {
      programming: 'Agentes locales rápidos para código, pruebas y automatización DevOps.',
      scienceAndDocs: 'Análisis técnico privado a alta velocidad en servidores internos.'
    },
    specs: { context: '128K', costOrVram: 'Gratis (Open Weight) · 5.5 a 29 GB Q4', ecosystem: 'Hugging Face · Ollama · NVIDIA NIM' }
  },
  {
    id: 'qwen-3-coder',
    name: 'Qwen3-Coder-30B-A3B & Qwen 3.8',
    provider: 'Alibaba Cloud (Qwen)',
    family: 'Qwen',
    logoKey: 'qwen',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Source (Apache 2.0 · PC)',
    localRunnable: true,
    localNote: '30B MoE (solo 3B activos): ~18 GB Q4, vuela en GPU de 24 GB',
    eraId: 'era-4',
    releaseDate: '2025 – Ago 2026',
    phaseDuration: 'Activo (favorito coding en 1 GPU)',
    status: 'Activo',
    isReasoning: true,
    modality: {
      isMultimodal: false,
      label: 'Especializado en Programación Agéntica (Apache 2.0)',
      supports: ['Código Full-Stack', 'Repositorios largos', 'IDE Local', 'Apache 2.0']
    },
    pcDownload: {
      available: true,
      params: '30B MoE (3B activos) · Qwen 3.8 27B',
      fp16Size: '~60 GB (FP16 sin comprimir)',
      compressedQ4Size: '~18 GB (GGUF Q4_K_M) · ~32 GB (Q8_0)',
      compressionNote: 'Uno de los modelos abiertos chinos más descargados para programar localmente en una sola GPU de 24 GB.',
      hardware: '1×GPU 24 GB (RTX 3090/4090/5090) o Mac 32 GB RAM',
      bestFor: 'Programación local en VS Code / Continue / Cline a máxima velocidad sin pagar suscripciones.'
    },
    skills: ['coding', 'local-pc', 'agents'],
    eraRivalIds: ['openai-gpt-oss', 'deepseek-r1', 'nvidia-nemotron', 'mistral-large-4-v5'],
    surpassedByIds: ['qwen-4-ecosystem', 'deepseek-v4', 'claude-opus-5-6', 'gpt-6-3-astra'],
    inDevelopmentSummary: 'Revolucionó la programación local en 1 GPU doméstica activando solo 3B parámetros por token bajo licencia Apache 2.0.',
    capabilitySummary: 'El precursor directo del fenómeno Qwen4-35B-A3B: entrega velocidad de modelo diminuto con inteligencia de modelo de 30B en código.',
    whatItDoesNow: 'Ampliamente usado en Ollama y LM Studio; evolucionado ahora hacia Qwen4-35B-A3B.',
    contemporaries: 'Compitió contra gpt-oss-20b, DeepSeek-R1 destilados y Mistral.',
    hallucinationLevel: 'Baja',
    metrics: { logicReasoning: 86, hallucinationControl: 84, codingFullstack: 91, scientificAnalysis: 83, agenticAutonomy: 88 },
    realWorldCapabilities: {
      programming: 'Excelente en refactorización, SQL, frontend y backend 100% offline en tu PC.',
      scienceAndDocs: 'Scripts de análisis de datos en Python y notebooks locales.'
    },
    specs: { context: '256K', costOrVram: 'Gratis (Apache 2.0) · ~18 GB comprimido (Q4)', ecosystem: 'Hugging Face · Ollama · LM Studio' }
  }
];
