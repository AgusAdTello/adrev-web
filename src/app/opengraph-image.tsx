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
          background: "#090c10",
          color: "#f0f4f8",
          fontFamily: "sans-serif",
          borderTop: "10px solid #38bdf8",
        }}
      >
        {/* Cabecera */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 26,
              background: "#38bdf8",
              color: "#090c10",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>
            ADREV
          </span>
        </div>

        {/* Propuesta principal */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 980,
            }}
          >
            Páginas Web y Sistemas POS para comercios y distribuidoras
          </div>
          <div style={{ fontSize: 26, color: "#94a3b8", maxWidth: 920 }}>
            Catálogos online, ADREV-ON multi-sucursal y POS Escritorio sin internet.
          </div>
        </div>

        {/* Pie */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(226, 238, 250, 0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#7dd3fc",
            fontWeight: 600,
          }}
        >
          <span>adrev.vercel.app · adrev-on.vercel.app</span>
          <span style={{ color: "#94a3b8", fontWeight: 500 }}>
            Buenos Aires, Argentina
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
