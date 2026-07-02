import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, MessageCircle } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectImage } from "@/components/common/ProjectImage";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Reviews } from "@/components/sections/Reviews";
import { paintingServices } from "@/data/services";
import { PHONE_NUMBER_HREF, WHATSAPP_NUMBER, BUSINESS_NAME } from "@/lib/constants";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20painting%20and%20decorating%20please.`;

export const metadata: Metadata = {
  title:       `Painter & Decorator Billericay Essex | ${BUSINESS_NAME}`,
  description: "Professional painting and decorating across Billericay and Essex. Interior, exterior, commercial and door painting. Free quotes, careful preparation and a quality finish.",
};

export default function PaintingDecoratingPage() {
  return (
    <>
      {/* Page hero */}
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-3">Painting &amp; Decorating</p>
            <h1
              className="font-display font-bold text-neutral-900 tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
            >
              Professional Painter &amp; Decorator<br />
              <span style={{ color: "#2A9D8F" }}>in Billericay &amp; Essex</span>
            </h1>
            <p className="text-neutral-600 mb-6" style={{ fontSize: "1.0625rem", maxWidth: "560px" }}>
              From single-room refreshes to full exterior repaints, MNC Construction delivers painting and decorating that makes a genuine difference. Trusted by homeowners and businesses across Essex.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={PHONE_NUMBER_HREF} className="btn-primary gap-2.5">
                <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
                Get a Free Quote
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline gap-2.5">
                <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </FadeInUp>
        </div>
      </div>

      {/* One section per service */}
      {paintingServices.map((service, i) => {
        const isEven = i % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.slug}
            aria-label={service.title}
            className={`section-padding ${isEven ? "bg-white" : "section-grey"}`}
          >
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                <FadeInUp delay={0} className={isEven ? "" : "lg:order-2"}>
                  <SectionHeader eyebrow="Service" headline={service.title} subhead={service.description} />
                  <p className="text-neutral-600 mt-4 mb-6 leading-relaxed" style={{ fontSize: "1.0625rem" }}>
                    {service.longDesc}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5 text-sm text-neutral-700">
                        <CheckCircle size={15} style={{ color: "#2A9D8F" }} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className="btn-primary">Request a Free Quote</Link>
                </FadeInUp>

                <FadeInUp delay={0.1} className={isEven ? "" : "lg:order-1"}>
                  <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3", boxShadow: "0 16px 48px -8px rgba(0,0,0,0.15)" }}>
                    <ProjectImage src={service.image} alt={service.imageAlt} sizes="(max-width: 1024px) 100vw, 45vw" />
                  </div>
                </FadeInUp>

              </div>
            </div>
          </section>
        );
      })}

      <Reviews />
      <CtaBanner />
    </>
  );
}
