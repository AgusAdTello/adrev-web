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
- **Configuración centralizada**: `src/config/brandConfig.ts` concentra marca, navegación, links legales, `adrevOn` (URLs y planes sincronizados con `adrev-on`), planes web (`webPlans` con `includedAddons`), módulos (`addonModules`) y licencias POS Escritorio (`posPlans`). **No hardcodear precios, teléfonos ni correos dentro de componentes**: leer siempre desde `brandConfig`.
- **Estructura**:
  - `src/app/`: rutas App Router (`/`, `/desarrollo-web`, `/cotizador-web`, `/pos-escritorio`, `/pos-online`, `/gracias`, `/privacidad`, `/terminos`) + metadata/SEO (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `icon.tsx`).
  - `src/app/api/contact/route.ts`: endpoint de contacto.
  - `src/lib/theme/colorimetry.ts`: motor de presets, colorimetría custom y contraste WCAG 2.1.
  - `src/components/previews/`: previews interactivos reales (`EcosystemShowcase.tsx`, `AdrevOnPreview.tsx`, `CatalogPreview.tsx`, `DesktopPosPreview.tsx`).
  - `src/components/sections/`: vistas principales por página.
  - `src/components/layout/`, `src/components/shared/`, `src/components/seo/`, `src/components/analytics/`.
  - `src/types/agency.ts` y `src/context/AppContext.tsx` (estado persistido vía `useSyncExternalStore`, sin `setState` síncrono en `useEffect`).

## Sistema de diseño (Ver `DESIGN.md`)
- **Tokens obligatorios (`src/app/globals.css` + `colorimetry.ts`)**:
  - Usar variables semánticas (`bg-background`, `text-foreground`, `bg-card`, `bg-primary`, `text-brand-text`, `border-border`, `text-muted-foreground`, `.glass-surface`, `.glass-pill`, `.auto-contrast-accent`).
  - Nunca volver a hardcodear el verde fijo `#006239` ni colores estáticos dentro de componentes; toda la colorimetría debe responder a los presets y al color personalizado.
  - Tipografías: `--font-sans` (`Plus Jakarta Sans`) y `--font-mono` (`JetBrains Mono` con `tabular-nums` para cifras).
- **Modo claro y modo oscuro**: verificar contraste AA/AAA en ambos modos y en todos los presets.
- **Copywriting**: español argentino natural, directo y comercial (`humanizer`). Sin emojis de relleno, sin signos de exclamación en UI, sin guiones largos repetitivos y sin etiquetas all-caps con tracking exagerado.

## Seguridad y API
- Mantener en cualquier Route Handler los estándares de `src/app/api/contact/route.ts`:
  - Validación estricta con **Zod** (`.strict()`), verificación de `Content-Type: application/json`, verificación same-origin (`Origin`/`Referer`), límite `MAX_BODY_BYTES`, rate limiting por IP, antispam (`website` + `startedAt > 0` y ventana mínima) y escape HTML (`escapeHtml`) antes de enviar correos con Resend.
  - Nota de arquitectura: el rate limit en memoria (`Map`) es por instancia serverless; en producción complementar con reglas WAF / Rate Limiting de Vercel Firewall.
  - Nunca exponer secretos (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`) ni stack traces al cliente.

## SEO técnico mínimo en cada página nueva
- Exportar `metadata` propia (`title`, `description`, `alternates.canonical`) y verificar inclusión en `src/app/sitemap.ts`.
- Respetar jerarquía única de encabezados (`h1` único por página) y datos estructurados (`StructuredData.tsx`).
- Priorizar Server Components por defecto; usar `"use client"` solo donde haya estado o interacción real.

## Verificación antes de dar por terminado
1. Ejecutar `npx.cmd tsc --noEmit`, `npm.cmd run lint` y `npm.cmd run build` sin errores ni warnings.
2. Verificar en desktop y mobile (modo claro y oscuro + cambio de colorimetría) usando el navegador integrado.
