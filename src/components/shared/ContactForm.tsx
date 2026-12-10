"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Send, AlertCircle, Loader2 } from "lucide-react";

interface FieldErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  "Página Web / Catálogo",
  "ADREV-ON (POS Web Online)",
  "POS Escritorio (Sin internet)",
  "Otra consulta",
];

export function ContactForm() {
  const router = useRouter();
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateClient = (): FieldErrors => {
    const errors: FieldErrors = {};

    if (name.trim().length < 2) {
      errors.name = "Ingresá tu nombre (mínimo 2 caracteres).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      errors.email = "Ingresá un correo electrónico válido.";
    }

    if (message.trim().length < 10) {
      errors.message =
        "Contanos brevemente qué necesitás (mínimo 10 caracteres).";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          service,
          message,
          website,
          startedAt: startedAtRef.current || Date.now() - 3000,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error ||
            "No pudimos enviar tu mensaje. Probá de nuevo o escribinos por WhatsApp."
        );
        return;
      }

      router.push("/gracias");
    } catch {
      setServerError(
        "Error de conexión. Verificá tu internet e intentá nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      {/* Campo trampa oculto para bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Sitio web</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="text-xs font-medium text-foreground block"
          >
            Nombre y apellido
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            placeholder="Martín Gómez"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            className={`h-11 w-full px-3.5 rounded-xl bg-background/70 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              fieldErrors.name ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.name ? (
            <p
              id="error-name"
              role="alert"
              className="text-xs text-destructive flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              <span>{fieldErrors.name}</span>
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="text-xs font-medium text-foreground block"
          >
            Correo electrónico
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="nombre@empresa.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            className={`h-11 w-full px-3.5 rounded-xl bg-background/70 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
              fieldErrors.email ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.email ? (
            <p
              id="error-email"
              role="alert"
              className="text-xs text-destructive flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              <span>{fieldErrors.email}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-service"
          className="text-xs font-medium text-foreground block"
        >
          Qué estás buscando
        </label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="h-11 w-full px-3.5 rounded-xl bg-background/70 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="text-xs font-medium text-foreground block"
        >
          Detalle de tu negocio o proyecto
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          maxLength={1500}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) {
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          placeholder="Contanos si necesitás una web, un catálogo mayorista o un sistema para cobrar en mostrador."
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "error-message" : undefined}
          className={`w-full p-3.5 rounded-xl bg-background/70 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y ${
            fieldErrors.message ? "border-destructive" : "border-border"
          }`}
        />
        {fieldErrors.message ? (
          <p
            id="error-message"
            role="alert"
            className="text-xs text-destructive flex items-center gap-1.5"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            <span>{fieldErrors.message}</span>
          </p>
        ) : null}
      </div>

      {serverError ? (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-muted-foreground">
          Al enviar aceptás nuestra{" "}
          <Link
            href="/privacidad"
            className="inline-flex min-h-8 items-center underline hover:text-foreground"
          >
            Política de Privacidad
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 auto-contrast-accent disabled:opacity-60 font-semibold text-sm px-6 py-2.5 rounded-full inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} />
              <span>Enviando</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" strokeWidth={1.75} />
              <span>Enviar consulta</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
