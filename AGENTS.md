<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ADREV Web — Reglas del Proyecto

## Identidad y propósito
Sitio comercial de **ADREV** (Desarrollo Web y Sistemas de Gestión POS en Buenos Aires, Argentina): presenta desarrollo web a medida, catálogos mayoristas con doble lista, **ADREV-ON** (`https://adrev-on.vercel.app`, producto estrella POS Web multi-sucursal) y **POS Escritorio** (offline para Windows), además de cotizador web sin doble cobro y captación de consultas.

## Stack y arquitectura real
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript 5 + Tailwind CSS v4 (`@tailwindcss/postcss`, variante oscura `@custom-variant dark (&:is(.dark *))`) + Zod v4.
- **Configuración centralizada**:
  - `src/config/brandConfig.ts`: marca, navegación, links legales, `adrevOn` (URLs y planes sincronizados con `adrev-on`), `webPlans`, `addonModules` y `posPlans`. **No hardcodear precios, teléfonos ni correos dentro de componentes**.
  - `src/config/showcaseMedia.ts`: catálogo de capturas y videos reales servidos desde `public/showcase/pos-online/`, `public/showcase/pos-escritorio/` y `public/showcase/desarrollo-web/`.
- **Estructura**:
  - `src/app/`: rutas App Router (`/`, `/desarrollo-web`, `/cotizador-web`, `/pos-escritorio`, `/pos-online`, `/gracias`, `/privacidad`, `/terminos`) + metadata/SEO (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.tsx`).
  - `src/app/api/contact/route.ts`: endpoint de contacto.
  - `src/lib/theme/colorimetry.ts`: motor de presets, colorimetría custom y contraste WCAG 2.1.
  - `src/components/shared/ProductMediaShowcase.tsx`: visor reutilizable de capturas/videos reales con pestañas de módulos, botón de pausa en videos y Lightbox `<dialog closedby="any">`.
  - `src/components/sections/`: vistas principales por página.
  - `src/components/layout/`, `src/components/shared/`, `src/components/seo/`, `src/components/analytics/`.
  - `src/types/agency.ts` y `src/context/AppContext.tsx` (estado persistido vía `useSyncExternalStore`, sin `setState` síncrono en `useEffect`).

## Sistema de diseño (Ver `DESIGN.md`)
- **Primera impresión y tokens**: preset por defecto `grafito-hueso` en modo claro (`#f6f5f0` / `#141413` / `#1d4ed8`). Glassmorphism restringido solo a navegación flotante (`.glass-pill`) y popovers/avisos flotantes (`.glass-floating`). El resto de tarjetas usa superficies sólidas limpias (`bg-card border border-border`).
- **Prohibiciones Anti-AI Slop**: no crear demos falsas dibujadas en código, no usar badges píldora con puntos titilando en el hero, no usar grillas de 3 tarjetas clonadas con íconos en cajas de color y no aplicar `hover:scale` ni sombras luminosas.
- **Copywriting**: español argentino natural y directo (`humanizer`). Sin clichés de agencia, sin guiones largos repetitivos y sin signos de exclamación en UI.

## Seguridad y API
- Mantener en `next.config.ts` los headers de seguridad incluyendo `media-src 'self'` en CSP para los videos locales en `public/showcase/`.
- Mantener en cualquier Route Handler los estándares de `src/app/api/contact/route.ts` (Zod `.strict()`, `Content-Type`, same-origin, `MAX_BODY_BYTES`, rate limit por IP, antispam y `escapeHtml`).

## SEO técnico mínimo en cada página nueva
- Exportar `metadata` propia (`title`, `description`, `alternates.canonical`) y verificar inclusión en `src/app/sitemap.ts`.
- Respetar jerarquía única de encabezados (`h1` único por página) y datos estructurados (`StructuredData.tsx`).

## Verificación antes de dar por terminado
1. Ejecutar `npx.cmd tsc --noEmit`, `npm.cmd run lint` y `npm.cmd run build` sin errores ni warnings.
2. Verificar en desktop y mobile (1440px y 390px) usando el navegador integrado.
