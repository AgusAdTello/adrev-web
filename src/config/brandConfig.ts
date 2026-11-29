import { NavLinkItem, WebPlan, AddonModule, PosPlan } from "@/types/agency";

export const brandConfig = {
  brand: {
    name: "ADREV",
    suffix: "Desarrollo Web & Sistemas de Gestión",
    slogan:
      "Diseño de páginas web a medida y sistemas de gestión comercial (offline para PC y online desde la web).",
    whatsapp: "5491173568035",
    email: "telloagustinadriel@gmail.com",
    location: "Buenos Aires, Argentina",
    siteUrl: "https://adrev.vercel.app",
  },

  navLinks: [
    { href: "/", label: "Inicio" },
    { href: "/desarrollo-web", label: "Desarrollo Web" },
    { href: "/pos-escritorio", label: "POS Escritorio" },
    { href: "/pos-online", label: "POS Web" },
  ] as NavLinkItem[],

  legalLinks: [
    { href: "/privacidad", label: "Política de Privacidad" },
    { href: "/terminos", label: "Términos y Condiciones" },
  ] as NavLinkItem[],

  webPlans: [
    {
      id: "landing-pro",
      tier: "INICIAL",
      name: "Página Web de Presentación",
      tagline:
        "Ideal para mostrar tus servicios en Google o redes y recibir consultas directas por WhatsApp o email.",
      priceARS: 180000,
      priceUSD: 160,
      deliveryTime: "5 a 7 días hábiles",
      idealFor: "Profesionales, emprendimientos, comercios y servicios locales.",
      features: [
        "Diseño adaptado a celulares, tablets y computadoras",
        "Carga rápida optimizada para Google (SEO base)",
        "Botón de WhatsApp y formulario de contacto protegido",
        "Secciones claras de servicios, beneficios y consultas",
        "Certificado de seguridad HTTPS incluido",
      ],
      paymentPlan: "50% al iniciar · 50% contra entrega final",
    },
    {
      id: "corporate-ecom",
      tier: "PROFESIONAL",
      name: "Web con Catálogo de Productos",
      tagline:
        "Mostrá todo lo que vendés con fotos, buscador por rubros y carrito con pedido listo a WhatsApp.",
      priceARS: 420000,
      priceUSD: 380,
      deliveryTime: "10 a 14 días hábiles",
      idealFor: "Comercios minoristas, marcas de indumentaria y distribuidores chicos.",
      features: [
        "Catálogo completo con buscador rápido y categorías",
        "Carrito de compras con resumen ordenado a WhatsApp",
        "Múltiples secciones (Inicio, Catálogo, Nosotros, Contacto)",
        "Configuración con tu propio dominio (.com o .com.ar)",
        "Sin comisiones por venta ni cuotas de plataformas",
      ],
      paymentPlan: "50% anticipo · 25% avance · 25% al publicar",
    },
    {
      id: "b2b-whitelabel",
      tier: "MAYORISTAS Y DISTRIBUIDORAS",
      name: "Catálogo Mayorista con Doble Lista",
      tagline:
        "Pensado para distribuidoras que trabajan con precio por bulto, precio por unidad y actualización rápida.",
      priceARS: 780000,
      priceUSD: 690,
      deliveryTime: "14 a 20 días hábiles",
      idealFor: "Distribuidoras de alimentos, bebidas, limpieza, fiambres o ferreterías.",
      popular: true,
      features: [
        "Doble precio automático: por bulto cerrado y por unidad",
        "Soporte para artículos pesables por kilo",
        "Actualización masiva de precios subiendo tu planilla Excel",
        "Control de compra mínima configurable",
        "Pedidos largos rápidos desde el celular sin trabarse",
      ],
      paymentPlan: "40% anticipo · 30% entrega de prueba · 30% al publicar",
    },
    {
      id: "enterprise-custom",
      tier: "A MEDIDA",
      name: "Plataforma Web con Cuentas de Clientes",
      tagline:
        "Sistemas a medida con acceso privado, listas diferenciadas por cliente y ruteo de vendedores.",
      priceARS: 1200000,
      priceUSD: 1050,
      deliveryTime: "25 a 35 días hábiles",
      idealFor: "Empresas, franquicias y distribuidoras con equipo de vendedores.",
      features: [
        "Inicio de sesión seguro para clientes registrados",
        "Listas de precios privadas según tipo de cliente",
        "Derivación de pedidos por zona o vendedor asignado",
        "Generación de presupuestos en PDF con tu logo",
        "Panel de administración y base de datos en la nube",
      ],
      paymentPlan: "Plan por etapas según hitos acordados",
    },
  ] as WebPlan[],

  addonModules: [
    {
      id: "mod-sheets",
      name: "Actualización desde Excel / Google Sheets",
      description:
        "Cambiá precios y disponibilidad de cientos de productos en segundos.",
      priceARS: 120000,
      priceUSD: 110,
      category: "automation",
    },
    {
      id: "mod-dual-price",
      name: "Doble Lista de Precios (Mayorista / Minorista)",
      description:
        "Aplica el precio por cantidad automáticamente cuando el cliente suma bultos.",
      priceARS: 150000,
      priceUSD: 135,
      category: "b2b",
    },
    {
      id: "mod-vendors",
      name: "Ruteo de Pedidos por Zona o Vendedor",
      description:
        "Cada cliente elige su localidad y el pedido llega al WhatsApp del vendedor correspondiente.",
      priceARS: 160000,
      priceUSD: 140,
      category: "b2b",
    },
    {
      id: "mod-login",
      name: "Cuentas de Clientes con Usuario y Contraseña",
      description:
        "Acceso privado para ver precios mayoristas e historial de pedidos.",
      priceARS: 280000,
      priceUSD: 250,
      category: "auth",
    },
    {
      id: "mod-pdf",
      name: "Generador de Presupuestos en PDF",
      description:
        "Descarga de presupuestos y remitos con los datos y el logo de tu negocio.",
      priceARS: 90000,
      priceUSD: 80,
      category: "automation",
    },
  ] as AddonModule[],

  posPlans: [
    {
      id: "pos-mensual",
      name: "Licencia Mensual de Mostrador",
      badge: "SIN INVERSIÓN INICIAL",
      priceARS: 30000,
      priceUSD: 28,
      billingType: "por mes",
      description:
        "Programa instalado en tu computadora. Cobrás rápido en mostrador incluso si se corta internet.",
      features: [
        "Funciona 100% sin internet en tu PC con Windows",
        "Ventas por unidad y productos pesables por kilo o gramos",
        "Alertas automáticas cuando te queda poco stock",
        "Tickets y comprobantes en PDF con el logo de tu local",
        "Soporte técnico y mejoras incluidas",
      ],
    },
    {
      id: "pos-perpetuo",
      name: "Licencia Definitiva (Pago Único)",
      badge: "MÁS ELEGIDO · SIN ALQUILER",
      priceARS: 240000,
      priceUSD: 210,
      billingType: "pago único",
      description:
        "Lo abonás una sola vez y el programa queda instalado en tu local sin abonos mensuales obligatorios.",
      highlighted: true,
      features: [
        "Todo lo incluido en la licencia mensual sin vencimiento",
        "Perfiles separados para Dueño y Empleados",
        "Registro de auditoría de ventas, anulaciones y ajustes de stock",
        "Exportación de reportes de ventas y caja a Excel",
        "Personalización con el nombre y logo de tu comercio",
      ],
    },
  ] as PosPlan[],

  cloudPosPlans: [
    {
      id: "cloud-starter",
      name: "Plan Web Inicial",
      badge: "SIN INSTALAR NADA",
      priceARS: 18000,
      priceUSD: 16,
      billingType: "por mes",
      description:
        "Entrás desde el navegador en tu celular, tablet o PC para llevar caja, ventas y stock al día.",
      features: [
        "Acceso online desde cualquier navegador sin descargas",
        "Apertura, movimientos y cierre de caja diario",
        "Aumento de precios por rubro o porcentaje en segundos",
        "Compatible con lector de código de barras USB",
        "Respaldo automático de tus datos en la nube",
      ],
    },
    {
      id: "cloud-pro",
      name: "Plan Web Comercio Completo",
      badge: "CONTROL EN TIEMPO REAL",
      priceARS: 34000,
      priceUSD: 30,
      billingType: "por mes",
      description:
        "Pensado para negocios con empleados que necesitan controlar cajas y ventas en vivo desde cualquier lugar.",
      highlighted: true,
      features: [
        "Varios usuarios cobrando en simultáneo con stock sincronizado",
        "Seguimiento de caja y ventas del día desde el teléfono",
        "Cuentas corrientes de clientes (libreta digital)",
        "Medios de pago combinados: efectivo, transferencia, QR y tarjeta",
        "Reportes descargables a Excel",
      ],
    },
  ] as PosPlan[],
};