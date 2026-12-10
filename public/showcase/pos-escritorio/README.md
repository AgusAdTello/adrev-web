# Medios de POS Escritorio

Guardá en esta carpeta las capturas o videos cortos de la aplicación de escritorio para Windows y activalos en `src/config/showcaseMedia.ts` dentro de `POS_ESCRITORIO_MEDIA`.

## Nombres sugeridos

- `mostrador.webp` (o `mostrador.mp4` / `mostrador.webm`)
- `stock.webp` (o `stock.mp4`)
- `reportes.webp` (o `reportes.mp4`)
- `cierre-caja.webp` (o `cierre-caja.mp4`)

Cuando agregues un archivo, cambiá `src: null` por `src: "/showcase/pos-escritorio/<archivo>"` y `type: "image"` o `"video"` según corresponda. Si es video, podés agregar `poster: "/showcase/pos-escritorio/<poster>.webp"`.
