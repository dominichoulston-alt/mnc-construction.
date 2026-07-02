"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BUSINESS_NAME,
  PHONE_NUMBER,
  PHONE_NUMBER_HREF,
  WHATSAPP_NUMBER,
  NAV_LINKS,
  PAINTING_SERVICES,
} from "@/lib/constants";

interface MobileNavProps {
  isOpen:  boolean;
  onClose: () => void;
}

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20some%20work%20please.`;

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!isOpen}
        onClick={handleBackdropClick}
      />

      {/* Drawer */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "fixed top-0 right-0 bottom-0 z-[70] w-[min(320px,90vw)] bg-white shadow-2xl",
          "flex flex-col overflow-hidden transition-transform duration-300 ease-out lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header row */}
        <div className="flex items-center justify-between px-6 h-[4.5rem] border-b border-neutral-200 shrink-0">
          <span className="font-display font-bold text-base text-neutral-900">
            {BUSINESS_NAME}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-9 h-9 rounded-md text-neutral-900 hover:text-[#2A9D8F] hover:bg-neutral-100 transition-colors duration-200"
            aria-label="Close navigation menu"
          >
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        {/* Scrollable nav */}
        <nav className="flex-1 overflow-y-auto py-4" aria-label="Mobile navigation">

          {/* Painting & Decorating — highlighted primary link */}
          <div className="px-4 mb-1">
            <Link
              href="/painting-decorating"
              onClick={onClose}
              className={cn(
                "flex items-center justify-between w-full px-4 py-3.5 rounded-lg font-display font-semibold text-sm transition-colors duration-150",
                pathname.startsWith("/painting-decorating")
                  ? "bg-[#2A9D8F] text-white"
                  : "bg-[#2A9D8F]/10 text-[#2A9D8F] hover:bg-[#2A9D8F]/20"
              )}
              aria-current={pathname.startsWith("/painting-decorating") ? "page" : undefined}
            >
              <span>Painting &amp; Decorating</span>
              <ChevronRight size={16} strokeWidth={2} />
            </Link>
          </div>

          {/* Painting sub-links */}
          <div className="px-4 mb-4">
            <div className="ml-4 border-l-2 border-[#2A9D8F]/20 pl-4 space-y-0.5 mt-1">
              {PAINTING_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={service.href}
                  onClick={onClose}
                  className="block py-2 text-xs text-neutral-500 hover:text-[#2A9D8F] transition-colors duration-150"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mx-4 mb-4 h-px bg-neutral-200" aria-hidden="true" />

          {/* Remaining nav links */}
          <div className="px-4 space-y-0.5">
            {NAV_LINKS.filter((l) => l.href !== "/painting-decorating").map((link) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "bg-neutral-100 text-neutral-900 font-semibold"
                      : "text-neutral-800 hover:bg-neutral-50 hover:text-[#2A9D8F]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{link.label}</span>
                  <ChevronRight size={14} className="text-neutral-400" strokeWidth={2} />
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bottom contact strip */}
        <div className="shrink-0 border-t border-neutral-200 px-4 py-5 space-y-3 bg-neutral-50">
          <Link
            href="/contact"
            onClick={onClose}
            className="btn-primary w-full justify-center text-sm"
          >
            Get a Free Quote
          </Link>
          <a
            href={PHONE_NUMBER_HREF}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-md border border-neutral-200 bg-white text-sm font-semibold text-neutral-900 hover:border-[#2A9D8F] hover:text-[#2A9D8F] transition-colors duration-200"
            aria-label={`Call ${PHONE_NUMBER}`}
          >
            <Phone size={15} strokeWidth={2} />
            {PHONE_NUMBER}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-md border border-neutral-200 bg-white text-sm font-medium text-neutral-800 hover:border-[#2A9D8F] hover:text-[#2A9D8F] transition-colors duration-200"
            aria-label="Message us on WhatsApp"
          >
            <MessageCircle size={15} strokeWidth={2} />
            Message on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
