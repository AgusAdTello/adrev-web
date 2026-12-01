import { NextRequest, NextResponse } from "next/server";
import { brandConfig } from "@/config/brandConfig";

// Límite de peticiones en memoria por IP (5 envíos cada 15 minutos)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_MAX_ENTRIES = 1000;
const MAX_IP_KEY_LENGTH = 64;
const MAX_BODY_BYTES = 16_384;
const ipHits = new Map<string, { count: number; resetAt: number }>();

const ALLOWED_SERVICES = new Set([
  "Página Web / Catálogo",
  "POS Escritorio (Sin internet)",
  "POS Web (Online)",
  "Otra consulta",
]);

function getClientIp(req: NextRequest): string {
  const vercelIp = req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
  if (vercelIp) return vercelIp.slice(0, MAX_IP_KEY_LENGTH);

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, MAX_IP_KEY_LENGTH);

  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (forwarded) return forwarded.slice(0, MAX_IP_KEY_LENGTH);

  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, value] of ipHits) {
    if (now > value.resetAt) {
      ipHits.delete(key);
    }
  }

  const entry = ipHits.get(ip);

  if (!entry) {
    if (ipHits.size >= RATE_LIMIT_MAX_ENTRIES) {
      const oldestKey = ipHits.keys().next().value;
      if (oldestKey !== undefined) {
        ipHits.delete(oldestKey);
      }
    }
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Demasiados intentos en poco tiempo. Esperá unos minutos o escribinos por WhatsApp.",
        },
        { status: 429 }
      );
    }

    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader !== null) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          { error: "La solicitud excede el tamaño máximo permitido." },
          { status: 413 }
        );
      }
    }

    const rawBody = await req.text().catch(() => null);
    if (rawBody === null) {
      return NextResponse.json(
        { error: "Los datos enviados no son válidos." },
        { status: 400 }
      );
    }
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "La solicitud excede el tamaño máximo permitido." },
        { status: 413 }
      );
    }

    let body: Record<string, unknown> | null = null;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        body = parsed as Record<string, unknown>;
      }
    } catch {
      body = null;
    }
    if (!body) {
      return NextResponse.json(
        { error: "Los datos enviados no son válidos." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const service = typeof body.service === "string" ? body.service.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const website = typeof body.website === "string" ? body.website.trim() : "";
    const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;

    // 1. Trampa invisible contra bots (honeypot) y envío demasiado rápido (< 2s)
    if (website.length > 0 || (startedAt > 0 && Date.now() - startedAt < 2000)) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // 2. Validación estricta de campos
    const fieldErrors: Record<string, string> = {};

    if (name.length < 2 || name.length > 80) {
      fieldErrors.name = "Ingresá tu nombre (entre 2 y 80 caracteres).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email.length > 120 || !emailRegex.test(email)) {
      fieldErrors.email = "Ingresá un correo electrónico válido.";
    }

    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = "Seleccioná una opción válida.";
    }

    if (message.length < 10 || message.length > 1500) {
      fieldErrors.message =
        "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        { error: "Revisá los campos marcados.", fieldErrors },
        { status: 400 }
      );
    }

    // 3. Envío de correo mediante Resend (clave solo en servidor)
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || brandConfig.brand.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "ADREV Web <onboarding@resend.dev>";

    if (!apiKey) {
      console.error("[contact] Falta configurar RESEND_API_KEY en el servidor.");
      return NextResponse.json(
        {
          error:
            "El servicio de correo no está disponible en este momento. Por favor, escribinos por WhatsApp.",
        },
        { status: 503 }
      );
    }

    const htmlBody = `
      <div style="font-family: sans-serif; color: #111815; line-height: 1.6;">
        <h2 style="color: #006239; margin-bottom: 12px;">Nueva consulta desde ADREV</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
        <p><strong>Interés:</strong> ${escapeHtml(service)}</p>
        <hr style="border: 0; border-top: 1px solid #dce5e0; margin: 16px 0;" />
        <p><strong>Mensaje:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `;

    const safeSubjectName = name.replace(/[\r\n]+/g, " ").trim();

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[ADREV] Consulta de ${safeSubjectName} - ${service}`,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      console.error("[contact] Error del proveedor de correo:", resendRes.status);
      return NextResponse.json(
        {
          error:
            "No pudimos enviar tu consulta en este momento. Intentá nuevamente o escribinos por WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    // Nunca exponer detalles internos al navegador
    return NextResponse.json(
      { error: "Ocurrió un error inesperado. Intentá de nuevo más tarde." },
      { status: 500 }
    );
  }
}