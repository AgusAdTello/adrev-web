import { ImageResponse } from "next/og";
import { AdrevLogo } from "@/components/brand/AdrevLogo";

export const alt =
  "adrev. — Páginas Web, Catálogos Mayoristas y Sistemas POS (adrev.on y adrev.pos)";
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
          background: "#121315",
          color: "#efede7",
          fontFamily: "sans-serif",
        }}
      >
        {/* Banda Superior Carbón */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 72px 44px 72px",
            borderBottom: "1px solid rgba(239, 237, 231, 0.16)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <AdrevLogo
              variant="full"
              textColor="#efede7"
              accentColor="#e03116"
              width={255}
              height={74}
            />
            <span
              style={{
                fontSize: 18,
                color: "#a09e96",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Web & Sistemas POS
            </span>
          </div>

          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -1.6,
              maxWidth: 980,
              color: "#efede7",
            }}
          >
            Páginas web y sistemas de ventas hechos para trabajar sin vueltas.
          </div>
        </div>

        {/* Banda Inferior Piedra */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 72px",
            background: "#e6e3da",
            color: "#141413",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>Catálogos mayoristas · adrev.on online · adrev.pos Windows</span>
          <span style={{ color: "#e03116", fontWeight: 700 }}>
            adrev.vercel.app
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
