"use client";

import { useState } from "react";
import Link from "next/link";
import { brandConfig } from "@/config/brandConfig";
import { useApp } from "@/context/AppContext";
import {
  Globe,
  Monitor,
  Cloud,
  ArrowRight,
  Check,
  CheckCircle2,
  Calculator,
  Search,
  ShoppingCart,
  Receipt,
  Scale,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const { formatPrice } = useApp();
  const [activeTab, setActiveTab] = useState<"catalogo" | "pos">("catalogo");
  const [demoCartQty, setDemoCartQty] = useState(3);

  return (
    <div className="relative min-h-screen">
      {/* Resplandor ambiental bordó oscuro de fondo */}
      <div className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-rose-950/20 blur-[150px] rounded-full" />
      <div className="pointer-events-none absolute top-[750px] -right-40 w-[450px] h-[450px] bg-rose-950/20 blur-[160px] rounded-full" />

      {/* 1. HERO CON CUADRÍCULA ESTILO TWEAKCN */}
      <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-24 border-b border-border overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid mask-radial-hero pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          {/* Badge con pulso bordó */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-rose-500/20 bg-rose-950/30 text-rose-300 text-xs font-semibold backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span>SOFTWARE FACTORY · PLATAFORMAS COMERCIALES</span>
          </div>

          {/* TÍTULO PRINCIPAL (Sin subrayado, con tipografía técnica y serif cursiva) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-foreground">
            Desarrollá Tu{" "}
            <span className="font-serif italic font-normal text-rose-200/90">
              Próximo
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-500 to-rose-700 font-black">
              Sistema & Web
            </span>{" "}
            Comercial
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
            En <strong className="text-foreground">{brandConfig.brand.name}</strong> desarrollamos páginas web que venden por internet y sistemas de cobro para mostrador que nunca se traban.
          </p>

          {/* Botones de acción principales */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/desarrollo-web"
              className="bg-rose-700 hover:bg-rose-600 text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-[0_0_25px_rgba(190,18,60,0.3)] flex items-center gap-2 transition-all hover:scale-105"
            >
              <span>Ver Páginas y Catálogos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/pos-escritorio"
              className="glass-panel hover:bg-white/[0.04] text-foreground font-semibold text-sm px-7 py-3.5 rounded-full transition-all"
            >
              Ver Sistema para Local
            </Link>
          </div>

          {/* Píldoras inferiores de verificación */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs font-medium text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-rose-500 stroke-[3]" />
              <span>Simuladores Interactivos en Vivo</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-rose-500 stroke-[3]" />
              <span>Sistemas con y sin internet</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-rose-500 stroke-[3]" />
              <span>Código propio sin comisiones por venta</span>
            </div>
          </div>

          {/* 2. VENTANA DE SOFTWARE INTERACTIVA EN EL HERO (PROFUNDIDAD VISUAL) */}
          <div className="pt-8 max-w-4xl mx-auto">
            <div className="glass-panel-glow rounded-2xl overflow-hidden border border-border shadow-2xl text-left">
              {/* Barra superior de la consola */}
              <div className="px-4 py-3 bg-black/40 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-zinc-600/60" />
                  <span className="w-3 h-3 rounded-full bg-zinc-600/60" />
                  <span className="text-[11px] font-mono text-zinc-400 ml-2">adrev-terminal v2.5</span>
                </div>

                {/* Alternador de demostración en vivo */}
                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-border text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveTab("catalogo")}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === "catalogo"
                        ? "bg-rose-700 text-white shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    Catálogo Mayorista
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("pos")}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === "pos"
                        ? "bg-rose-700 text-white shadow-sm"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    Terminal de Mostrador
                  </button>
                </div>
              </div>

              {/* Contenido dinámico */}
              <div className="p-6 bg-gradient-to-b from-transparent to-black/30 space-y-4">
                {activeTab === "catalogo" ? (
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/[0.02] p-3 rounded-xl border border-border text-xs">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <Search className="w-4 h-4 text-rose-500" />
                        <span>Búsqueda instantánea en más de 700 artículos</span>
                      </div>
                      <span className="text-[11px] font-mono text-rose-300 bg-rose-950/40 border border-rose-500/20 px-2.5 py-0.5 rounded-full">
                        Actualización por Excel: Activa
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl bg-white/[0.02] border border-border flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start text-xs">
                            <span className="text-zinc-400 font-mono text-[10px]">CÓD: BAR-041</span>
                            <span className="text-rose-400 font-semibold text-[11px]">⚖️ Pesable x Kg</span>
                          </div>
                          <h4 className="font-bold text-sm text-foreground mt-1">Muzzarella Cilindro Barraza</h4>
                        </div>
                        <div className="mt-4 flex items-center justify-between pt-2 border-t border-border">
                          <div>
                            <span className="text-[10px] text-zinc-400 block">X CANTIDAD (P2)</span>
                            <span className="font-black text-rose-400 text-sm">$10.870/kg</span>
                          </div>
                          <div className="flex items-center gap-2 bg-black/40 rounded-lg p-1 border border-border">
                            <button
                              type="button"
                              onClick={() => setDemoCartQty(Math.max(1, demoCartQty - 1))}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 text-xs"
                            >
                              -
                            </button>
                            <span className="text-xs font-mono font-bold w-4 text-center">{demoCartQty}</span>
                            <button
                              type="button"
                              onClick={() => setDemoCartQty(demoCartQty + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-white/10 text-xs"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-rose-400 text-xs font-bold">
                            <ShoppingCart className="w-4 h-4" />
                            <span>Pedido armado para WhatsApp</span>
                          </div>
                          <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                            Al sumar bultos, el sistema aplica automáticamente el precio mayorista con descuento.
                          </p>
                        </div>
                        <div className="mt-4 flex justify-between items-center text-xs pt-2 border-t border-rose-500/20">
                          <span className="text-zinc-400">Total calculado:</span>
                          <span className="font-mono font-black text-base text-rose-300">
                            ${(10870 * demoCartQty).toLocaleString("es-AR")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-border space-y-2">
                      <span className="text-[10px] font-mono text-zinc-400 block">CONECTIVIDAD</span>
                      <div className="flex items-center gap-2 text-sm font-bold text-rose-400">
                        <span className="w-2 h-2 rounded-full bg-rose-500" />
                        <span>100% Sin Internet</span>
                      </div>
                      <p className="text-[11px] text-zinc-400">Base local en el disco de tu PC. Nunca se cuelga.</p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-border space-y-2">
                      <span className="text-[10px] font-mono text-zinc-400 block">ALERTAS DE STOCK</span>
                      <div className="flex items-center gap-2 text-sm font-bold text-rose-400">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                        <span>Semáforo de Reposición</span>
                      </div>
                      <p className="text-[11px] text-zinc-400">Avisa en rojo cuando restan 4 o menos unidades.</p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.02] border border-border space-y-2">
                      <span className="text-[10px] font-mono text-zinc-400 block">COMPROBANTES</span>
                      <div className="flex items-center gap-2 text-sm font-bold text-zinc-200">
                        <Receipt className="w-4 h-4 text-rose-500" />
                        <span>Tickets PDF con Logo</span>
                      </div>
                      <p className="text-[11px] text-zinc-400">Emisión instantánea para impresoras térmicas de 58 y 80mm.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CINTA CONTINUA */}
      <div className="border-b border-border bg-black/40 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-12">
          {[
            "Páginas Web Rápidas",
            "Catálogos con Pedido a WhatsApp",
            "Sistemas POS para Mostrador",
            "Cobro por Kilo y Unidad",
            "Control de Caja y Stock",
            "Sin Cuotas Obligatorias ni Comisiones",
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. LAS 3 TARJETAS CON LENGUAJE CLARO Y DIRECTO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500">
            Nuestras Soluciones
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Elegí lo que necesitás para tu negocio
          </h2>
          <p className="text-sm text-muted-foreground">
            Hacé clic en cualquiera de las opciones para ver precios, probar cómo funciona y ver negocios reales que ya lo usan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* TARJETA 1 */}
          <div className="glass-panel-glow rounded-3xl p-8 flex flex-col justify-between hover:border-rose-500/40 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-rose-950/50 text-rose-300 border border-rose-500/20">
                Páginas Web y Catálogos
              </span>
              <h3 className="text-2xl font-black text-foreground">
                Desarrollo Web y catálogos
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mostrá tus productos en internet con fotos y precios actualizados. Tus clientes arman el carrito y te mandan el pedido listo a tu WhatsApp.
              </p>

              <ul className="space-y-2.5 text-xs text-zinc-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Catálogos para mayoristas (precio x bulto y x unidad)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Pedido organizado directo al WhatsApp de tu negocio</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Cambiás precios subiendo tu Excel en 10 segundos</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-baseline justify-between">
              <div>
                <span className="text-xs text-muted-foreground block font-mono">Inversión desde</span>
                <span className="text-xl font-black text-rose-400">{formatPrice(180000, 160)}</span>
              </div>
              <Link
                href="/desarrollo-web"
                className="bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs py-3 px-5 rounded-full shadow-md flex items-center gap-1.5 transition-all"
              >
                <span>Ver Planes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* TARJETA 2 */}
          <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between hover:border-rose-500/40 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <Monitor className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-rose-950/50 text-rose-300 border border-rose-500/20">
                Para tu computadora · Sin Internet
              </span>
              <h3 className="text-2xl font-black text-foreground">
                sistema de gestion de ventas POS Escritorio
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                El programa para cobrar en el mostrador de tu local. Funciona siempre, incluso si se corta internet o la conexión de tu negocio.
              </p>

              <ul className="space-y-2.5 text-xs text-zinc-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>100% independiente de internet (nunca se tilda)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Ideal para fiambrerías, almacenes y químicas (pesa x kilo)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Te avisa cuándo reponer stock y emite tickets con tu logo</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-baseline justify-between">
              <div>
                <span className="text-xs text-muted-foreground block font-mono">Licencia desde</span>
                <span className="text-xl font-black text-rose-400">{formatPrice(30000, 28)}/mes</span>
              </div>
              <Link
                href="/pos-escritorio"
                className="bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs py-3 px-5 rounded-full shadow-md flex items-center gap-1.5 transition-all"
              >
                <span>Probar Demo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* TARJETA 3 */}
          <div className="glass-panel rounded-3xl p-8 flex flex-col justify-between hover:border-rose-500/40 transition-colors">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <Cloud className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-rose-950/50 text-rose-300 border border-rose-500/20">
                100% Online · En Celular o PC
              </span>
              <h3 className="text-2xl font-black text-foreground">
                sistema de gestion de ventas POS Web
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Controlá tus ventas y tu caja desde tu casa o celular en tiempo real, sin instalar programas pesados en la computadora.
              </p>

              <ul className="space-y-2.5 text-xs text-zinc-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Entrás directo desde Chrome en el celular o tablet</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Anotador de clientes que te deben (Libreta de fiados)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>Aumentás precios de un rubro entero con un solo clic</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex items-baseline justify-between">
              <div>
                <span className="text-xs text-muted-foreground block font-mono">Suscripción desde</span>
                <span className="text-xl font-black text-rose-400">{formatPrice(18000, 16)}/mes</span>
              </div>
              <Link
                href="/pos-online"
                className="glass-panel hover:bg-white/[0.04] text-foreground font-semibold text-xs py-3 px-5 rounded-full transition-colors flex items-center gap-1.5"
              >
                <span>Conocer Plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}