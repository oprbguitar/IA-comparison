/**
 * Catálogo curado de modelos de IA (2022–2026).
 * Nota metodológica EOS §6:
 * - Fechas, licencias, contexto y estado reflejan hechos públicos observados hasta Dic 2026.
 * - Las métricas (0–100) son índices comparativos editoriales para visualizar evolución relativa entre generaciones.
 */

export const AI_MODELS = [
  // ===================== FASE 1 (2022–2024) =====================
  {
    id: 'gpt-3-5-turbo',
    name: 'GPT-3.5 Turbo (ChatGPT)',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '30 Nov 2022',
    phaseDuration: '~4 meses antes de GPT-4',
    status: 'Retirado',
    isReasoning: false,
    inDevelopmentSummary: 'Ajuste por RLHF sobre GPT-3 que convirtió los LLM en una interfaz conversacional masiva.',
    capabilitySummary: 'El modelo que desató la era moderna de la IA: rápido y fluido en conversación y borradores, pero con alta tasa de alucinación y lógica limitada.',
    contemporaries: 'Inauguró la carrera comercial; Google aún operaba con LaMDA/PaLM y Anthropic preparaba Claude 1.',
    hallucinationLevel: 'Alta',
    metrics: {
      logicReasoning: 42,
      hallucinationControl: 38,
      codingFullstack: 44,
      scientificAnalysis: 40,
      agenticAutonomy: 24
    },
    realWorldCapabilities: {
      programming: 'Generaba fragmentos de HTML/JS/Python y explicaba sintaxis, pero rompía proyectos multi-archivo.',
      scienceAndDocs: 'Resúmenes breves; inventaba citas y fallaba frecuentemente en cálculos o datos de laboratorio.'
    },
    specs: {
      context: '4K → 16K',
      costOrVram: '$0.50 – $2 por 1M tokens',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'gpt-4-classic',
    name: 'GPT-4 (Clásico)',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (API / ChatGPT)',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '14 Mar 2023',
    phaseDuration: '~14 meses como rey indiscutido',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Primer gran salto en seguimiento de instrucciones complejas y visión experimental; aún sin cadena de pensamiento interna entrenada.',
    capabilitySummary: 'Marcó el estándar mundial de 2023 en redacción, código y síntesis. Muy superior a GPT-3.5, pero propenso a inventar librerías o citas si no tenía búsqueda.',
    contemporaries: 'Competía contra Claude 2, Google PaLM 2 / Bard y los primeros modelos abiertos (Llama 2 70B). Los modelos chinos (Qwen 1, ChatGLM) estaban aún ~1 año por detrás.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 62,
      hallucinationControl: 58,
      codingFullstack: 60,
      scientificAnalysis: 61,
      agenticAutonomy: 42
    },
    realWorldCapabilities: {
      programming: 'Creaba scripts, componentes sueltos y esquemas SQL básicos, pero fallaba al coordinar frontend + backend + BD en tiempo real sin intervención constante.',
      scienceAndDocs: 'Resumía artículos científicos y reportes económicos cortos, pero requería verificación manual de fórmulas y cifras.'
    },
    specs: {
      context: '8K → 128K (Turbo)',
      costOrVram: '$30 / $60 por 1M tokens (lanzamiento)',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'claude-2',
    name: 'Claude 2 / 2.1',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '11 Jul 2023',
    phaseDuration: '~8 meses hasta Claude 3',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Constitutional AI enfocada en reducir toxicidad y alucinaciones en lectura de documentos largos (100K–200K tokens).',
    capabilitySummary: 'Gran lector de PDFs y contratos para su época, con tono más natural y honesto cuando no sabía algo, aunque inferior a GPT-4 en lógica matemática y código difícil.',
    contemporaries: 'Principal rival occidental de GPT-4 junto con Bard (PaLM 2). Superaba ampliamente a Llama 2 en lectura de contexto largo.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 54,
      hallucinationControl: 64,
      codingFullstack: 53,
      scientificAnalysis: 62,
      agenticAutonomy: 36
    },
    realWorldCapabilities: {
      programming: 'Bueno para explicar código y generar módulos individuales; limitado en arquitecturas full-stack con estado en tiempo real.',
      scienceAndDocs: 'Destacó analizando informes económicos y papers largos gracias a su ventana de 200K en Claude 2.1.'
    },
    specs: {
      context: '100K → 200K',
      costOrVram: '$8 / $24 por 1M tokens',
      ecosystem: 'Propietario · Anthropic'
    }
  },
  {
    id: 'gemini-1-0',
    name: 'Gemini 1.0 Pro / Ultra',
    provider: 'Google DeepMind',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-1',
    releaseDate: '6 Dic 2023',
    phaseDuration: '~3 meses antes del salto a Gemini 1.5',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Arquitectura multimodal nativa desde el preentrenamiento (texto, imagen, audio y video) reemplazando a PaLM 2 / Bard.',
    capabilitySummary: 'Puso a Google de vuelta en la carrera de frontera con gran velocidad e integración con Workspace, aunque su versión 1.0 aún era inconsistente en código complejo.',
    contemporaries: 'Competía directo contra GPT-4 Turbo y Claude 2.1; superaba a Llama 2 y Mistral 7B en multimodalidad.',
    hallucinationLevel: 'Media-Alta',
    metrics: {
      logicReasoning: 58,
      hallucinationControl: 55,
      codingFullstack: 56,
      scientificAnalysis: 60,
      agenticAutonomy: 40
    },
    realWorldCapabilities: {
      programming: 'Útil para prototipos web sencillos y consultas SQL; requería corrección en lógica backend compleja.',
      scienceAndDocs: 'Capaz de leer gráficos e imágenes de laboratorio básicas junto con texto.'
    },
    specs: {
      context: '32K',
      costOrVram: 'Integrado en Vertex AI / AI Studio',
      ecosystem: 'Propietario · Google'
    }
  },
  {
    id: 'mistral-7b-llama2',
    name: 'Mistral 7B & Llama 2 70B',
    provider: 'Mistral AI (EU) / Meta (US)',
    logoKey: 'mistral',
    region: 'eu',
    regionLabel: 'Europa / EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Apache 2.0 / Llama)',
    localRunnable: true,
    localNote: 'Local en GPU de 8 GB (Mistral 7B)',
    eraId: 'era-1',
    releaseDate: 'Jul – Sep 2023',
    phaseDuration: '~9 meses como base open-source',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Demostraron que pesos abiertos pequeños (7B con Grouped-Query Attention) podían superar a modelos mucho más grandes en laptops y servidores locales.',
    capabilitySummary: 'Chispa inicial de la comunidad en Hugging Face y Ollama. Muy rápidos y privados en local, pero con alta tasa de alucinación y lógica limitada.',
    contemporaries: 'Eran la alternativa abierta frente a GPT-3.5; todavía muy lejos de GPT-4. En China recién despegaban Qwen-7B y Baichuan.',
    hallucinationLevel: 'Alta',
    metrics: {
      logicReasoning: 40,
      hallucinationControl: 42,
      codingFullstack: 38,
      scientificAnalysis: 39,
      agenticAutonomy: 25
    },
    realWorldCapabilities: {
      programming: 'Autocompletado local y funciones pequeñas; incapaz de armar una app full-stack completa por sí solo.',
      scienceAndDocs: 'Clasificación y resumen básico de textos locales sin enviar datos a la nube.'
    },
    specs: {
      context: '4K – 32K',
      costOrVram: 'Gratis · ~6 GB VRAM (Q4)',
      ecosystem: 'Hugging Face · Ollama'
    }
  },

  // ===================== FASE 2 (2024) =====================
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '4 Mar 2024',
    phaseDuration: '~3.5 meses hasta Claude 3.5 Sonnet',
    status: 'Retirado',
    isReasoning: false,
    inDevelopmentSummary: 'Primer modelo de la familia Opus: inauguró la escala Haiku / Sonnet / Opus y superó por primera vez a GPT-4 clásico en evaluación humana.',
    capabilitySummary: 'Brilló por su profundidad de escritura, comprensión matizada y análisis de documentos largos con menos alucinaciones que GPT-4, aunque lento y costoso ($15/$75).',
    contemporaries: 'Destronó a GPT-4 Turbo en primavera 2024 y compitió contra Gemini 1.5 Pro; muy por delante de Llama 2 y Mistral en ese trimestre.',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 71,
      hallucinationControl: 74,
      codingFullstack: 71,
      scientificAnalysis: 73,
      agenticAutonomy: 56
    },
    realWorldCapabilities: {
      programming: 'Generaba arquitectura limpia y explicaba código complejo, aunque luego 3.5 Sonnet lo superó en velocidad y precisión de código.',
      scienceAndDocs: 'Gran lector de papers científicos, literatura y reportes económicos con tono riguroso.'
    },
    specs: {
      context: '200K',
      costOrVram: '$15 / $75 por 1M tokens',
      ecosystem: 'Propietario · Anthropic'
    }
  },
  {
    id: 'claude-3-5-sonnet',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '20 Jun 2024',
    phaseDuration: '~8 meses como rey de programación',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Salto masivo en ingeniería de software, Artifacts interactivos y luego "Computer Use" (control de interfaz).',
    capabilitySummary: 'El primer modelo que los programadores adoptaron masivamente para escribir apps enteras con código limpio, diseño cuidado y menos alucinaciones de APIs.',
    contemporaries: 'Superó a GPT-4o en código real; competía con Gemini 1.5 Pro y el recién salido Llama 3.1 405B. Modelos chinos (Qwen 2, DeepSeek-V2) destacaban en precio pero no en calidad frontend.',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 74,
      hallucinationControl: 76,
      codingFullstack: 80,
      scientificAnalysis: 74,
      agenticAutonomy: 68
    },
    realWorldCapabilities: {
      programming: 'Construía landings modernas, APIs REST y esquemas SQL limpios; con ayuda de IDE agéntico armaba proyectos multi-archivo.',
      scienceAndDocs: 'Excelente síntesis de papers, tablas económicas y documentación técnica extensa.'
    },
    specs: {
      context: '200K',
      costOrVram: '$3 / $15 por 1M tokens',
      ecosystem: 'Propietario · Anthropic'
    }
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o (Omni)',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '13 May 2024',
    phaseDuration: '~14 meses como modelo por defecto de ChatGPT',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Unificación nativa de texto, voz y visión a baja latencia y mitad de precio que GPT-4 Turbo.',
    capabilitySummary: 'Versátil, veloz y excelente para conversación multimodal, análisis visual y tareas cotidianas, aunque en lógica profunda era superado luego por los modelos de razonamiento.',
    contemporaries: 'Rival directo de Claude 3.5 Sonnet y Gemini 1.5 Pro; aventajaba en voz y multimodalidad a Llama 3.1 y Mistral Large 2.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 71,
      hallucinationControl: 69,
      codingFullstack: 74,
      scientificAnalysis: 72,
      agenticAutonomy: 62
    },
    realWorldCapabilities: {
      programming: 'Buen desarrollador generalista (frontend, backend y SQL); tendía a simplificar de más en sistemas de alta concurrencia.',
      scienceAndDocs: 'Interpretaba gráficos, fotos de pizarras y hojas de cálculo económicas con rapidez.'
    },
    specs: {
      context: '128K',
      costOrVram: '$2.50 / $10 por 1M tokens',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google DeepMind',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-2',
    releaseDate: '15 Feb 2024',
    phaseDuration: '~10 meses líder en contexto masivo',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Arquitectura Mixture-of-Experts (MoE) capaz de ingerir hasta 2 millones de tokens (horas de video, libros o repositorios completos).',
    capabilitySummary: 'Revolucionó el análisis masivo de documentos, bases de código completas y videos largos sin necesidad de fragmentar todo con RAG básico.',
    contemporaries: 'Único modelo en 2024 con ventana de 2M tokens frente a los 128K–200K de GPT-4o y Claude 3.5.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 70,
      hallucinationControl: 71,
      codingFullstack: 70,
      scientificAnalysis: 77,
      agenticAutonomy: 58
    },
    realWorldCapabilities: {
      programming: 'Leía repositorios enteros para auditar dependencias y alinear modelos de datos.',
      scienceAndDocs: 'Sobresaliente para cruzar decenas de papers científicos o balances económicos completos en una sola consulta.'
    },
    specs: {
      context: '2,000,000 tokens',
      costOrVram: '$1.25 / $5 por 1M tokens',
      ecosystem: 'Propietario · Google AI Studio'
    }
  },
  {
    id: 'llama-3-1-405b',
    name: 'Llama 3.1 (8B / 70B / 405B)',
    provider: 'Meta',
    logoKey: 'meta',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Llama 3.1)',
    localRunnable: true,
    localNote: '8B/70B en local · 405B en servidor GPU',
    eraId: 'era-2',
    releaseDate: '23 Jul 2024',
    phaseDuration: '~9 meses como estándar open-source occidental',
    status: 'Histórico',
    isReasoning: false,
    inDevelopmentSummary: 'Primer modelo open-weight en alcanzar la paridad con GPT-4 clásico y habilitar destilación legal de datos sintéticos.',
    capabilitySummary: 'Consolidó a Hugging Face y Ollama como plataforma seria para empresas que no podían enviar datos a la nube.',
    contemporaries: 'Competía con Mistral Large 2 (Europa), Qwen 2 72B (China) y acortaba distancia con GPT-4o.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 66,
      hallucinationControl: 65,
      codingFullstack: 66,
      scientificAnalysis: 65,
      agenticAutonomy: 52
    },
    realWorldCapabilities: {
      programming: 'Sólido para microservicios, SQL y backend en entornos privados; menor fineza visual en frontend que Claude 3.5.',
      scienceAndDocs: 'Base favorita para fine-tuning médico, legal y financiero on-premise.'
    },
    specs: {
      context: '128K',
      costOrVram: 'Pesos abiertos · 6–48 GB VRAM (8B–70B)',
      ecosystem: 'Hugging Face · Meta'
    }
  },

  // ===================== FASE 3 (2024–2025): RAZONAMIENTO =====================
  {
    id: 'openai-o1',
    name: 'OpenAI o1',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-3',
    releaseDate: '12 Sep 2024 (Preview) / 5 Dic 2024 (GA)',
    phaseDuration: '~7 meses antes de ser superado por o3',
    status: 'Retirado',
    isReasoning: true,
    inDevelopmentSummary: 'Inauguró el paradigma de Aprendizaje por Refuerzo para razonamiento paso a paso (Test-Time Compute).',
    capabilitySummary: 'Dio un salto histórico en matemáticas de olimpiada, física, lógica formal y depuración algorítmica compleja.',
    contemporaries: 'Nació sin rival directo en septiembre 2024; cuatro meses después recibió el golpe de DeepSeek-R1 (China).',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 83,
      hallucinationControl: 76,
      codingFullstack: 78,
      scientificAnalysis: 84,
      agenticAutonomy: 64
    },
    realWorldCapabilities: {
      programming: 'Resolvía bugs complejos de concurrencia y diseño de algoritmos, aunque era lento y costoso para iteración frontend rápida.',
      scienceAndDocs: 'Fuerte en análisis cuantitativo, estadística avanzada y validación de hipótesis científicas.'
    },
    specs: {
      context: '200K',
      costOrVram: '$15 / $60 por 1M tokens',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1 (671B MoE)',
    provider: 'DeepSeek',
    logoKey: 'deepseek',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Licencia MIT)',
    localRunnable: true,
    localNote: 'Destilados 7B–70B en local · 671B en clúster',
    eraId: 'era-3',
    releaseDate: '20 Ene 2025',
    phaseDuration: '~15 meses como referente del shock open-source',
    status: 'Histórico',
    isReasoning: true,
    inDevelopmentSummary: 'Razonamiento puro mediante RL (GRPO) con cadena de pensamiento visible y licencia MIT totalmente abierta.',
    capabilitySummary: 'El momento "Sputnik" de la IA: igualó a OpenAI o1 a ~95% menos costo en API y demostró que China había alcanzado la frontera del razonamiento abierto.',
    contemporaries: 'Compitió de tú a tú con OpenAI o1, o3-mini y luego o3; superó a Llama 3.1 y Mistral en matemáticas y lógica.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 84,
      hallucinationControl: 72,
      codingFullstack: 80,
      scientificAnalysis: 83,
      agenticAutonomy: 67
    },
    realWorldCapabilities: {
      programming: 'Muy potente en algoritmos, backend, SQL y arquitectura de datos; en frontend requería más dirección estética que Claude.',
      scienceAndDocs: 'Gran capacidad matemática y de análisis de papers; sus trazas de pensamiento permitían auditar cada paso lógico.'
    },
    specs: {
      context: '128K',
      costOrVram: '$0.55 / $2.19 por 1M · MIT en HF',
      ecosystem: 'Hugging Face · DeepSeek'
    }
  },
  {
    id: 'openai-o3',
    name: 'OpenAI o3',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube (Retirado en 2026)',
    eraId: 'era-3',
    releaseDate: '16 Abr 2025',
    phaseDuration: '~16 meses (retirado de ChatGPT Ago 2026 · API Dic 2026)',
    status: 'Retirado',
    isReasoning: true,
    isFeaturedO3: true,
    inDevelopmentSummary: 'Primer modelo de razonamiento que integró uso agéntico de herramientas *dentro* de su cadena de pensamiento (búsqueda web, Python, análisis visual de imágenes).',
    capabilitySummary: 'Referente legendario de 2025: combinó pensamiento profundo con ejecución de código y zoom visual. Su gran talón de Aquiles inicial fue que a veces "sobre-pensaba" o alucinaba afirmaciones con demasiada confianza.',
    contemporaries: 'En abril 2025 compitió contra DeepSeek-R1 (MIT), Gemini 2.5 Pro, Claude 3.7 Sonnet y Qwen 3. En ese momento o3 lideraba en razonamiento agéntico complejo; hoy (Dic 2026) modelos open-source locales como Qwen4-35B-A3B y DeepSeek V4.1 lo igualan o superan a una fracción mínima del costo.',
    hallucinationLevel: 'Media',
    metrics: {
      logicReasoning: 89,
      hallucinationControl: 73,
      codingFullstack: 86,
      scientificAnalysis: 89,
      agenticAutonomy: 84
    },
    realWorldCapabilities: {
      programming: 'Diseñaba bases de datos relacionales, migraciones, APIs y lógica de alta concurrencia con excelente rigor; excelente depurador de sistemas complejos.',
      scienceAndDocs: 'Analizaba datasets de laboratorio ejecutando Python internamente, cruzando tablas económicas y leyendo gráficos científicos con alta precisión.'
    },
    specs: {
      context: '200K',
      costOrVram: '$10 / $40 (luego $2/$8) · Retirado Dic 2026',
      ecosystem: 'Propietario · OpenAI (reemplazado por GPT-5.6 / 6.3)'
    }
  },
  {
    id: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro',
    provider: 'Google DeepMind',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-3',
    releaseDate: '25 Mar 2025',
    phaseDuration: '~8 meses antes de Gemini 3',
    status: 'Histórico',
    isReasoning: true,
    inDevelopmentSummary: 'Primer modelo "Thinking" insignia de Google que combinó razonamiento profundo con ventana de 1M tokens y multimodalidad nativa.',
    capabilitySummary: 'Lideró tablas globales en primavera 2025 gracias a su equilibrio entre razonamiento, programación web y lectura de repositorios completos.',
    contemporaries: 'Rival directo de OpenAI o3, Claude 3.7 Sonnet y DeepSeek-R1; imbatible en 2025 al analizar videos y documentos gigantes.',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 87,
      hallucinationControl: 80,
      codingFullstack: 86,
      scientificAnalysis: 88,
      agenticAutonomy: 80
    },
    realWorldCapabilities: {
      programming: 'Construía aplicaciones web completas (frontend + backend + SQL) analizando toda la base de código en un solo prompt.',
      scienceAndDocs: 'Leía decenas de estudios de laboratorio, PDFs con tablas complejas y grabaciones científicas.'
    },
    specs: {
      context: '1,000,000 tokens',
      costOrVram: '$1.25 / $10 por 1M tokens',
      ecosystem: 'Propietario · Google DeepMind'
    }
  },

  {
    id: 'claude-3-7-sonnet',
    name: 'Claude 3.7 Sonnet (Thinking)',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-3',
    releaseDate: '24 Feb 2025',
    phaseDuration: '~3 meses antes de Claude 4',
    status: 'Histórico',
    isReasoning: true,
    inDevelopmentSummary: 'Primer modelo híbrido de Anthropic: alternaba respuesta instantánea y "Extended Thinking" visible en un solo modelo, acompañado de Claude Code.',
    capabilitySummary: 'Llevó la programación agéntica en terminal a otro nivel y compitió codo a codo con DeepSeek-R1 y OpenAI o3-mini/o3.',
    contemporaries: 'Rival directo de OpenAI o3, DeepSeek-R1 y Gemini 2.5 Pro durante la explosión del razonamiento de principios de 2025.',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 84,
      hallucinationControl: 80,
      codingFullstack: 88,
      scientificAnalysis: 83,
      agenticAutonomy: 83
    },
    realWorldCapabilities: {
      programming: 'Excelente en refactorización multi-archivo, frontend responsive y ejecución de pruebas desde terminal.',
      scienceAndDocs: 'Muy claro exponiendo paso a paso su análisis de informes técnicos y financieros.'
    },
    specs: {
      context: '200K',
      costOrVram: '$3 / $15 por 1M tokens',
      ecosystem: 'Propietario · Anthropic'
    }
  },
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4 & Sonnet 4',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '22 May 2025',
    phaseDuration: '~11 meses (deprecado Abr 2026 hacia serie 5)',
    status: 'Histórico',
    isReasoning: true,
    inDevelopmentSummary: 'Razonamiento extendido con uso paralelo de herramientas y memoria de trabajo prolongada para sesiones largas de ingeniería.',
    capabilitySummary: 'Consolidó a la familia Opus como referente en programación autónoma sostenida durante horas y auditoría de documentos críticos.',
    contemporaries: 'Compitió contra OpenAI o3, GPT-5 (Ago 2025), Gemini 2.5/3 Pro y DeepSeek V4.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 91,
      hallucinationControl: 88,
      codingFullstack: 93,
      scientificAnalysis: 90,
      agenticAutonomy: 91
    },
    realWorldCapabilities: {
      programming: 'Construía aplicaciones full-stack completas con backend, SQL y pruebas unitarias con mínima supervisión.',
      scienceAndDocs: 'Muy fiable para revisión científica y económica sin inventar citas ni cifras.'
    },
    specs: {
      context: '200K',
      costOrVram: '$15 / $75 (Opus 4) · $3 / $15 (Sonnet 4)',
      ecosystem: 'Propietario · Anthropic'
    }
  },

  // ===================== FASE 4 (2025–2026): AGENTES Y CONVERGENCIA =====================
  {
    id: 'gpt-5-family',
    name: 'GPT-5 → GPT-5.6 (Sol / Terra)',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-4',
    releaseDate: '7 Ago 2025 (GPT-5) · 9 Jul 2026 (5.6)',
    phaseDuration: '~14 meses de transición hacia GPT-6',
    status: 'Activo (legado reciente)',
    isReasoning: true,
    inDevelopmentSummary: 'Unificó la línea GPT con la línea o3 mediante esfuerzo de razonamiento ajustable (`reasoning.effort`) y flujos agénticos persistentes.',
    capabilitySummary: 'Redujo drásticamente las alucinaciones respecto a o3 y llevó la ingeniería de software autónoma a nivel de producción empresarial.',
    contemporaries: 'Compitió con Claude 4 / 5.5, Gemini 3 / 3.1 Pro y el avance acelerado de DeepSeek V4 y Qwen 3.5.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 92,
      hallucinationControl: 86,
      codingFullstack: 92,
      scientificAnalysis: 91,
      agenticAutonomy: 90
    },
    realWorldCapabilities: {
      programming: 'Generaba plataformas full-stack con autenticación, bases de datos en tiempo real, pruebas automatizadas y despliegues reproducibles.',
      scienceAndDocs: 'Auditoría económica multi-fuente y análisis de protocolos experimentales con citas verificables.'
    },
    specs: {
      context: '400K',
      costOrVram: '$4 / $20 por 1M (GPT-5.6 Sol)',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'llama-4',
    name: 'Meta Llama 4 (Scout / Maverick)',
    provider: 'Meta',
    logoKey: 'meta',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Llama 4)',
    localRunnable: true,
    localNote: 'Local en GPU/Mac 32–64 GB (cuantizado)',
    eraId: 'era-4',
    releaseDate: 'Abr 2025 – 2026',
    phaseDuration: '~14 meses en producción open-weight',
    status: 'Activo',
    isReasoning: true,
    inDevelopmentSummary: 'Salto de Meta a arquitectura Mixture-of-Experts (MoE) multimodal nativa con ventanas de contexto ultralargas.',
    capabilitySummary: 'Amplio ecosistema de herramientas y despliegue empresarial en EE.UU., aunque en 2026 fue superado en descargas de Hugging Face por la familia china Qwen.',
    contemporaries: 'Compitió con Qwen 3.5/4, DeepSeek V4 y Mistral Large 4 en el terreno de pesos abiertos.',
    hallucinationLevel: 'Baja-Media',
    metrics: {
      logicReasoning: 84,
      hallucinationControl: 80,
      codingFullstack: 83,
      scientificAnalysis: 82,
      agenticAutonomy: 79
    },
    realWorldCapabilities: {
      programming: 'Apto para backends, bases de datos y pipelines de datos privados en servidores de la empresa.',
      scienceAndDocs: 'Bueno para análisis multimodal de documentos internos donde la privacidad exige ejecución propia.'
    },
    specs: {
      context: 'Hasta 1M–10M (Scout)',
      costOrVram: 'Pesos abiertos · MoE eficiente',
      ecosystem: 'Hugging Face · Meta'
    }
  },
  {
    id: 'deepseek-v4',
    name: 'DeepSeek V4 Pro & V4.1 Flash',
    provider: 'DeepSeek',
    logoKey: 'deepseek',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight / API ultrabarata',
    localRunnable: true,
    localNote: 'V4.1 Flash (13B activos) en estación local / servidor',
    eraId: 'era-4',
    releaseDate: '24 Abr 2026 (V4) · Nov–Dic 2026 (V4.1 Flash)',
    phaseDuration: '~8 meses y en evolución activa',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'MoE masivo (1.6T totales / 49B activos en Pro; 284B / 13B activos en V4.1 Flash) con contexto de 1M tokens y agentes de código.',
    capabilitySummary: 'Demuestra el dominio en costo-eficiencia de China: V4.1 Flash ofrece ventana de 1M tokens y nivel superior a OpenAI o3 a solo ~$0.08/$0.33 por millón de tokens.',
    contemporaries: 'Compite directamente contra GPT-6.3 Astra, Claude Opus 5.6, Gemini 4 Neon y Qwen 4 Max, superando ampliamente al o3 de 2025.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 94,
      hallucinationControl: 87,
      codingFullstack: 93,
      scientificAnalysis: 92,
      agenticAutonomy: 91
    },
    realWorldCapabilities: {
      programming: 'Excelente en arquitectura backend, optimización SQL, sistemas distribuidos y apps web completas con agentes tipo CLI/IDE.',
      scienceAndDocs: 'Procesa bibliotecas enteras de papers científicos y series económicas de hasta 1M tokens con rigor matemático.'
    },
    specs: {
      context: '1,000,000 tokens',
      costOrVram: '$0.08 / $0.33 por 1M (V4.1 Flash)',
      ecosystem: 'Hugging Face · DeepSeek API'
    }
  },

  // ===================== FASE 5 (SEP–DIC 2026): FRONTERA ACTUAL =====================
  {
    id: 'gpt-6-3-astra',
    name: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    logoKey: 'openai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Flagship)',
    localRunnable: false,
    localNote: 'Solo nube (Responses & Agents API)',
    eraId: 'era-5',
    releaseDate: 'Dic 2026',
    phaseDuration: 'Fase actual (lanzamiento reciente)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Modelo insignia de OpenAI para razonamiento complejo, programación autónoma de horizonte largo y orquestación multi-agente.',
    capabilitySummary: 'El sucesor directo de la herencia o3 + GPT-5.6: razona con esfuerzo adaptable, verifica código en sandbox y mantiene coherencia arquitectónica en proyectos enormes.',
    contemporaries: 'Duelo directo en la cima contra Claude Opus 5.6 (Anthropic), Gemini 4 Carbon (Google), Grok 4.7 (xAI) y los gigantes chinos Qwen 4 Max y DeepSeek V4 Pro.',
    hallucinationLevel: 'Muy Baja',
    metrics: {
      logicReasoning: 98,
      hallucinationControl: 93,
      codingFullstack: 97,
      scientificAnalysis: 96,
      agenticAutonomy: 97
    },
    realWorldCapabilities: {
      programming: 'Diseña y construye sistemas completos: landing profesional responsive, backend escalable, BD en tiempo real, colas, caché y pruebas de carga para miles de usuarios.',
      scienceAndDocs: 'Análisis científico de frontera, modelado económico avanzado y verificación paso a paso de resultados de laboratorio.'
    },
    specs: {
      context: '1M+ tokens',
      costOrVram: 'Tier Flagship · OpenAI API',
      ecosystem: 'Propietario · OpenAI'
    }
  },
  {
    id: 'claude-opus-5-6',
    name: 'Claude Opus 5.6 & Sonnet 5.6',
    provider: 'Anthropic',
    logoKey: 'anthropic',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (Flagship)',
    localRunnable: false,
    localNote: 'Solo nube (API / Bedrock / Vertex)',
    eraId: 'era-5',
    releaseDate: '21 Dic 2026',
    phaseDuration: 'Fase actual (recién lanzado)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Profundidad excepcional en ingeniería de software compleja, diseño 3D/visual y análisis crítico con el menor precio de la historia de Opus ($4/$20).',
    capabilitySummary: 'Líder en calidad de código mantenible, criterio arquitectónico y honestidad epistémica (muy baja alucinación). Sonnet 5.6 ofrece investigación nivel Opus a velocidad diaria.',
    contemporaries: 'Rival principal de GPT-6.3 Astra y Gemini 4 Carbon; frente a open-source compite contra DeepSeek V4 Pro, Qwen 4 Max y Mistral Large 4.',
    hallucinationLevel: 'Muy Baja',
    metrics: {
      logicReasoning: 97,
      hallucinationControl: 95,
      codingFullstack: 98,
      scientificAnalysis: 96,
      agenticAutonomy: 96
    },
    realWorldCapabilities: {
      programming: 'Referente en arquitectura limpia: frontend pulido, backend modular, alineación estricta de esquemas de BD en tiempo real y refactorización segura.',
      scienceAndDocs: 'Excepcional en revisión crítica de papers científicos, informes financieros auditables y protocolos clínicos o de laboratorio sin inventar fuentes.'
    },
    specs: {
      context: '1M tokens',
      costOrVram: '$4 / $20 (Opus 5.6) · $2 / $10 (Sonnet 5.6)',
      ecosystem: 'Propietario · Anthropic'
    }
  },
  {
    id: 'gemini-4-carbon',
    name: 'Gemini 4 Carbon / Neon / Helium',
    provider: 'Google DeepMind',
    logoKey: 'google',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario (3 niveles)',
    localRunnable: false,
    localNote: 'Nube (Gemma 4 es su contraparte open-weight local)',
    eraId: 'era-5',
    releaseDate: 'Nov – 18 Dic 2026',
    phaseDuration: 'Fase actual (en despliegue)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Familia escalonada: Helium (ultrarrápido y económico), Neon (equilibrio diario) y Carbon (problemas más duros de código, ciencia y horizonte largo).',
    capabilitySummary: 'Combina multimodalidad nativa (audio, video, imagen, código), herramienta de recuperación inteligente y Deep Research masivo para investigación científica y desarrollo.',
    contemporaries: 'Compite codo a codo con GPT-6.3 Astra y Claude Opus 5.6 en el top global, y con DeepSeek V4.1 Flash / Qwen 4 en velocidad-precio vía Helium.',
    hallucinationLevel: 'Muy Baja',
    metrics: {
      logicReasoning: 97,
      hallucinationControl: 93,
      codingFullstack: 96,
      scientificAnalysis: 98,
      agenticAutonomy: 95
    },
    realWorldCapabilities: {
      programming: 'Full-stack end-to-end con integración nativa de bases de datos en tiempo real, análisis de repositorios masivos y generación visual/multimedia.',
      scienceAndDocs: 'Sobresaliente en literatura científica, análisis de laboratorios con imágenes/gráficos de alta densidad y síntesis macroeconómica.'
    },
    specs: {
      context: '2M+ tokens',
      costOrVram: 'Helium (bajo costo) · Neon (Pro) · Carbon (Ultra)',
      ecosystem: 'Propietario · Google DeepMind'
    }
  },
  {
    id: 'grok-4-7',
    name: 'Grok 4.7',
    provider: 'xAI / SpaceXSI',
    logoKey: 'xai',
    region: 'us',
    regionLabel: 'EE.UU.',
    licenseType: 'proprietary',
    licenseLabel: 'Propietario',
    localRunnable: false,
    localNote: 'Solo nube',
    eraId: 'era-5',
    releaseDate: '21 Sep 2026',
    phaseDuration: 'Fase actual (~3 meses)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Modelo base más grande sobre clúster Colossus con multimodalidad mejorada, voz en tiempo real y colaboración en flujos de programación.',
    capabilitySummary: 'Muy fuerte en razonamiento rápido, datos en tiempo real y programación interactiva, posicionado en el cuarteto estadounidense de frontera.',
    contemporaries: 'Compite con GPT-6.3 Astra, Claude Opus 5.6 y Gemini 4 Neon/Carbon.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 93,
      hallucinationControl: 86,
      codingFullstack: 92,
      scientificAnalysis: 90,
      agenticAutonomy: 90
    },
    realWorldCapabilities: {
      programming: 'Rápido para prototipado full-stack, scripts de datos y depuración en tiempo real.',
      scienceAndDocs: 'Útil para análisis económico con contexto de actualidad y síntesis técnica.'
    },
    specs: {
      context: '256K+',
      costOrVram: 'API comercial · xAI',
      ecosystem: 'Propietario · xAI'
    }
  },
  {
    id: 'qwen-4-ecosystem',
    name: 'Qwen 4 Max & Qwen4-35B-A3B',
    provider: 'Alibaba Cloud (Qwen)',
    logoKey: 'qwen',
    region: 'cn',
    regionLabel: 'China',
    licenseType: 'open-weight',
    licenseLabel: 'Mixto: Qwen4-35B Open Weight (HF) · Max API',
    localRunnable: true,
    localNote: 'Qwen4-35B-A3B (3B activos) corre fluido en laptop/GPU de 24 GB',
    eraId: 'era-5',
    releaseDate: '16 Nov 2026 (Max) · 4 Dic 2026 (35B-A3B)',
    phaseDuration: 'Fase actual (líder absoluto en Hugging Face)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Arquitectura MoE ultra-eficiente (35B totales, solo 3B activos por token en abierto) que domina el 69% de los nuevos fine-tunes en Hugging Face.',
    capabilitySummary: 'El mayor fenómeno open-source de 2026: Qwen duplica a Llama en descargas y permite correr razonamiento de nivel superior a o3 directamente en tu propia máquina.',
    contemporaries: 'Qwen 4 Max compite con DeepSeek V4 Pro y los modelos cerrados de EE.UU.; Qwen4-35B-A3B vence en relación tamaño/calidad a Mistral Small 4 y Llama 4 locales.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 93,
      hallucinationControl: 88,
      codingFullstack: 93,
      scientificAnalysis: 91,
      agenticAutonomy: 90
    },
    realWorldCapabilities: {
      programming: 'Genera backends, bases de datos, frontend responsive y agentes locales sin costo por token ni fuga de datos.',
      scienceAndDocs: 'Multilingüe excepcional (español, inglés, chino) para análisis económico, legal y científico local.'
    },
    specs: {
      context: '256K – 1M',
      costOrVram: 'Gratis en local (~20 GB VRAM Q4) · API baja',
      ecosystem: 'Hugging Face · #1 en fine-tunes'
    }
  },
  {
    id: 'mistral-large-4-v5',
    name: 'Mistral Large 4 & Mistral 5 Nano/Flash',
    provider: 'Mistral AI',
    logoKey: 'mistral',
    region: 'eu',
    regionLabel: 'Europa (Francia)',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Soberanía Europea)',
    localRunnable: true,
    localNote: 'Mistral 5 Nano/Flash en local · Large 4 en servidor propio',
    eraId: 'era-5',
    releaseDate: '6 Oct 2026 (Large 4) · 17 Dic 2026 (Mistral 5)',
    phaseDuration: 'Fase actual (campeón europeo)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'IA soberana europea open-weight con OCR 4.1 especializado en documentos, audio Voxtral 3 y despliegue on-premise/VPC.',
    capabilitySummary: 'La respuesta europea a EE.UU. y China: combina privacidad estricta (RGPD), precios agresivos ($0.70/$2.10 en Large 4) y modelos compactos veloces para ejecución local.',
    contemporaries: 'Compite con DeepSeek V4.1, Qwen 4 y Llama 4 en despliegue soberano empresarial y agentes en servidor propio.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 90,
      hallucinationControl: 88,
      codingFullstack: 90,
      scientificAnalysis: 89,
      agenticAutonomy: 88
    },
    realWorldCapabilities: {
      programming: 'Sólido para desarrollo full-stack en empresas europeas/LATAM con requisitos de cumplimiento y datos on-premise.',
      scienceAndDocs: 'Brilla en extracción estructurada de PDFs complejos, facturas económicas y reportes de laboratorio (junto a Mistral OCR 4.1).'
    },
    specs: {
      context: '256K',
      costOrVram: '$0.70 / $2.10 por 1M · Open Weight en HF',
      ecosystem: 'Hugging Face · Europa Soberana'
    }
  },
  {
    id: 'glm-kimi-gemma-local',
    name: 'GLM-5.4 · Kimi K3.1 Pro · Gemma 4',
    provider: 'Zhipu / Moonshot (CN) & Google (Open)',
    logoKey: 'kimi',
    region: 'cn',
    regionLabel: 'China / Global Open',
    licenseType: 'open-weight',
    licenseLabel: 'Open Weight (Hugging Face)',
    localRunnable: true,
    localNote: 'Gemma 4 corre en laptop/móvil · GLM-5.4 y Kimi en servidor/API',
    eraId: 'era-5',
    releaseDate: 'Oct – Dic 2026',
    phaseDuration: 'Fase actual (ecosistema diverso)',
    status: 'Frontera Actual',
    isReasoning: true,
    inDevelopmentSummary: 'Tres pilares complementarios del ecosistema abierto 2026: Kimi K3.1 en contexto largo/código, GLM-5.4 en agentes chinos y Gemma 4 en ejecución local ligera.',
    capabilitySummary: 'Demuestran que hoy no existe un solo ganador: puedes correr Gemma 4 en una laptop personal sin internet o usar Kimi K3.1/GLM-5.4 para agentes de código a costo mínimo.',
    contemporaries: 'Complementan a Qwen 4 y DeepSeek V4 en el ecosistema Hugging Face frente a las APIs cerradas estadounidenses.',
    hallucinationLevel: 'Baja',
    metrics: {
      logicReasoning: 89,
      hallucinationControl: 85,
      codingFullstack: 89,
      scientificAnalysis: 88,
      agenticAutonomy: 87
    },
    realWorldCapabilities: {
      programming: 'Kimi K3.1 y GLM-5.4 construyen apps web y agentes con gran eficiencia; Gemma 4 sirve como copiloto local offline.',
      scienceAndDocs: 'Kimi destaca en lectura de informes financieros y expedientes extensos; Gemma 4 analiza notas privadas sin salir del dispositivo.'
    },
    specs: {
      context: '128K – 1M',
      costOrVram: 'Gemma 4 desde 4–8 GB VRAM · HF Open',
      ecosystem: 'Hugging Face · Ollama · vLLM'
    }
  }
];
