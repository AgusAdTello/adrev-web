import { ImageResponse } from "next/og";

export const alt =
  "ADREV — Páginas Web, Catálogos Mayoristas y Sistemas POS (ADREV-ON y Escritorio)";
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
          background: "#f6f5f0",
          color: "#141413",
          fontFamily: "sans-serif",
          borderTop: "10px solid #141413",
        }}
      >
        {/* Cabecera */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: "#141413",
              color: "#f6f5f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
            ADREV
          </span>
        </div>

        {/* Propuesta principal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.8,
              maxWidth: 980,
            }}
          >
            Páginas web y sistemas de ventas hechos para trabajar sin vueltas
          </div>
          <div style={{ fontSize: 25, color: "#585752", maxWidth: 900 }}>
            Catálogos mayoristas, ADREV-ON multi-sucursal y POS Escritorio sin
            internet.
          </div>
        </div>

        {/* Pie */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(20, 20, 19, 0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#1d4ed8",
            fontWeight: 600,
          }}
        >
          <span>adrev.vercel.app · adrev-on.vercel.app</span>
          <span style={{ color: "#585752", fontWeight: 500 }}>
            Buenos Aires, Argentina
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
