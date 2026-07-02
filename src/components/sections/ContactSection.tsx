"use client";
// ─────────────────────────────────────────────────────────────────────────────
//  ContactSection — full contact form + details
//  Submits to Formspree. Set the real endpoint in src/lib/constants.ts —
//  see CONTACT_FORM_ENDPOINT for exact instructions.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { Phone, MessageCircle, Mail, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import {
  PHONE_NUMBER, PHONE_NUMBER_HREF, WHATSAPP_NUMBER, EMAIL_ADDRESS,
  RESPONSE_PROMISE, QUOTE_SERVICE_OPTIONS, CONTACT_FORM_ENDPOINT,
} from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20please.`;

type FormState = "idle" | "submitting" | "success" | "error";
type FieldName = "name" | "phone" | "email" | "service" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\s-]{7,20}$/;

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {};

  const name    = String(data.get("name")    ?? "").trim();
  const phone   = String(data.get("phone")   ?? "").trim();
  const email   = String(data.get("email")   ?? "").trim();
  const service = String(data.get("service") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name) errors.name = "Please enter your name.";

  if (!phone) errors.phone = "Please enter a phone number.";
  else if (!PHONE_PATTERN.test(phone)) errors.phone = "Please enter a valid phone number.";

  if (email && !EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";

  if (!service) errors.service = "Please select a service.";

  if (!message) errors.message = "Please tell us a little about your project.";

  return errors;
}

export function ContactSection() {
  const [state, setState]   = useState<FormState>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearFieldError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — real visitors never fill this in. Formspree also recognises
    // a field named "_gotcha" natively and will silently drop the submission,
    // this client-side check just avoids the round-trip for obvious bots.
    if (String(data.get("_gotcha") ?? "").length > 0) {
      setState("success");
      form.reset();
      return;
    }

    const fieldErrors = validate(data);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setState("submitting");
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setState("success");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  function getInputCls(field: FieldName) {
    const base = "w-full px-4 py-3 rounded-lg border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-150 bg-white";
    return errors[field]
      ? `${base} border-red-300 focus:ring-red-400`
      : `${base} border-neutral-200 focus:ring-[#2A9D8F]`;
  }

  function fieldErrorProps(field: FieldName) {
    return errors[field]
      ? { "aria-invalid": "true" as const, "aria-describedby": `${field}-error` }
      : {};
  }

  function FieldError({ field }: { field: FieldName }) {
    if (!errors[field]) return null;
    return (
      <p id={`${field}-error`} role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
        <AlertCircle size={12} strokeWidth={2} aria-hidden="true" />
        {errors[field]}
      </p>
    );
  }

  return (
    <section aria-label="Contact Us" className="section-padding bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* LEFT — details (2/5) */}
          <div className="lg:col-span-2">
            <FadeInUp delay={0}>
              <SectionHeader
                eyebrow="Get in Touch"
                headline="Request a Free Quote"
                subhead="Fill in the form and we'll get back to you within 24 hours. Or contact us directly below."
              />
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <div className="mt-8 space-y-4">
                <a
                  href={PHONE_NUMBER_HREF}
                  className="flex items-center gap-3 p-4 rounded-xl border border-neutral-100 hover:border-[#2A9D8F]/30 transition-colors group"
                  aria-label={`Call ${PHONE_NUMBER}`}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                    aria-hidden="true"
                  >
                    <Phone size={17} style={{ color: "#2A9D8F" }} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 mb-0.5">Call us</p>
                    <p className="font-semibold text-neutral-900 text-sm group-hover:text-[#2A9D8F] transition-colors">
                      {PHONE_NUMBER}
                    </p>
                  </div>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-neutral-100 hover:border-[#2A9D8F]/30 transition-colors group"
                  aria-label="Message us on WhatsApp"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                    aria-hidden="true"
                  >
                    <MessageCircle size={17} style={{ color: "#2A9D8F" }} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 mb-0.5">WhatsApp</p>
                    <p className="font-semibold text-neutral-900 text-sm group-hover:text-[#2A9D8F] transition-colors">
                      Message us instantly
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="flex items-center gap-3 p-4 rounded-xl border border-neutral-100 hover:border-[#2A9D8F]/30 transition-colors group"
                  aria-label={`Email ${EMAIL_ADDRESS}`}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                    aria-hidden="true"
                  >
                    <Mail size={17} style={{ color: "#2A9D8F" }} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 mb-0.5">Email</p>
                    <p className="font-semibold text-neutral-900 text-sm group-hover:text-[#2A9D8F] transition-colors break-all">
                      {EMAIL_ADDRESS}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-neutral-50">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                    aria-hidden="true"
                  >
                    <Clock size={17} style={{ color: "#2A9D8F" }} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-neutral-400 mb-0.5">Response time</p>
                    <p className="font-medium text-neutral-700 text-sm">{RESPONSE_PROMISE}</p>
                  </div>
                </div>
              </div>
            </FadeInUp>
          </div>

          {/* RIGHT — form (3/5) */}
          <FadeInUp delay={0.08} className="lg:col-span-3">
            {state === "success" ? (
              <div
                className="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed p-12 h-full"
                style={{ borderColor: "#2A9D8F" }}
                role="status"
              >
                <CheckCircle size={48} style={{ color: "#2A9D8F" }} strokeWidth={1.5} className="mb-4" aria-hidden="true" />
                <h3 className="font-display font-bold text-neutral-900 text-lg mb-2">Message Sent!</h3>
                <p className="text-neutral-500 text-sm max-w-xs">
                  Thank you for getting in touch. We&apos;ll come back to you within 24 hours.
                </p>
                <button
                  onClick={() => setState("idle")}
                  className="mt-6 text-sm font-medium underline underline-offset-4 transition-colors"
                  style={{ color: "#2A9D8F" }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-neutral-100 p-6 md:p-8 space-y-4"
                style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
                aria-label="Quote request form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Your Name <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="John Smith"
                      className={getInputCls("name")}
                      onChange={() => clearFieldError("name")}
                      {...fieldErrorProps("name")}
                    />
                    <FieldError field="name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                      Phone Number <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="07700 000000"
                      className={getInputCls("phone")}
                      onChange={() => clearFieldError("phone")}
                      {...fieldErrorProps("phone")}
                    />
                    <FieldError field="phone" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Email Address <span className="text-neutral-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    className={getInputCls("email")}
                    onChange={() => clearFieldError("email")}
                    {...fieldErrorProps("email")}
                  />
                  <FieldError field="email" />
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Service Needed <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className={getInputCls("service")}
                    defaultValue=""
                    onChange={() => clearFieldError("service")}
                    {...fieldErrorProps("service")}
                  >
                    <option value="" disabled>Select a service…</option>
                    {QUOTE_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <FieldError field="service" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Tell Us About Your Project <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly describe the work you need — size of area, any specific requirements, your preferred timescale…"
                    className={`${getInputCls("message")} resize-none`}
                    onChange={() => clearFieldError("message")}
                    {...fieldErrorProps("message")}
                  />
                  <FieldError field="message" />
                </div>

                {/* Anti-spam honeypot — Formspree recognises this field name natively */}
                <input
                  type="text"
                  name="_gotcha"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {state === "submitting" ? "Sending…" : "Send Quote Request"}
                </button>

                <p className="text-[11px] text-neutral-400 text-center">
                  {RESPONSE_PROMISE} No spam, ever.
                </p>

                {state === "error" && (
                  <p role="alert" className="text-xs text-red-500 text-center flex items-center justify-center gap-1.5">
                    <AlertCircle size={13} strokeWidth={2} aria-hidden="true" />
                    Something went wrong sending your message. Please try calling or WhatsApp instead.
                  </p>
                )}
              </form>
            )}
          </FadeInUp>

        </div>
      </div>
    </section>
  );
}
