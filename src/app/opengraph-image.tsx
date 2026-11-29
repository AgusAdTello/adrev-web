import { ImageResponse } from "next/og";

export const alt =
  "ADREV — Diseño de Páginas Web y Sistemas de Gestión POS (Offline y Online)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#090b0a",
          color: "#f2f5f3",
          fontFamily: "sans-serif",
          borderTop: "12px solid #006239",
        }}
      >
        {/* Cabecera */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#006239",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
            ADREV
          </span>
        </div>

        {/* Propuesta principal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: -1.5,
              maxWidth: 980,
            }}
          >
            Páginas Web y Sistemas de Gestión para tu negocio
          </div>
          <div style={{ fontSize: 26, color: "#9aa8a1", maxWidth: 920 }}>
            Catálogos online, POS Escritorio sin internet y POS Web en la nube.
          </div>
        </div>

        {/* Pie */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #232d28",
            paddingTop: 24,
            fontSize: 22,
            color: "#20b476",
            fontWeight: 600,
          }}
        >
          <span>adrev.vercel.app</span>
          <span style={{ color: "#9aa8a1", fontWeight: 500 }}>
            Buenos Aires, Argentina
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}