"use client";

import { useState } from "react";
import { contactEmail, contactProjectTypes, directEmailSubject } from "@/lib/constants";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FormEvent, ReactNode } from "react";

type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

const directMailto = `mailto:${contactEmail}?subject=${encodeURIComponent(directEmailSubject)}`;

export function ContactSection() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [copyStatus, setCopyStatus] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("Email copiado");
      window.setTimeout(() => setCopyStatus(""), 2500);
    } catch {
      setCopyStatus("No se pudo copiar automáticamente");
      window.setTimeout(() => setCopyStatus(""), 3000);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const projectType = String(formData.get("projectType") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};

    if (!name) {
      nextErrors.name = "Escribe tu nombre.";
    }

    if (!email) {
      nextErrors.email = "Escribe tu email.";
    }

    if (!message) {
      nextErrors.message = "Cuéntame brevemente qué necesitas.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const subject = `Nueva consulta desde portafolio - ${projectType}`;
    const body = [
      `Nombre: ${name}`,
      `Email: ${email}`,
      `Tipo de proyecto: ${projectType}`,
      "",
      "Mensaje:",
      message,
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contacto" className="animate-section bg-ink py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Contacto"
              title="Hablemos de tu API, integración o sistema interno."
              description="Cuéntame qué proceso necesitas mejorar, qué sistema quieres conectar o qué solución backend estás planificando."
            />
            <div className="mt-8 rounded-lg border border-signal/20 bg-signal/[0.08] p-5">
              <p className="text-sm font-semibold text-white">También puedes escribirme directamente a:</p>
              <a
                href={directMailto}
                className="mt-3 block break-all text-base font-semibold text-signal transition hover:text-[#72e4d9]"
              >
                {contactEmail}
              </a>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a className={buttonStyles("primary", "w-full sm:w-auto")} href={directMailto} aria-label="Enviar correo directo a Otilio Mercedes">
                  Enviar correo
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={buttonStyles("secondary", "w-full sm:w-auto")}
                  aria-label="Copiar email de Otilio Mercedes"
                >
                  Copiar email
                </button>
              </div>
              <p className="mt-3 min-h-5 text-sm font-medium text-moss" aria-live="polite">
                {copyStatus}
              </p>
            </div>

            <div className="mt-8 rounded-lg border border-white/10 bg-white/[0.045] p-5">
              <p className="text-sm font-semibold text-white">Preparado para integrar después con:</p>
              <p className="mt-3 text-sm leading-7 text-muted">
                API Route de Next.js, Resend, Nodemailer, un email service o cualquier backend externo.
              </p>
            </div>
          </div>

          <form
            className="rounded-lg border border-white/10 bg-graphite p-6 shadow-soft md:p-8"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nombre" id="name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="form-field"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </Field>

              <Field label="Email" id="email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="form-field"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
              </Field>
            </div>

            <Field label="Tipo de proyecto" id="projectType" className="mt-5">
              <select id="projectType" name="projectType" className="form-field">
                {contactProjectTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </Field>

            <Field label="Mensaje" id="message" className="mt-5" error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={6}
                className="form-field resize-y"
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
            </Field>

            <button
              type="submit"
              className={buttonStyles("primary", "mt-6 w-full sm:w-auto")}
              aria-label="Solicitar conversación por correo con los datos del formulario"
            >
              Solicitar conversación
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  id,
  children,
  className = "",
  error,
}: {
  label: string;
  id: string;
  children: ReactNode;
  className?: string;
  error?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-mist">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#ffb4a8]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
