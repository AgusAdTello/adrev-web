# ADREV Web — Sistema de Diseño (`DESIGN.md`)

## 1. Dirección estética editorial (Anti-AI Slop)
- **Primera impresión en claro (`Grafito y Hueso`)**: fondo papel hueso `#f6f5f0`, tinta grafito `#141413`, tarjetas sólidas `#ffffff` con bordes `1px` sutiles y un solo acento técnico `#1d4ed8`.
- **Glassmorphism acotado al chrome flotante**: reservado únicamente para la barra de navegación flotante (`.glass-pill`) y controles emergentes puntuales (`.glass-floating` en `PalettePicker` y `CookieBanner`). El resto del contenido vive sobre superficies sólidas limpias (`.glass-surface` mapeado a `var(--card)` sólido con borde `1px`).
- **Cero Vibecoding / Cero AI Slop**:
  - Cero pills decorativas con puntos titilando antes del H1, cero textos con degradados, cero blobs/rejillas decorativas de fondo, cero cajitas repetitivas de íconos en grillas de 3 columnas clonadas y cero `hover:scale` o desplazamientos exagerados.
  - Jerarquía editorial asimétrica: hero split 8/4 con `tracking-tighter`, visor real de medios, índice horizontal con divisores `1px` y bloques 4/8.

## 2. Visor real de producto (`ProductMediaShowcase.tsx`)
- **Configuración centralizada**: `src/config/showcaseMedia.ts` organiza las vistas de cada sistema apuntando a `public/showcase/pos-online/`, `public/showcase/pos-escritorio/` y `public/showcase/desarrollo-web/`.
- **Soporte mixto**: renderiza capturas reales (`.png`/`.webp`/`.jpg`) y videos cortos en loop (`.mp4`/`.webm` con `autoPlay muted loop playsInline` y botón de pausa/reproducción, habilitados por `media-src 'self'` en `next.config.ts`).
- **Lightbox nativo**: `<dialog closedby="any">` (`showModal()`) con fallback de clic fuera del contenido para Safari, navegación `Anterior`/`Siguiente` y cierre visible.

## 3. Sistema de colorimetría cambiable y contraste WCAG (`src/lib/theme/colorimetry.ts`)
El visitante puede cambiar la paleta y el modo Claro/Oscuro en tiempo real desde `PalettePicker` con persistencia en `localStorage` y script inline anti-FOUC en `<head>`.

### Presets curados
1. **Grafito y Hueso** (`grafito-hueso`, por defecto en modo claro): hueso `#f6f5f0` / tinta `#141413` / acento `#1d4ed8`; oscuro `#111110` / `#f2f1ec` / `#93c5fd`.
2. **Obsidiana y Cian** (`obsidiana-cian`): pizarra `#090c10` / `#38bdf8`; claro `#f5f8fb` / `#0284c7`.
3. **Grafito y Ámbar** (`grafito-ambar`): mineral cálido `#0e0c0a` / `#f59e0b`; claro `#faf7f2` / `#b45309`.
4. **Noche y Violeta** (`noche-violeta`): base nocturna `#0b0a12` / `#a78bfa`; claro `#f7f6fc` / `#6d28d9`.
5. **Arena y Coral** (`arena-coral`): superficie neutra rosada `#110c0c` / `#fb7185`; claro `#fbf7f5` / `#be123c`.
6. **Monocromo Tinta** (`monocromo`): escala pura grafito/papel `#0a0a0b` / `#f4f4f5`; claro `#fafafa` / `#18181b`.

### Modo color personalizado (`custom`)
- Acepta cualquier `#RRGGBB`, deriva neutros de baja saturación y garantiza contraste WCAG 2.1 (`>= 4.5:1` en botones y `>= 4.7:1` en `--brand-text`), complementado con `contrast-color(var(--primary))` donde esté soportado.

## 4. Tipografía y estándares (`modern-web-guidance`)
- **Tipografías**: `Plus Jakarta Sans` (`--font-sans`) para UI y `JetBrains Mono` (`--font-mono`, `tabular-nums`) para precios, índices y contadores.
- **Accesibilidad**: Popover API (`popover="auto"` con `@supports (position-area)` y fallback), Lightbox `<dialog closedby="any">`, sincronización `<meta name="color-scheme">` y objetivos táctiles mínimos de `44px` en móvil.
