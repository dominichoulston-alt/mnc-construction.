// ─────────────────────────────────────────────────────────────────────────────
//  CtaBanner — final conversion section before footer
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { PHONE_NUMBER, PHONE_NUMBER_HREF, WHATSAPP_NUMBER, BUSINESS_TAGLINE } from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20please.`;

export function CtaBanner() {
  return (
    <section
      aria-label="Get a Free Quote"
      className="relative overflow-hidden"
      style={{ backgroundColor: "#171717" }}
    >
      {/* Subtle teal gradient wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 80% 50%, rgba(42,157,143,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="container relative py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-4" style={{ color: "#2A9D8F" }}>
              Ready to transform your property?
            </p>
            <h2
              className="font-display font-bold text-white tracking-tight mb-4"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", lineHeight: 1.1 }}
            >
              Get a Free, No-Obligation Quote
            </h2>
            <p
              className="text-neutral-400 mb-8 leading-relaxed"
              style={{ fontSize: "1.0625rem", maxWidth: "480px", margin: "0 auto 2rem" }}
            >
              {BUSINESS_TAGLINE}. Call or WhatsApp today and we&apos;ll get back to you within 24 hours.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.12}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <a
                href={PHONE_NUMBER_HREF}
                className="btn-primary gap-2.5 justify-center py-3.5"
                aria-label={`Call us on ${PHONE_NUMBER}`}
              >
                <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                Call {PHONE_NUMBER}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 font-semibold text-sm rounded-md py-3.5 px-6 transition-all duration-200"
                style={{ border: "2px solid rgba(255,255,255,0.15)", color: "#ffffff" }}
                aria-label="WhatsApp us for a free quote"
              >
                <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                Free WhatsApp Quote
              </a>
            </div>
            <Link
              href="/contact"
              className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors underline underline-offset-4"
            >
              Or fill in our contact form
            </Link>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
