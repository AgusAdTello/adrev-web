# ADREV Web — Sistema de Diseño (`DESIGN.md`)

## 1. Dirección estética (alineada con ADREV-ON y `felvra.com.br/portfolio`)
- **Superficies glassmorphism (`glass-surface` / `glass-pill`)**: paneles y tarjetas translúcidas con `backdrop-filter: blur(var(--glass-blur)) saturate(1.25)` y bordes hairline de `1px` (`var(--glass-border)`), con luz superior sutil en modo oscuro.
- **Navegación flotante tipo píldora**: barra superior flotante (`Navbar.tsx`) con bordes redondeados completos (`rounded-full`), selector de colorimetría (`PalettePicker`), toggle de moneda (`ARS/USD`), toggle claro/oscuro y botón de cotización.
- **Cero AI Slop (`unslop` + `taste-skill` + `humanizer`)**:
  - Cero gradientes violeta/azul decorativos, cero blobs de luz o neones, cero emojis como íconos de interfaz, cero etiquetas `UPPERCASE TRACKING-WIDEST`, cero `font-extrabold` y cero copy inflado.
  - Previews interactivos reales (`src/components/previews/`) en lugar de marcos vacíos de capturas pendientes.
  - Jerarquía editorial asimétrica (hero split 7/5, bloque destacado de **ADREV-ON**, bento asimétrico de soluciones y franja de método de trabajo).

## 2. Sistema de colorimetría cambiable y contraste WCAG (`src/lib/theme/colorimetry.ts`)
El visitante puede cambiar la colorimetría completa del sitio en tiempo real desde `PalettePicker` (barra superior) sin recargar la página y con persistencia en `localStorage` + script inline anti-FOUC en `<head>`.

### Presets curados
1. **Obsidiana y Cian** (`obsidiana-cian`, por defecto): pizarra oscura `#090c10` / acento `#38bdf8`; claro `#f5f8fb` / `#0284c7`.
2. **Grafito y Ámbar** (`grafito-ambar`): mineral cálido `#0e0c0a` / `#f59e0b`; claro `#faf7f2` / `#b45309`.
3. **Noche y Violeta** (`noche-violeta`): base nocturna `#0b0a12` / `#a78bfa`; claro `#f7f6fc` / `#6d28d9`.
4. **Arena y Coral** (`arena-coral`): superficie neutra rosada `#110c0c` / `#fb7185`; claro `#fbf7f5` / `#be123c`.
5. **Monocromo Tinta** (`monocromo`): escala pura grafito/papel `#0a0a0b` / `#f4f4f5`; claro `#fafafa` / `#18181b`.

### Modo color personalizado (`custom`)
- Acepta cualquier `#RRGGBB` mediante `<input type="color">` o entrada hexadecimal.
- Deriva una rampa de neutros con saturación contenida (`4%–14%`) para mantener legibilidad prolongada.
- Evalúa luminancia relativa WCAG 2.1 (`getContrastRatio`, `getContrastForeground`, `ensureReadableAccentText`) para garantizar:
  - Botones primarios con contraste `>= 4.5:1` (`--primary` / `--primary-foreground`).
  - Texto de marca (`--brand-text`) con contraste `>= 4.7:1` sobre tarjeta y fondo tanto en claro como en oscuro.
  - Mejora progresiva CSS con `contrast-color(var(--primary))` y Relative Color Syntax (`color(from ... xyz)`).

## 3. Tipografía, grilla y estándares modernos (`modern-web-guidance`)
- **Tipografías**: `Plus Jakarta Sans` (`--font-sans`, pesos `400`, `500`, `600`, `700`) para UI y `JetBrains Mono` (`--font-mono`, con `tabular-nums`) para precios, SKUs y métricas.
- **Escala espacial**: múltiplos de `4px`, contenedores principales `rounded-[22px]` / `rounded-[24px]`, controles `rounded-xl` o `rounded-full`, y objetivos táctiles mínimos de `44px` (`min-h-11`) en móvil.
- **Popover y color-scheme**:
  - `PalettePicker` usa Popover API nativa (`popover="auto"`) con `@supports (position-area: block-end)` y fallback posicionado para navegadores sin CSS Anchor Positioning.
  - Sincronización bidireccional `<meta name="color-scheme">` + `:root:has(> head > meta[name="color-scheme"])` + `@media (prefers-reduced-motion: reduce)`.
