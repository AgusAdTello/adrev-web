"use client";

import { AdrevLogo } from "@/components/brand/AdrevLogo";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#121315",
          color: "#efede7",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "560px",
            border: "1px solid rgba(239,237,231,0.16)",
            backgroundColor: "#17191d",
            padding: "36px",
          }}
        >
          <div style={{ marginBottom: "24px", color: "#efede7" }}>
            <AdrevLogo variant="full" textColor="#efede7" accentColor="#e03116" width={120} height={35} />
          </div>
          <p
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "12px",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#e03116",
              margin: "0 0 8px 0",
            }}
          >
            Fallo crítico de aplicación
          </p>
          <h1 style={{ fontSize: "24px", margin: "0 0 12px 0", lineHeight: 1.2 }}>
            Ocurrió un error inesperado al cargar el sitio.
          </h1>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.6,
              color: "#a09e96",
              margin: "0 0 20px 0",
            }}
          >
            Podés reintentar la carga o volver a la portada principal de adrev.
          </p>
          {error.digest ? (
            <p
              style={{
                fontFamily: "ui-monospace, monospace",
                fontSize: "11px",
                color: "#a09e96",
                margin: "0 0 20px 0",
              }}
            >
              Ref: {error.digest}
            </p>
          ) : null}
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                height: "42px",
                padding: "0 20px",
                backgroundColor: "#efede7",
                color: "#121315",
                border: "none",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Reintentar
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                height: "42px",
                padding: "0 20px",
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid rgba(239,237,231,0.2)",
                color: "#efede7",
                textDecoration: "none",
                fontSize: "13px",
              }}
            >
              Volver al inicio
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
