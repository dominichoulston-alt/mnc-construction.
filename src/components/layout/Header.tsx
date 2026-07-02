"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";
import {
  BUSINESS_NAME,
  PHONE_NUMBER,
  PHONE_NUMBER_HREF,
  WHATSAPP_NUMBER,
  NAV_LINKS,
} from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20some%20work%20please.`;

export function Header() {
  const pathname                    = usePathname();
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full bg-white transition-all duration-300",
          scrolled
            ? "shadow-[0_1px_20px_0_rgb(0,0,0,0.08)] border-b border-neutral-200"
            : "border-b border-transparent"
        )}
      >
        {/* ── Top utility bar ─────────────────────────────────────── */}
        <div className="bg-neutral-900 text-white">
          <div className="container flex items-center justify-between py-2 text-xs">
            <span className="hidden sm:block text-neutral-400 tracking-wide">
              Painter &amp; Decorator — Billericay &amp; Essex
            </span>
            <div className="flex items-center gap-4 ml-auto sm:ml-0">
              <a
                href={PHONE_NUMBER_HREF}
                className="flex items-center gap-1.5 text-white hover:text-teal-400 transition-colors duration-200 font-medium"
                aria-label={`Call us on ${PHONE_NUMBER}`}
              >
                <Phone size={13} strokeWidth={2.5} />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-white hover:text-teal-400 transition-colors duration-200 font-medium"
                aria-label="Message us on WhatsApp"
              >
                <MessageCircle size={13} strokeWidth={2.5} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── Main navigation bar ─────────────────────────────────── */}
        <div className="container flex items-center justify-between h-16 md:h-[4.5rem]">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group rounded-sm"
            aria-label={`${BUSINESS_NAME} — return to homepage`}
          >
            <span
              className="relative w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden shrink-0 ring-1 ring-black/[0.06]"
              aria-hidden="true"
            >
              <Image
                src="/images/mnc-logo.png"
                alt=""
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-lg text-neutral-900 tracking-tight group-hover:text-[#2A9D8F] transition-colors duration-200">
                {BUSINESS_NAME}
              </span>
              <span className="text-[10px] text-neutral-500 font-medium tracking-[0.08em] uppercase">
                Painting &amp; Decorating
              </span>
            </span>
          </Link>

          {/* ── Desktop nav ────────────────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive   = pathname.startsWith(link.href);
              const isPrimary  = link.href === "/painting-decorating";

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-2 text-sm rounded-md transition-colors duration-200",
                    isActive
                      ? "text-[#2A9D8F] font-semibold"
                      : "text-neutral-800 hover:text-[#2A9D8F]",
                    isPrimary && !isActive ? "font-semibold" : "font-medium"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full bg-[#2A9D8F]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop CTA ────────────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={PHONE_NUMBER_HREF}
              className="phone-link text-sm"
              aria-label={`Call ${PHONE_NUMBER}`}
            >
              <span className="text-neutral-500 font-normal mr-1 text-xs">Call:</span>
              {PHONE_NUMBER}
            </a>
            <Link href="/contact" className="btn-primary text-xs px-5 py-2.5">
              Get a Free Quote
            </Link>
          </div>

          {/* ── Mobile hamburger ───────────────────────────────────── */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md text-neutral-900 hover:text-[#2A9D8F] hover:bg-neutral-100 transition-colors duration-200"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <Menu size={22} strokeWidth={2} />
          </button>
        </div>
      </header>

      {/* Spacer below fixed header: utility bar ~32px + nav ~72px = ~104px */}
      <div className="h-[6.5rem] md:h-[7rem]" aria-hidden="true" />

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
