import type {
  AddonModule,
  AdrevOnPlan,
  NavLinkItem,
  PosPlan,
  WebPlan,
} from "@/types/agency";

export const brandConfig = {
  brand: {
    name: "ADREV",
    suffix: "Desarrollo Web y Sistemas POS",
    slogan:
      "Páginas web a medida, catálogos mayoristas y sistemas de punto de venta (online con ADREV-ON y offline para PC).",
    whatsapp: "5491173568035",
    email: "info.adrev.arg@gmail.com",
    location: "Buenos Aires, Argentina",
    siteUrl: "https://adrev.vercel.app",
  },

  adrevOn: {
    name: "ADREV-ON",
    url: "https://adrev-on.vercel.app",
    plansUrl: "https://adrev-on.vercel.app/planes",
    registerUrl: "https://adrev-on.vercel.app/registro",
    tagline:
      "POS web y backoffice multi-sucursal para cobrar desde el mostrador, controlar stock y seguir la caja desde el celular.",
    plans: [
      {
        code: "inicial",
        name: "Plan Inicial",
        tagline:
          "Para comercios con 1 o 2 cajas o mostrador más celular del dueño. Incluye 7 días de prueba gratis.",
        baseScreens: 2,
        screensLabel: "2 pantallas simultáneas",
        priceARS: 24000,
        priceUSD: 22,
        includedOwners: 1,
        includedManagers: 1,
        includedEmployees: 2,
        trialDays: 7,
      },
      {
        code: "profesional",
        name: "Plan Profesional",
        tagline:
          "Para negocios con varias cajas, encargados de turno y control en vivo.",
        baseScreens: 5,
        screensLabel: "5 pantallas simultáneas",
        priceARS: 48000,
        priceUSD: 44,
        includedOwners: 1,
        includedManagers: 2,
        includedEmployees: 5,
        highlighted: true,
      },
      {
        code: "corporativo",
        name: "Plan Corporativo",
        tagline:
          "Operaciones de alto volumen, varias sucursales y equipos amplios.",
        baseScreens: 10,
        screensLabel: "10 pantallas base (+5 escalable)",
        priceARS: 89000,
        priceUSD: 80,
        includedOwners: 2,
        includedManagers: 4,
        includedEmployees: 12,
      },
    ] as AdrevOnPlan[],
  },

  navLinks: [
    { href: "/", label: "Inicio" },
    { href: "/desarrollo-web", label: "Desarrollo Web" },
    { href: "/pos-online", label: "ADREV-ON" },
    { href: "/pos-escritorio", label: "POS Escritorio" },
  ] as NavLinkItem[],

  legalLinks: [
    { href: "/privacidad", label: "Política de Privacidad" },
    { href: "/terminos", label: "Términos y Condiciones" },
  ] as NavLinkItem[],

  webPlans: [
    {
      id: "landing-pro",
      tier: "Inicial",
      name: "Página Web de Presentación",
      tagline:
        "Para mostrar tus servicios en Google y recibir consultas directas por WhatsApp o correo.",
      priceARS: 180000,
      priceUSD: 160,
      deliveryTime: "5 a 7 días hábiles",
      idealFor: "Profesionales, emprendimientos y comercios locales.",
      includedAddons: [],
      features: [
        "Diseño adaptado a celulares, tablets y computadoras",
        "Estructura preparada para posicionamiento base en Google",
        "Botón de WhatsApp y formulario de contacto protegido",
        "Secciones claras de servicios, ventajas y consultas",
        "Certificado HTTPS incluido",
      ],
      paymentPlan: "50% al iniciar y 50% contra entrega final",
    },
    {
      id: "corporate-ecom",
      tier: "Profesional",
      name: "Web con Catálogo de Productos",
      tagline:
        "Mostrá lo que vendés con fotos, buscador por rubros y carrito con pedido listo para WhatsApp.",
      priceARS: 420000,
      priceUSD: 380,
      deliveryTime: "10 a 14 días hábiles",
      idealFor: "Comercios minoristas, marcas de indumentaria y distribuidores chicos.",
      includedAddons: [],
      features: [
        "Catálogo completo con buscador rápido y categorías",
        "Carrito con resumen ordenado enviado a WhatsApp",
        "Secciones de inicio, catálogo, nosotros y contacto",
        "Configuración con tu dominio propio (.com o .com.ar)",
        "Sin comisiones por venta ni cuotas mensuales de plataforma",
      ],
      paymentPlan: "50% anticipo, 25% avance y 25% al publicar",
    },
    {
      id: "b2b-whitelabel",
      tier: "Mayoristas y distribuidoras",
      name: "Catálogo Mayorista con Doble Lista",
      tagline:
        "Pensado para distribuidoras que manejan precio por bulto, precio por unidad y carga rápida desde Excel.",
      priceARS: 780000,
      priceUSD: 690,
      deliveryTime: "14 a 20 días hábiles",
      idealFor:
        "Distribuidoras de alimentos, bebidas, limpieza, fiambres o ferreterías.",
      popular: true,
      includedAddons: ["mod-sheets", "mod-dual-price"],
      features: [
        "Doble precio automático por bulto cerrado y por unidad",
        "Soporte para artículos pesables por kilo",
        "Actualización masiva de precios subiendo tu planilla Excel",
        "Control de compra mínima configurable",
        "Pedidos largos ágiles desde el teléfono",
      ],
      paymentPlan: "40% anticipo, 30% versión de prueba y 30% al publicar",
    },
    {
      id: "enterprise-custom",
      tier: "A medida",
      name: "Plataforma Web con Cuentas de Clientes",
      tagline:
        "Sistemas a medida con acceso privado, listas diferenciadas por cliente y derivación a vendedores.",
      priceARS: 1200000,
      priceUSD: 1050,
      deliveryTime: "25 a 35 días hábiles",
      idealFor: "Empresas, franquicias y distribuidoras con equipo de ventas.",
      includedAddons: [
        "mod-sheets",
        "mod-dual-price",
        "mod-vendors",
        "mod-login",
        "mod-pdf",
      ],
      features: [
        "Inicio de sesión privado para clientes registrados",
        "Listas de precios privadas según categoría de cliente",
        "Derivación de pedidos por zona o vendedor asignado",
        "Presupuestos en PDF con el logo de tu empresa",
        "Panel administrativo y base de datos en la nube",
      ],
      paymentPlan: "Plan por etapas según hitos acordados",
    },
  ] as WebPlan[],

  addonModules: [
    {
      id: "mod-sheets",
      name: "Actualización desde Excel o Google Sheets",
      description:
        "Cambiá precios y disponibilidad de cientos de productos en segundos desde tu planilla.",
      priceARS: 120000,
      priceUSD: 110,
      category: "automation",
    },
    {
      id: "mod-dual-price",
      name: "Doble Lista de Precios (Mayorista y Minorista)",
      description:
        "Aplica el valor por cantidad cuando el cliente suma bultos cerrados.",
      priceARS: 150000,
      priceUSD: 135,
      category: "b2b",
    },
    {
      id: "mod-vendors",
      name: "Ruteo de Pedidos por Zona o Vendedor",
      description:
        "Cada cliente elige su localidad y el pedido llega al WhatsApp del vendedor asignado.",
      priceARS: 160000,
      priceUSD: 140,
      category: "b2b",
    },
    {
      id: "mod-login",
      name: "Cuentas de Clientes con Usuario y Contraseña",
      description:
        "Acceso privado para consultar listas mayoristas e historial de pedidos.",
      priceARS: 280000,
      priceUSD: 250,
      category: "auth",
    },
    {
      id: "mod-pdf",
      name: "Generador de Presupuestos en PDF",
      description:
        "Descarga de presupuestos y remitos con los datos y el logo de tu comercio.",
      priceARS: 90000,
      priceUSD: 80,
      category: "automation",
    },
  ] as AddonModule[],

  posPlans: [
    {
      id: "pos-mensual",
      name: "Licencia Mensual de Mostrador",
      badge: "Sin inversión inicial",
      priceARS: 30000,
      priceUSD: 28,
      billingType: "por mes",
      description:
        "Programa instalado en tu PC con Windows. Cobrás rápido en mostrador aunque se corte internet.",
      features: [
        "Funciona 100% offline en tu computadora Windows",
        "Ventas por unidad y productos pesables por kilo o gramos",
        "Alertas automáticas de stock mínimo",
        "Tickets y comprobantes PDF con el logo de tu local",
        "Soporte técnico y mejoras incluidas",
      ],
    },
    {
      id: "pos-perpetuo",
      name: "Licencia Definitiva (Pago Único)",
      badge: "Pago único sin abono",
      priceARS: 240000,
      priceUSD: 210,
      billingType: "pago único",
      description:
        "Lo abonás una vez y el programa queda instalado en tu comercio sin alquileres mensuales obligatorios.",
      highlighted: true,
      features: [
        "Todo lo incluido en la licencia mensual sin vencimiento",
        "Perfiles separados para dueño y empleados",
        "Registro de ventas, anulaciones y ajustes de stock",
        "Exportación de reportes de ventas y caja a Excel",
        "Personalización con nombre y logo de tu local",
      ],
    },
  ] as PosPlan[],
};
