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
    id: "dashboard",
    label: "Dashboard",
    title: "Vista general y estado operativo de ADREV-ON",
    description:
      "Resumen del local en vivo con caja abierta, cantidad de pantallas conectadas y acceso a las sucursales.",
    type: "image",
    src: "/showcase/pos-online/dashboard.png",
    alt: "Pantalla principal de ADREV-ON con estado operativo del comercio",
  },
  {
    id: "pos",
    label: "Punto de Venta",
    title: "Mostrador web con cambio de cajero por PIN",
    description:
      "Cobro ágil desde el navegador con selección de medios de pago y rotación de cajero sin cerrar sesión.",
    type: "image",
    src: "/showcase/pos-online/pos-mostrador.png",
    alt: "Módulo de Punto de Venta de ADREV-ON",
  },
  {
    id: "inventario",
    label: "Inventario",
    title: "Stock multi-sucursal y permisos por rol",
    description:
      "Control de existencias por sucursal, alertas de reposición y costos ocultos para el rol empleado.",
    type: "image",
    src: "/showcase/pos-online/inventario.png",
    alt: "Módulo de Inventario y control RBAC en ADREV-ON",
  },
  {
    id: "caja",
    label: "Caja y Turnos",
    title: "Arqueo ciego de caja y movimientos del turno",
    description:
      "El cajero declara el efectivo contado al cierre sin ver el monto esperado por sistema.",
    type: "image",
    src: "/showcase/pos-online/caja-turnos.png",
    alt: "Módulo de Caja y Turnos con arqueo ciego en ADREV-ON",
  },
  {
    id: "estadisticas",
    label: "Estadísticas",
    title: "Facturación, ticket promedio y márgenes reales",
    description:
      "Comparativa por período y participación de cada sucursal visible únicamente para dueños y administradores.",
    type: "image",
    src: "/showcase/pos-online/estadisticas.png",
    alt: "Panel de estadísticas y ventas por sucursal en ADREV-ON",
  },
  {
    id: "planes",
    label: "Personalización",
    title: "Planes y calculadora de pantallas simultáneas",
    description:
      "Simulador público en ARS y USD para ajustar pantallas, dueños, encargados y cajeros según tu operación.",
    type: "image",
    src: "/showcase/pos-online/planes.png",
    alt: "Calculadora interactiva de planes y pantallas en ADREV-ON",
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
    alt: "Pantalla de cobro de ADREV POS Escritorio",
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
    alt: "Gestión de stock en ADREV POS Escritorio",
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
    alt: "Reportes exportables a Excel en ADREV POS Escritorio",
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
    alt: "Cierre de caja en ADREV POS Escritorio",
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
