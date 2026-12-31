# Design System — IA Comparison Atlas

**Autoría base del estándar:** EOS 4.5.0 (`oprbguitar/dev-funcy-agents-03-10-26`)
**Producto:** IA Comparison Atlas — Mapa Interactivo de Modelos de IA (2022–2026)
**Criticidad:** L1 (herramienta web interactiva estática mantenible, sin secretos ni backend)

## 1. Audiencia, propósito y decisiones visuales

- **Audiencia:** Desarrolladores, analistas y entusiastas de IA que consultan desde escritorio y celular (360 px en adelante).
- **Dirección visual:** Editorial técnico moderno, claro y divertido de explorar. Evita el cliché de "morado sobre fondo oscuro" y apuesta por contraste nítido, tarjetas limpias con profundidad sutil, tipografía legible (`Plus Jakarta Sans` + `JetBrains Mono` con fallbacks del sistema) y codificación visual por región y licencia acompañada siempre de etiquetas de texto.
- **Accesibilidad objetivo:** WCAG 2.1 AA en temas estándar y AAA en temas de alto contraste (`contrast-light`, `contrast-dark`). Soporte total para navegación por teclado, foco visible y `prefers-reduced-motion`.

## 2. Contrato de tokens semánticos

Todos los componentes consumen exclusivamente los siguientes roles definidos en `src/styles/tokens.css`:

| Token | Rol | Tema Claro (`light`) | Tema Oscuro (`dark`) | Alto Contraste Oscuro (`contrast-dark`) |
|---|---|---|---|---|
| `--color-background` | Fondo principal | `#f6f5f0` | `#0f1419` | `#000000` |
| `--color-surface` | Tarjetas y paneles | `#ffffff` | `#171e26` | `#0a0a0a` |
| `--color-surface-alt` | Superficies elevadas / inputs | `#efede6` | `#202a35` | `#141414` |
| `--color-text` | Texto principal | `#14181f` | `#edf2f7` | `#ffffff` |
| `--color-muted-text` | Texto secundario | `#4d5766` | `#9aa7b8` | `#e0e0e0` |
| `--color-border` | Bordes y divisores | `#dcd8cc` | `#2a3644` | `#ffffff` |
| `--color-primary` | Acción principal | `#0d6e5c` | `#2dd4bf` | `#ffde00` |
| `--color-secondary` | Acento secundario | `#1d4ed8` | `#60a5fa` | `#00f0ff` |
| `--color-accent` | Destacado cálido | `#c2590a` | `#fb923c` | `#ffde00` |
| `--color-success` | Estado óptimo / baja alucinación | `#15803d` | `#4ade80` | `#00ff66` |
| `--color-warning` | Estado intermedio | `#b45309` | `#fbbf24` | `#ffde00` |
| `--color-danger` | Alerta / alta alucinación | `#b91c1c` | `#f87171` | `#ff5555` |
| `--color-focus` | Anillo de foco | `#0d6e5c` | `#2dd4bf` | `#ffde00` |
| `--color-overlay` | Fondo de cajón/modal | `rgba(20,24,31,0.52)` | `rgba(0,0,0,0.72)` | `rgba(0,0,0,0.88)` |

## 3. Breakpoints y navegación

- **Móvil (`< 900px`):** Cajón lateral deslizable + barra de navegación inferior fija con los 4 destinos principales (Línea de Tiempo, Comparador VS, Especial o3, Casos Reales). Cero scroll horizontal a 360 px.
- **Escritorio (`>= 900px`):** Menú lateral plegable (`full` 248 px ↔ `compact` 72 px con tooltips) cuya preferencia persiste en `localStorage` bajo `try/catch`.

## 4. Activos gráficos

- Todos los logotipos de proveedores de IA (OpenAI, Anthropic, Google Gemini, Meta Llama, xAI Grok, DeepSeek, Alibaba Qwen, Zhipu GLM, Moonshot Kimi, Mistral AI, Hugging Face) se implementan como componentes SVG vectoriales propios en `src/data/logos.js` para carga instantánea, nitidez en pantallas Retina y adaptación al tema activo.
