import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { BUSINESS_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Contact Us — Free Quote | ${BUSINESS_NAME}`,
  description: "Request a free painting and decorating quote in Billericay and Essex. Call, WhatsApp or fill in our form — we respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      <div className="section-grey py-12">
        <div className="container">
          <p className="eyebrow mb-3">Contact</p>
          <h1
            className="font-display font-bold text-neutral-900 tracking-tight"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
          >
            Get a Free, No-Obligation Quote
          </h1>
        </div>
      </div>
      <ContactSection />
    </>
  );
}
