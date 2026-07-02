import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_TAGLINE,
  PHONE_NUMBER,
  PHONE_NUMBER_HREF,
  EMAIL_ADDRESS,
  WHATSAPP_NUMBER,
  BUSINESS_TOWN,
  BUSINESS_COUNTY,
  NAV_LINKS,
  PAINTING_SERVICES,
  SUPPORTING_SERVICES,
  PRIMARY_SERVICE_AREAS,
} from "@/lib/constants";

const WHATSAPP_URL   = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20some%20work%20please.`;
const CURRENT_YEAR   = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white" aria-label="Site footer">

      {/* ── Main footer grid ──────────────────────────────────────── */}
      <div className="container py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1 — Brand & contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-3 group rounded-sm"
              aria-label={`${BUSINESS_NAME} — return to homepage`}
            >
              <span
                className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 ring-1 ring-white/10"
                aria-hidden="true"
              >
                <Image
                  src="/images/mnc-logo.png"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display font-bold text-xl text-white group-hover:text-[#2A9D8F] transition-colors duration-200">
                  {BUSINESS_NAME}
                </span>
                <span className="text-[10px] text-neutral-400 font-medium tracking-[0.08em] uppercase mt-0.5">
                  Painting &amp; Decorating
                </span>
              </span>
            </Link>

            <p className="text-sm text-neutral-400 leading-relaxed mb-5">
              {BUSINESS_TAGLINE}. Serving {BUSINESS_TOWN} and across {BUSINESS_COUNTY}.
            </p>

            {/* Reviews link — internal, no unverified rating claims */}
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 mb-6 text-xs text-neutral-400 hover:text-white transition-colors"
            >
              Read customer reviews
            </Link>

            {/* Contact */}
            <ul className="space-y-3">
              <li>
                <a
                  href={PHONE_NUMBER_HREF}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#2A9D8F] transition-colors duration-200"
                  aria-label={`Call us on ${PHONE_NUMBER}`}
                >
                  <Phone size={15} strokeWidth={2} className="text-[#2A9D8F] shrink-0" />
                  {PHONE_NUMBER}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-[#2A9D8F] transition-colors duration-200"
                  aria-label="Message us on WhatsApp"
                >
                  <MessageCircle size={15} strokeWidth={2} className="text-[#2A9D8F] shrink-0" />
                  WhatsApp us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="flex items-center gap-2.5 text-sm text-neutral-400 hover:text-[#2A9D8F] transition-colors duration-200"
                  aria-label={`Email us at ${EMAIL_ADDRESS}`}
                >
                  <Mail size={15} strokeWidth={2} className="text-[#2A9D8F] shrink-0" />
                  {EMAIL_ADDRESS}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5 text-sm text-neutral-400">
                  <MapPin size={15} strokeWidth={2} className="text-[#2A9D8F] shrink-0 mt-0.5" />
                  <span>
                    Based in {BUSINESS_TOWN}, {BUSINESS_COUNTY}
                    <br />
                    <span className="text-xs text-neutral-500">Serving all of Essex</span>
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Col 2 — Painting & Decorating services */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-1 tracking-wide">
              Painting &amp; Decorating
            </h3>
            <span className="block w-8 h-[2px] bg-[#2A9D8F] mb-4" aria-hidden="true" />
            <ul className="space-y-2.5">
              {PAINTING_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-neutral-400 hover:text-[#2A9D8F] transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/painting-decorating"
                  className="text-sm font-medium text-[#2A9D8F] hover:text-[#3BBDAD] transition-colors duration-200"
                >
                  All Decorating Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 — Other services + quick links */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-1 tracking-wide">
              Other Services
            </h3>
            <span className="block w-8 h-[2px] bg-[#2A9D8F] mb-4" aria-hidden="true" />
            <ul className="space-y-2.5 mb-6">
              {SUPPORTING_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="text-sm text-neutral-400 hover:text-[#2A9D8F] transition-colors duration-200"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-display font-semibold text-sm text-white mb-1 tracking-wide">
              Quick Links
            </h3>
            <span className="block w-8 h-[2px] bg-[#2A9D8F] mb-4" aria-hidden="true" />
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 hover:text-[#2A9D8F] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Areas + trust signals */}
          <div>
            <h3 className="font-display font-semibold text-sm text-white mb-1 tracking-wide">
              Areas We Cover
            </h3>
            <span className="block w-8 h-[2px] bg-[#2A9D8F] mb-4" aria-hidden="true" />
            <ul className="space-y-2">
              {PRIMARY_SERVICE_AREAS.map((area) => (
                <li key={area} className="text-sm text-neutral-400">
                  {area}
                </li>
              ))}
              <li>
                <Link
                  href="/areas-covered"
                  className="text-sm font-medium text-[#2A9D8F] hover:text-[#3BBDAD] transition-colors duration-200 mt-1 inline-block"
                >
                  View all areas →
                </Link>
              </li>
            </ul>

            {/* Trust signals */}
            <div className="mt-8 space-y-2">
              <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider mb-2">
                Why choose us
              </p>
              <p className="text-xs text-neutral-400">✓ Local Essex service</p>
              <p className="text-xs text-neutral-400">✓ Clean &amp; tidy work</p>
              <p className="text-xs text-neutral-400">✓ Free, no-obligation quotes</p>
              <p className="text-xs text-neutral-400">✓ Domestic &amp; commercial</p>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            &copy; {CURRENT_YEAR} {BUSINESS_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-neutral-300 transition-colors duration-200">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/contact" className="hover:text-neutral-300 transition-colors duration-200">
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
