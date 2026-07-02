"use client";
// ─────────────────────────────────────────────────────────────────────────────
//  FloatingWhatsApp — fixed corner shortcut, shown on every page.
//  z-40: sits below the header (z-50) and mobile nav backdrop (z-[60]) so it
//  never fights either for layering, and is naturally hidden while the
//  mobile menu is open.
//  Only appears after scrolling past the first screen — on short mobile
//  viewports the hero's own trust badges sit exactly where this button
//  would, so we wait until that's scrolled out of the way rather than
//  overlapping it on first paint.
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20some%20work%20please.`;

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message us on WhatsApp for a free quote"
          className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full"
          style={{ backgroundColor: "#2A9D8F", boxShadow: "0 8px 24px -4px rgba(42,157,143,0.5)" }}
          initial={{ opacity: 0, scale: 0.6, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 12 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle size={26} strokeWidth={2} color="#ffffff" aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
