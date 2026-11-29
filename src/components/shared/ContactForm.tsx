"use client";

import { useState, useRef } from "react";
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
  "POS Escritorio (Sin internet)",
  "POS Web (Online)",
  "Otra consulta",
];

export function ContactForm() {
  const router = useRouter();
  const startedAtRef = useRef<number>(Date.now());

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Campo trampa invisible (honeypot)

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
      errors.message = "Contanos brevemente qué necesitás (mínimo 10 caracteres).";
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
          startedAt: startedAtRef.current,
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
        {/* Nombre */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="text-xs font-semibold text-foreground block"
          >
            Nombre y apellido
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name)
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Ej. Martín Gómez"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            className={`w-full px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 ${
              fieldErrors.name ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.name && (
            <p
              id="error-name"
              role="alert"
              className="text-xs text-destructive flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{fieldErrors.name}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="text-xs font-semibold text-foreground block"
          >
            Tu correo electrónico
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email)
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="ejemplo@correo.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            className={`w-full px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 ${
              fieldErrors.email ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.email && (
            <p
              id="error-email"
              role="alert"
              className="text-xs text-destructive flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{fieldErrors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Qué necesita */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-service"
          className="text-xs font-semibold text-foreground block"
        >
          ¿Qué estás buscando?
        </label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 cursor-pointer"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Mensaje */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="text-xs font-semibold text-foreground block"
        >
          Contame sobre tu negocio o proyecto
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
            if (fieldErrors.message)
              setFieldErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Ej. Tengo un almacén/distribuidora y quiero una página web con catálogo o un sistema para cobrar en mostrador..."
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "error-message" : undefined}
          className={`w-full px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y ${
            fieldErrors.message ? "border-destructive" : "border-border"
          }`}
        />
        {fieldErrors.message && (
          <p
            id="error-message"
            role="alert"
            className="text-xs text-destructive flex items-center gap-1"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{fieldErrors.message}</span>
          </p>
        )}
      </div>

      {/* Error general del servidor */}
      {serverError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-[11px] text-muted-foreground">
          Al enviar aceptás nuestra{" "}
          <Link href="/privacidad" className="underline hover:text-foreground">
            Política de Privacidad
          </Link>
          .
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-primary hover:bg-primary-hover disabled:opacity-60 text-primary-foreground font-semibold text-sm px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Enviar consulta</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}