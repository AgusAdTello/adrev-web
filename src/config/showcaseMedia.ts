export interface ShowcaseMediaItem {
  id: string;
  label: string;
  title: string;
  description: string;
  type: "image" | "video";
  src: string | null;
  poster?: string;
  alt: string;
  specs?: string[];
}

export const ADREV_ON_MEDIA: ShowcaseMediaItem[] = [
  {
    id: "pos",
    label: "Punto de Venta",
    title: "Mostrador en vivo cobrando con cambio rápido de cajero por PIN",
    description:
      "Ticket en curso con búsqueda por código EAN o nombre, artículos pesables por kilo, combinación de medios de pago y atajo F9 para emitir comprobante térmico.",
    type: "image",
    src: "/showcase/pos-online/pos-mostrador.png",
    alt: "Pantalla real de Punto de Venta de adrev.on cobrando productos",
  },
  {
    id: "inventario",
    label: "Inventario",
    title: "Catálogo real con alertas de stock mínimo, márgenes y listas de precios",
    description:
      "Existencias en unidades o kilos, valuación del depósito a costo y venta, aumentos masivos por rubro y costos ocultos para empleados (fondo Pinea Nórdico).",
    type: "image",
    src: "/showcase/pos-online/inventario.png",
    alt: "Módulo real de Inventario con 56 productos y alertas en adrev.on",
  },
  {
    id: "estadisticas",
    label: "Estadísticas",
    title: "Curvas reales de facturación, ganancia neta y medios de cobro",
    description:
      "Evolución diaria, ticket promedio, margen real descontando costo de reposición y ranking por cajero visible solo para dueños (fondo Helion Ámbar).",
    type: "image",
    src: "/showcase/pos-online/estadisticas.png",
    alt: "Panel real de estadísticas y gráficos de 30 días en adrev.on",
  },
  {
    id: "caja",
    label: "Caja y Turnos",
    title: "Turno abierto con fondo inicial, gastos, retiros y arqueo ciego",
    description:
      "Seguimiento del efectivo esperado en cajón. Al cerrar turno, el cajero declara lo contado sin ver el saldo teórico del sistema.",
    type: "image",
    src: "/showcase/pos-online/caja-turnos.png",
    alt: "Módulo real de Caja y Turnos abiertos en Casa Central dentro de adrev.on",
  },
  {
    id: "apariencia",
    label: "Fondos y Color",
    title: "Estudio de apariencia con fondos incluidos y colorimetría adaptativa",
    description:
      "Cinco fondos curados (Bosque Silvae, Pinea Nórdico, Helion Ámbar, Basalto Studio y Cumbres Claras) o imagen propia: la interfaz extrae los colores sola con contraste WCAG.",
    type: "image",
    src: "/showcase/pos-online/apariencia.png",
    alt: "Panel Fondo y Glassmorphism abierto en adrev.on con Bosque Silvae activo",
  },
  {
    id: "dashboard",
    label: "Panel y Pantallas",
    title: "Control de pantallas simultáneas, sucursales y PIN de mostrador",
    description:
      "Estado general de la empresa, cupo de dispositivos conectados en paralelo con cierre remoto, aislamiento RLS y accesos por rol.",
    type: "image",
    src: "/showcase/pos-online/dashboard.png",
    alt: "Panel principal interno de adrev.on con estado operativo",
  },
];

export const POS_ESCRITORIO_MEDIA: ShowcaseMediaItem[] = [
  {
    id: "mostrador",
    label: "Mostrador",
    title: "Cobro en mostrador 100% sin internet",
    description:
      "Pantalla pensada para atender fila rápida con lector USB de código de barras y cálculo por unidad o kilo.",
    type: "image",
    // Reemplazar null por "/showcase/pos-escritorio/mostrador.webp" o .mp4
    src: null,
    alt: "Pantalla de cobro de adrev.pos Escritorio",
    specs: [
      "Búsqueda instantánea por nombre o código de barras",
      "Cálculo automático de importe para artículos pesables por gramo o kilo",
      "Emisión directa de ticket comprobante en PDF con tu logo",
    ],
  },
  {
    id: "stock",
    label: "Stock",
    title: "Control de existencias y alertas de reposición",
    description:
      "Base de datos local en Windows con actualización rápida de precios y aviso cuando un producto baja del mínimo.",
    type: "image",
    // Reemplazar null por "/showcase/pos-escritorio/stock.webp" o .mp4
    src: null,
    alt: "Gestión de stock en adrev.pos Escritorio",
    specs: [
      "Alertas visuales cuando un artículo alcanza el stock mínimo definido",
      "Ajustes de inventario auditados con usuario y fecha",
      "Edición rápida de precios unitarios y fraccionados",
    ],
  },
  {
    id: "reportes",
    label: "Reportes",
    title: "Exportación de ventas y movimientos a Excel",
    description:
      "Listado diario o mensual de ventas, anulaciones y totales por medio de pago listo para descargar.",
    type: "image",
    // Reemplazar null por "/showcase/pos-escritorio/reportes.webp" o .mp4
    src: null,
    alt: "Reportes exportables a Excel en adrev.pos Escritorio",
    specs: [
      "Filtros por rango de fechas, usuario o medio de cobro",
      "Descarga directa a planilla Excel para contabilidad",
      "Registro separado para perfiles de dueño y empleados",
    ],
  },
  {
    id: "cierre-caja",
    label: "Cierre de Caja",
    title: "Apertura, retiros y cierre diario en mostrador",
    description:
      "Resumen ordenado del turno para controlar efectivo, transferencias y diferencias al final del día.",
    type: "image",
    // Reemplazar null por "/showcase/pos-escritorio/cierre-caja.webp" o .mp4
    src: null,
    alt: "Cierre de caja en adrev.pos Escritorio",
    specs: [
      "Registro de caja inicial, ingresos, gastos y retiros",
      "Resumen automático al cerrar el turno sin cálculos manuales",
      "Respaldo local simple de la base de datos de tu comercio",
    ],
  },
];

export const DESARROLLO_WEB_MEDIA: ShowcaseMediaItem[] = [
  {
    id: "catalogo-fratelli",
    label: "Catálogo Mayorista",
    title: "Catálogo online con más de 700 artículos en producción",
    description:
      "Sitio real de Distribuidora Fratelli con doble precio automático por unidad y bulto, buscador rápido y envío de pedido a WhatsApp.",
    type: "image",
    src: "/showcase/desarrollo-web/catalogo-fratelli.png",
    alt: "Catálogo web mayorista de Distribuidora Fratelli desarrollado por ADREV",
  },
];
