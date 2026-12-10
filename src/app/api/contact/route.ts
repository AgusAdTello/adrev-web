import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { brandConfig } from "@/config/brandConfig";

// Límite de peticiones en memoria por IP (5 envíos cada 15 minutos)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_MAX_ENTRIES = 1000;
const MAX_IP_KEY_LENGTH = 64;
const MAX_BODY_BYTES = 16_384;
const MIN_FORM_FILL_MS = 2000;
const MAX_CLOCK_SKEW_MS = 60_000;
const ipHits = new Map<string, { count: number; resetAt: number }>();

const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Ingresá tu nombre (entre 2 y 80 caracteres).")
      .max(80, "Ingresá tu nombre (entre 2 y 80 caracteres)."),
    email: z
      .string()
      .trim()
      .max(120, "Ingresá un correo electrónico válido.")
      .email("Ingresá un correo electrónico válido."),
    service: z.enum(
      [
        "Página Web / Catálogo",
        "ADREV-ON (POS Web Online)",
        "POS Escritorio (Sin internet)",
        "POS Web (Online)",
        "Otra consulta",
      ],
      {
        message: "Seleccioná una opción válida.",
      }
    ),
    message: z
      .string()
      .trim()
      .min(10, "Contanos un poco más sobre tu proyecto (mínimo 10 caracteres).")
      .max(1500, "El mensaje no puede superar los 1500 caracteres."),
    website: z.string().trim().max(200).optional().default(""),
    startedAt: z.number().finite().optional().default(0),
  })
  .strict();

function jsonNoStore(body: unknown, status: number): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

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

function isAllowedOrigin(req: NextRequest): boolean {
  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const candidate = originHeader || refererHeader;

  if (!candidate) {
    return process.env.NODE_ENV !== "production";
  }

  let parsedOrigin: string;
  try {
    parsedOrigin = new URL(candidate).origin;
  } catch {
    return false;
  }

  const allowedOrigins = new Set<string>([
    new URL(brandConfig.brand.siteUrl).origin,
  ]);

  if (process.env.VERCEL_URL) {
    allowedOrigins.add(`https://${process.env.VERCEL_URL}`);
  }
  if (process.env.VERCEL_BRANCH_URL) {
    allowedOrigins.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  }

  const host = req.headers.get("host")?.trim();
  if (host) {
    if (process.env.NODE_ENV !== "production") {
      allowedOrigins.add(`http://${host}`);
      allowedOrigins.add(`https://${host}`);
    } else {
      allowedOrigins.add(`https://${host}`);
    }
  }

  if (process.env.NODE_ENV !== "production") {
    allowedOrigins.add("http://localhost:3000");
    allowedOrigins.add("http://127.0.0.1:3000");
  }

  return allowedOrigins.has(parsedOrigin);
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
    if (!isAllowedOrigin(req)) {
      return jsonNoStore({ error: "Origen no autorizado." }, 403);
    }

    const contentType = req.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
      return jsonNoStore(
        { error: "Formato de solicitud no compatible. Se esperaba JSON." },
        415
      );
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return jsonNoStore(
        {
          error:
            "Demasiados intentos en poco tiempo. Esperá unos minutos o escribinos por WhatsApp.",
        },
        429
      );
    }

    const contentLengthHeader = req.headers.get("content-length");
    if (contentLengthHeader !== null) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return jsonNoStore(
          { error: "La solicitud excede el tamaño máximo permitido." },
          413
        );
      }
    }

    const rawBody = await req.text().catch(() => null);
    if (rawBody === null) {
      return jsonNoStore({ error: "Los datos enviados no son válidos." }, 400);
    }
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return jsonNoStore(
        { error: "La solicitud excede el tamaño máximo permitido." },
        413
      );
    }

    let rawJson: unknown = null;
    try {
      rawJson = JSON.parse(rawBody);
    } catch {
      return jsonNoStore({ error: "Los datos enviados no son válidos." }, 400);
    }

    const parsed = contactSchema.safeParse(rawJson);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return jsonNoStore(
        { error: "Revisá los campos marcados.", fieldErrors },
        400
      );
    }

    const { name, email, service, message, website, startedAt } = parsed.data;
    const now = Date.now();

    // Trampa invisible contra bots (honeypot), falta de marca temporal o envío demasiado rápido
    if (
      website.length > 0 ||
      startedAt <= 0 ||
      now - startedAt < MIN_FORM_FILL_MS ||
      startedAt > now + MAX_CLOCK_SKEW_MS
    ) {
      return jsonNoStore({ ok: true }, 200);
    }

    // Envío de correo mediante Resend (clave solo en servidor)
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || brandConfig.brand.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "ADREV Web <onboarding@resend.dev>";

    if (!apiKey) {
      console.error("[contact] Falta configurar RESEND_API_KEY en el servidor.");
      return jsonNoStore(
        {
          error:
            "El servicio de correo no está disponible en este momento. Por favor, escribinos por WhatsApp.",
        },
        503
      );
    }

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
        <h2 style="color: #0284c7; margin: 0 0 16px; font-size: 18px;">Nueva consulta desde ADREV</h2>
        <p style="margin: 4px 0;"><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Correo:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 4px 0;"><strong>Interés:</strong> ${escapeHtml(service)}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="margin: 0 0 6px;"><strong>Mensaje:</strong></p>
        <p style="white-space: pre-wrap; margin: 0; color: #334155;">${escapeHtml(message)}</p>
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
      return jsonNoStore(
        {
          error:
            "No pudimos enviar tu consulta en este momento. Intentá nuevamente o escribinos por WhatsApp.",
        },
        502
      );
    }

    return jsonNoStore({ ok: true }, 200);
  } catch {
    return jsonNoStore(
      { error: "Ocurrió un error inesperado. Intentá de nuevo más tarde." },
      500
    );
  }
}
