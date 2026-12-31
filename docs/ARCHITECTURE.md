# Arquitectura — IA Comparison Atlas (EOS 4.5.0)

## 1. Casos de uso, restricciones y supuestos

- **Propósito:** Permitir explorar cronológicamente la evolución de los modelos de IA (2022–2026), comparar modelos entre distintas eras (en especial OpenAI o3 frente a sus rivales originales y frente a modelos open-source actuales en Hugging Face), analizar niveles de razonamiento y alucinación, y evaluar capacidades concretas en programación full-stack y análisis científico/económico.
- **Restricciones:** Aplicación estática 100 % cliente (HTML5 + CSS modular + ES Modules), sin dependencias pesadas de build ni backend obligatorio, para abrirse rápido en móvil y escritorio.
- **Puerto de IA:** `OFF` (datos curados deterministas y trazables; no consume APIs de pago en tiempo de ejecución).

## 2. Arquitectura modular

```text
index.html (App Shell + pre-paint theme/sidebar script)
 ├── src/styles/
 │    ├── tokens.css      # 4 temas (light, dark, contrast-light, contrast-dark) + tipografía
 │    ├── shell.css       # Header, sidebar plegable, cajón móvil, barra inferior
 │    └── components.css  # Timeline, arena VS, estudio o3, matriz de casos reales, modales
 ├── src/data/
 │    ├── logos.js        # SVGs vectoriales de cada laboratorio y ecosistema
 │    ├── eras.js         # 5 fases históricas (2022–2026) con duración y brecha open-source
 │    ├── models.js       # Catálogo estructurado de 22 modelos (EE.UU., China, Europa, Local)
 │    └── scenarios.js    # Casos prácticos (Full-stack/BD, Ciencia/Lab, Economía)
 ├── src/components/
 │    ├── timelineView.js     # Explorador cronológico interactivo por fases y filtros
 │    ├── comparatorView.js   # Duelo VS interactivo (Antes vs Ahora, cualquier par de modelos)
 │    ├── o3SpotlightView.js  # Especial OpenAI o3: 2025 vs Open Source 2026
 │    ├── scenariosView.js    # Simulador de capacidades reales de desarrollo y análisis
 │    └── docsView.js         # Metodología, evidencia EOS y estadísticas Hugging Face 2026
 └── src/app.js               # Estado central, navegación declarativa, búsqueda, guía y temas
```

## 3. Clasificación de evidencia (EOS §6)

- **Hechos observados:** Fechas de lanzamiento, fechas de retiro/deprecación, licencias (propietaria vs MIT/Apache/open-weight), precios públicos de referencia y estadísticas reportadas de descargas en Hugging Face (diciembre 2026).
- **Estimaciones editoriales comparativas:** Índices normalizados 0–100 de análisis lógico, control de alucinaciones, programación full-stack, análisis científico/económico y autonomía agéntica. Se declaran explícitamente en la UI como *índices comparativos orientativos* para facilitar la lectura entre generaciones.
