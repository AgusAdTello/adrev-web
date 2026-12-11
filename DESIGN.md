# ADREV Web — Sistema de Diseño (`DESIGN.md`)

## 1. Dirección estética arquitectónica (Anti-AI Slop)
- **Opción C por defecto (`contraste-bloques`)**: alterna bandas de **Carbón arquitectónico mate** (`#121315`, `data-band="carbon"` en Navbar, Hero, Visor de Software y Footer) con bandas de **Piedra cálido** (`#e6e3da`, `data-band="stone"` en Soluciones, Planes, Forma de Trabajo y Contacto). Cero fondos blancos planos genéricos.
- **Grilla estructural con bordes `1px` compartidos**: contenedor central `max-w-6xl mx-auto border-x border-border`, separadores de ancho completo y celdas con `divide-x` / `divide-y` en lugar de tarjetitas flotantes sueltas.
- **Botones principales en tinta sólida**: `--primary` (`#141413` sobre piedra, `#efede7` sobre carbón). El color de acento (`#e03116` Bermellón ADREV por defecto) queda reservado al punto cuadrado del logo (`■`), pestañas activas e indicadores técnicos puntuales.
- **Cero Vibecoding / Cero AI Slop**: cero pills decorativas antes del H1, cero textos con degradados, cero blobs/blur neón y cero `hover:scale`.

## 2. Identidad Visual Unificada (`src/components/brand/AdrevLogo.tsx`)
- SVG geométrico puro en minúsculas compartido con `adrev.on`:
  - `variant="mark"` (`a■`): `icon.tsx` (32×32).
  - `variant="full"` (`adrev■`): `Navbar`, `Footer`, `opengraph-image.tsx`, `global-error.tsx`.
  - `variant="on"` (`adrev■on`): bloque destacado y página `/pos-online`.
  - `variant="pos"` (`adrev■pos`): soluciones offline y página `/pos-escritorio`.
- El cuadrado final `■` lee `var(--brand-accent, #e03116)` para actualizarse en tiempo real desde el selector.

## 3. Visor real de producto (`ProductMediaShowcase.tsx`)
- **Capturas reales desde `/app/*` en `adrev-on`**: `src/config/showcaseMedia.ts` carga las 6 capturas reales tomadas dentro del tenant demo de `adrev.on` (`public/showcase/pos-online/`), más `public/showcase/desarrollo-web/catalogo-fratelli.png` y fichas técnicas de `adrev.pos`.
- **Soporte mixto y Lightbox nativo**: acepta imagen o video en loop (`media-src 'self'` en `next.config.ts`) y abre vista ampliada en `<dialog closedby="any">`.

## 4. Sistema de Colorimetría y 3 Direcciones (`src/lib/theme/colorimetry.ts`)
Persistido en `localStorage` vía `useSyncExternalStore` (`adrev_v3_*`) con script anti-FOUC en `<head>` (`getInlineInitScript`).

1. **C — Contraste por bloques (`contraste-bloques`, por defecto)**: bandas Carbón (`#121315`) + Piedra (`#e6e3da`).
2. **A — Carbón arquitectónico (`carbon-mate`)**: sitio completo en carbón oscuro mate (`#121315` / `#17191d`).
3. **B — Piedra y cemento (`piedra-tecnica`)**: sitio completo en piedra mineral cálida (`#e6e3da` / `#efede6`).
- **Acentos y contraste WCAG 2.1**: Bermellón (`#e03116`), Cobalto (`#1d4ed8`), Ámbar (`#d97706`), Esmeralda (`#059669`), Tinta pura y HEX personalizado, ajustando automáticamente `--brand-text-on-stone` y `--brand-text-on-carbon` para garantizar `>= 4.7:1`.

## 5. Tipografía y estándares
- `Plus Jakarta Sans` (`--font-sans`) + `JetBrains Mono` (`--font-mono`, `tabular-nums`).
- Popover API (`popover="auto"` con `@supports (position-area)`), Lightbox `<dialog closedby="any">`, `global-error.tsx` y objetivos táctiles mínimos en móvil.
