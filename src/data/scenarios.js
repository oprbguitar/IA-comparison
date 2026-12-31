/**
 * Escenarios prácticos de desarrollo profesional y análisis de documentos especializados.
 */

export const REAL_WORLD_SCENARIOS = [
  {
    id: 'fullstack-realtime',
    title: 'Web Landing Profesional + Backend + BD en Tiempo Real',
    category: 'Programación Full-Stack',
    summary:
      'Construir una plataforma responsive con frontend cuidado, backend seguro, base de datos en tiempo real (WebSockets/PostgreSQL), autenticación y soporte para miles de usuarios concurrentes.',
    promptExample:
      'Diseña un monolito modular responsive con PostgreSQL en tiempo real, caché de lecturas, cola de tareas asíncrona y panel interactivo optimizado para móvil (360 px).',
    eraEvolution: [
      {
        era: '2023 (GPT-4 / Claude 2)',
        verdict: 'Parcial · Requiere mucha mano humana',
        detail: 'Generaba HTML/CSS y consultas SQL sueltas, pero perdía el hilo al conectar estado en tiempo real, migraciones y manejo de concurrencia.'
      },
      {
        era: '2025 (OpenAI o3 / DeepSeek-R1)',
        verdict: 'Sólido en arquitectura y lógica',
        detail: 'o3 planeaba bien el esquema de BD, índices y concurrencia; aún requería iteración humana para pulir la estética responsive final.'
      },
      {
        era: 'Dic 2026 (Claude Opus 5.6 / GPT-6.3 Astra / Gemini 4)',
        verdict: 'Nivel Senior End-to-End',
        detail: 'Entregan frontend responsive pulido, contratos REST/Realtime, migraciones SQL con restricciones ACID, pruebas automatizadas y observabilidad.'
      },
      {
        era: 'Dic 2026 Open Source / Local (Qwen4-35B · DeepSeek V4.1 · Mistral 5)',
        verdict: 'Producción real a bajo costo o privado',
        detail: 'Superan al o3 de 2025 en código full-stack: ideales para desarrollar sin enviar código propietario a terceros o reducir 90% el gasto de API.'
      }
    ],
    topPicks: [
      { role: 'Mejor Frontera Nube', modelIds: ['claude-opus-5-6', 'gpt-6-3-astra'] },
      { role: 'Mejor Open-Weight / Chino', modelIds: ['deepseek-v4', 'qwen-4-ecosystem'] },
      { role: 'Mejor Soberano Europeo', modelIds: ['mistral-large-4-v5'] }
    ]
  },
  {
    id: 'database-alignment',
    title: 'Diseño de Base de Datos y Alineación de Información',
    category: 'Datos e Ingeniería',
    summary:
      'Normalizar esquemas (3FN), alinear fuentes heterogéneas (CSV, JSON, ERP), detectar inconsistencias, definir índices, claves foráneas y migrar sin pérdida de datos.',
    promptExample:
      'Audita estas 14 tablas heredadas, detecta campos duplicados, propón un esquema normalizado en PostgreSQL con auditoría y genera la migración reversible.',
    eraEvolution: [
      {
        era: '2023 (GPT-4 / Llama 2)',
        verdict: 'Básico · Riesgo de omisiones',
        detail: 'Creaba tablas simples pero solía olvidar restricciones CHECK, índices compuestos y manejo de zonas horarias UTC.'
      },
      {
        era: '2025 (OpenAI o3 / Gemini 2.5 Pro)',
        verdict: 'Muy alto rigor lógico',
        detail: 'o3 destacaba detectando condiciones de carrera y cuellos de botella; Gemini 2.5 Pro leía esquemas gigantes en una sola pasada.'
      },
      {
        era: 'Dic 2026 (GPT-6.3 Astra / Claude Opus 5.6)',
        verdict: 'Arquitectura y auditoría automatizada',
        detail: 'Generan migraciones reversibles, planes EXPLAIN simulados, validación de integridad y pruebas de regresión sobre copias.'
      },
      {
        era: 'Dic 2026 Open Source / Local (Qwen4-35B · Mistral Large 4)',
        verdict: 'Ideal para datos confidenciales',
        detail: 'Al correr on-premise o en VPC europea, permiten alinear bases de datos sensibles (clientes, finanzas) sin exponer PII.'
      }
    ],
    topPicks: [
      { role: 'Mejor Frontera Nube', modelIds: ['gpt-6-3-astra', 'claude-opus-5-6'] },
      { role: 'Mejor Open-Weight / Local', modelIds: ['qwen-4-ecosystem', 'mistral-large-4-v5'] },
      { role: 'Referente Histórico 2025', modelIds: ['openai-o3'] }
    ]
  },
  {
    id: 'science-lab',
    title: 'Análisis de Papers Científicos y Datos de Laboratorio',
    category: 'Ciencia y Laboratorio',
    summary:
      'Interpretar papers con ecuaciones, tablas de resultados experimentales, gráficos de espectrometría o ensayos clínicos, verificando validez estadística y detectando sesgos.',
    promptExample:
      'Compara estos 5 estudios clínicos y la hoja de resultados de laboratorio: identifica valores atípicos, recalcula el p-value y señala limitaciones metodológicas.',
    eraEvolution: [
      {
        era: '2023 (GPT-4 / Claude 2)',
        verdict: 'Resumen útil, cálculos riesgosos',
        detail: 'Resumían bien el texto pero alucinaban referencias bibliográficas y fallaban en cálculos estadísticos sin herramientas.'
      },
      {
        era: '2025 (OpenAI o3 / DeepSeek-R1 / Gemini 2.5)',
        verdict: 'Salto científico real',
        detail: 'o3 ejecutaba Python sobre los datos del laboratorio y hacía zoom en gráficos; DeepSeek-R1 permitía auditar cada paso de la deducción.'
      },
      {
        era: 'Dic 2026 (Gemini 4 Carbon / Claude Opus 5.6 / GPT-6.3)',
        verdict: 'Asistente de investigación riguroso',
        detail: 'Bajísimas alucinaciones, lectura nativa de figuras científicas complejas y cruce simultáneo de decenas de PDFs.'
      },
      {
        era: 'Dic 2026 Open Source / Local (DeepSeek V4 · Qwen 4 · Gemma 4)',
        verdict: 'Investigación privada en laboratorio',
        detail: 'Permiten analizar datos de patentes o ensayos confidenciales dentro de la red interna del laboratorio.'
      }
    ],
    topPicks: [
      { role: 'Mejor Frontera Científica', modelIds: ['gemini-4-carbon', 'claude-opus-5-6'] },
      { role: 'Mejor Open-Weight Científico', modelIds: ['deepseek-v4', 'qwen-4-ecosystem'] },
      { role: 'Referente Histórico 2025', modelIds: ['openai-o3'] }
    ]
  },
  {
    id: 'economic-analysis',
    title: 'Análisis Económico, Financiero y Multi-documento',
    category: 'Economía y Negocios',
    summary:
      'Cruzar reportes trimestrales, indicadores macroeconómicos, balances contables y regulación local para proyectar escenarios con trazabilidad exacta de cifras.',
    promptExample:
      'Cruza estos 3 reportes macroeconómicos y el estado de resultados: calcula márgenes, sensibilidad a tipo de cambio y cita la página exacta de cada dato.',
    eraEvolution: [
      {
        era: '2023 (GPT-4 / Claude 2.1)',
        verdict: 'Lectura básica con riesgo numérico',
        detail: 'Tendían a mezclar años fiscales o redondear cifras de tablas largas.'
      },
      {
        era: '2025 (OpenAI o3 / Gemini 2.5 Pro)',
        verdict: 'Modelado cuantitativo fiable',
        detail: 'Al combinar razonamiento + código Python, verificaban sumas, ratios y proyecciones antes de redactar el informe.'
      },
      {
        era: 'Dic 2026 (Claude Opus 5.6 / GPT-6.3 Astra / Gemini 4)',
        verdict: 'Auditoría financiera trazable',
        detail: 'Citan página y tabla exacta, detectan inconsistencias contables y construyen modelos de sensibilidad completos.'
      },
      {
        era: 'Dic 2026 Open Source / Local (Mistral Large 4 + OCR 4.1 · Kimi K3.1)',
        verdict: 'Extracción masiva y confidencialidad',
        detail: 'Mistral OCR 4.1 convierte balances PDF complejos a JSON exacto; Kimi y Qwen procesan expedientes largos a costo mínimo.'
      }
    ],
    topPicks: [
      { role: 'Mejor Precisión y Citas', modelIds: ['claude-opus-5-6', 'gemini-4-carbon'] },
      { role: 'Mejor OCR y Soberanía', modelIds: ['mistral-large-4-v5', 'glm-kimi-gemma-local'] },
      { role: 'Mejor Relación Costo-Escala', modelIds: ['deepseek-v4', 'qwen-4-ecosystem'] }
    ]
  }
];
