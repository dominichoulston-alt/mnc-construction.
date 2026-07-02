"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { FadeInUp } from "@/components/animations/FadeInUp";
import {
  PHONE_NUMBER,
  PHONE_NUMBER_HREF,
  WHATSAPP_NUMBER,
} from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20some%20work%20please.`;

// Three scannable trust badges — horizontal strip, not a vertical list
const TRUST_BADGES = [
  { icon: ShieldCheck, stat: "Careful Preparation", sub: "Every job, every time"      },
  { icon: Star,        stat: "Quality Finish",       sub: "Premium trade materials"   },
  { icon: Clock,       stat: "Local Essex Service",  sub: "Billericay based"          },
] as const;

// ─────────────────────────────────────────────────────────────────────────────

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label="Professional Painting and Decorating in Billericay and Essex"
      className="relative w-full overflow-hidden bg-white"
    >
      {/* Very subtle warm teal glow — top left, barely perceptible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(42,157,143,0.05) 0%, transparent 65%)" }}
      />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center py-14 md:py-20 lg:py-24">

          {/* ── LEFT: Copy ─────────────────────────────────────────── */}
          <div className="flex flex-col max-w-[600px] lg:max-w-none">

            {/* Eyebrow — location only, clean */}
            <FadeInUp delay={0}>
              <p className="eyebrow mb-4">
                Painter &amp; Decorator — Billericay &amp; Essex
              </p>
            </FadeInUp>

            {/* Headline — larger, deliberate line breaks */}
            <FadeInUp delay={0.12}>
              <h1
                className="font-display font-bold text-neutral-900 tracking-tight mb-5"
                style={{ fontSize: "clamp(2.4rem, 5vw, 3.5rem)", lineHeight: 1.08 }}
              >
                Professional{" "}
                <span className="relative whitespace-nowrap" style={{ color: "#2A9D8F" }}>
                  Painting
                  <br />
                  &amp; Decorating
                  <motion.span
                    aria-hidden="true"
                    className="absolute left-0 right-0 rounded-full"
                    style={{
                      bottom: "-4px",
                      height: "3px",
                      backgroundColor: "#2A9D8F",
                      opacity: 0.3,
                      transformOrigin: "left",
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
                <br />
                <span className="text-neutral-900">Across Essex</span>
              </h1>
            </FadeInUp>

            {/* Subheading */}
            <FadeInUp delay={0.25}>
              <p
                className="text-neutral-600 mb-3"
                style={{ fontSize: "1.0625rem", lineHeight: 1.7, maxWidth: "480px" }}
              >
                Premium painting, decorating and property services for homes
                and businesses across{" "}
                <span className="font-semibold text-neutral-800">Billericay</span>,{" "}
                <span className="font-semibold text-neutral-800">Essex</span>{" "}
                and surrounding areas.
              </p>
            </FadeInUp>

            {/* Trust micro-line — proof-safe, no unverified stats */}
            <FadeInUp delay={0.32}>
              <p className="mb-8 text-sm text-neutral-500">
                <span className="font-semibold text-neutral-700">Free, no-obligation quotes</span>
                {" "}· Careful preparation · Clear communication
              </p>
            </FadeInUp>

            {/* CTA buttons */}
            <FadeInUp delay={0.38}>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                {/* Primary: Call Now */}
                <a
                  href={PHONE_NUMBER_HREF}
                  className="btn-primary gap-2.5 justify-center"
                  style={{ paddingTop: "0.875rem", paddingBottom: "0.875rem" }}
                  aria-label={`Call us now on ${PHONE_NUMBER}`}
                >
                  <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>

                {/* Secondary: WhatsApp */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 font-semibold text-sm rounded-md transition-all duration-200"
                  style={{
                    paddingTop: "0.875rem",
                    paddingBottom: "0.875rem",
                    paddingLeft: "1.5rem",
                    paddingRight: "1.5rem",
                    border: "2px solid #e5e5e5",
                    color: "#262626",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#2A9D8F";
                    (e.currentTarget as HTMLElement).style.color = "#2A9D8F";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "#e5e5e5";
                    (e.currentTarget as HTMLElement).style.color = "#262626";
                  }}
                  aria-label="WhatsApp us for a free, no-obligation quote"
                >
                  <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Free WhatsApp Quote</span>
                </a>

                {/* Tertiary: Contact page for form submitters */}
                <Link
                  href="/contact"
                  className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-800 transition-colors self-center"
                  aria-label="Or fill in our contact form"
                >
                  <span>Or request a callback</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </FadeInUp>

            {/* Trust badge strip — horizontal, 3 items */}
            <FadeInUp delay={0.52}>
              <div
                className="grid grid-cols-3 gap-px rounded-xl overflow-hidden"
                style={{ border: "1px solid #e5e5e5" }}
                role="list"
                aria-label="Why choose MNC Construction"
              >
                {TRUST_BADGES.map(({ icon: Icon, stat, sub }, i) => (
                  <div
                    key={stat}
                    role="listitem"
                    className="flex flex-col items-center text-center py-3.5 px-2 bg-white"
                    style={{
                      borderRight: i < TRUST_BADGES.length - 1 ? "1px solid #e5e5e5" : undefined,
                    }}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      style={{ color: "#2A9D8F", marginBottom: "6px" }}
                      aria-hidden="true"
                    />
                    <span className="font-display font-bold text-neutral-900 leading-tight"
                      style={{ fontSize: "0.8125rem" }}>
                      {stat}
                    </span>
                    <span className="text-neutral-500 leading-tight mt-0.5"
                      style={{ fontSize: "0.6875rem" }}>
                      {sub}
                    </span>
                  </div>
                ))}
              </div>
            </FadeInUp>

            {/* Availability nudge */}
            <FadeInUp delay={0.58}>
              <p className="mt-4 text-xs text-neutral-400 flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-1.5 rounded-full bg-green-500"
                />
                Currently taking enquiries — we respond within 24 hours
              </p>
            </FadeInUp>

          </div>

          {/* ── RIGHT: Image ────────────────────────────────────────── */}
          <FadeInUp delay={0.15} className="relative w-full max-w-[460px] mx-auto lg:mx-0 lg:ml-auto">

            {/* Main image frame */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ boxShadow: "0 24px 64px -12px rgba(0,0,0,0.2), 0 0 0 1px rgba(0,0,0,0.04)" }}
            >
              <div className="relative w-full bg-neutral-100"
                style={{ aspectRatio: "4/5" }}>

                {!imgError ? (
                  <Image
                    src="/images/living-room-redecoration-billericay.jpg"
                    alt="Freshly redecorated living room with statement lighting and a bold feature wall — interior decorating by MNC Construction, Billericay, Essex"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 48vw"
                    className="object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : null}

                {/* Placeholder — only shown when image is missing */}
                {imgError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: "rgba(42,157,143,0.1)" }}
                      aria-hidden="true"
                    >
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                        <rect x="4" y="5" width="18" height="10" rx="2.5" stroke="#2A9D8F" strokeWidth="1.75" fill="none"/>
                        <rect x="6" y="7" width="14" height="6" rx="1.5" fill="rgba(42,157,143,0.15)"/>
                        <line x1="13" y1="15" x2="13" y2="21" stroke="#2A9D8F" strokeWidth="1.75" strokeLinecap="round"/>
                        <path d="M11 21 Q11 26 16 26 Q21 26 21 21" stroke="#2A9D8F" strokeWidth="1.75" strokeLinecap="round" fill="none"/>
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-neutral-500 mb-1">Hero image</p>
                    <p className="text-[11px] text-neutral-400 text-center px-8 leading-relaxed">
                      Add your best decorating<br />project photo here
                    </p>
                    <p className="text-[10px] text-neutral-300 mt-3 font-mono tracking-tight">
                      /public/images/<br />living-room-redecoration-<br/>billericay.jpg
                    </p>
                  </div>
                )}

                {/* Subtle gradient overlay — bottom of image, helps badge legibility */}
                {!imgError && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)" }}
                  />
                )}
              </div>
            </div>

            {/* ── Single floating card — bottom left, not two duplicates ── */}
            <motion.div
              className="absolute -bottom-5 -left-4 bg-white rounded-2xl flex items-center gap-3"
              style={{
                padding: "14px 18px",
                boxShadow: "0 8px 32px -4px rgba(0,0,0,0.14), 0 0 0 1px rgba(0,0,0,0.04)",
              }}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Quality finish, careful and tidy work every time"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: "rgba(42,157,143,0.1)" }}
                aria-hidden="true"
              >
                <ShieldCheck size={20} style={{ color: "#2A9D8F" }} />
              </div>
              <div>
                <p className="font-display font-bold text-neutral-900 leading-tight"
                  style={{ fontSize: "0.875rem" }}>
                  Quality Finish
                </p>
                <p style={{ fontSize: "0.6875rem" }} className="text-neutral-500 leading-tight">
                  Careful, tidy work every time
                </p>
              </div>
            </motion.div>

            {/* Teal accent shape — top right, geometric not dot-grid */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -right-3 w-16 h-16 rounded-2xl -z-10 opacity-60"
              style={{ backgroundColor: "#2A9D8F" }}
            />
            <div
              aria-hidden="true"
              className="absolute -top-6 -right-6 w-16 h-16 rounded-2xl -z-10 opacity-15"
              style={{ backgroundColor: "#2A9D8F" }}
            />

          </FadeInUp>
        </div>
      </div>

      {/* Section bottom rule */}
      <div className="h-px w-full bg-neutral-100" aria-hidden="true" />
    </section>
  );
}
