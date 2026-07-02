import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Wrench, Home, Layers, Droplets, TreePine, Pipette, type LucideProps } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { supportingServices } from "@/data/services";
import { BUSINESS_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Property Services Essex | ${BUSINESS_NAME}`,
  description: "Property maintenance, kitchens, bathrooms, extensions, roofing, carpentry, damp proofing and more across Billericay and Essex. MNC Construction.",
};

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  "property-maintenance":   Wrench,
  "kitchens-bathrooms":     Home,
  "extensions-renovations": Layers,
  "roofing-guttering":      Home,
  "carpentry":              Wrench,
  "damp-proofing":          Droplets,
  "decking-outdoor":        TreePine,
  "plumbing":               Pipette,
};

export default function ServicesPage() {
  return (
    <>
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-3">Our Services</p>
            <h1
              className="font-display font-bold text-neutral-900 tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
            >
              Property Services Across
              <br /><span style={{ color: "#2A9D8F" }}>Billericay &amp; Essex</span>
            </h1>
            <p className="text-neutral-600 mb-4" style={{ fontSize: "1.0625rem", maxWidth: "560px" }}>
              Beyond painting and decorating, MNC Construction offers a full range of property services — all managed by the same trusted team.
            </p>
            <Link href="/painting-decorating" className="btn-primary">
              Our Main Service: Painting &amp; Decorating
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </FadeInUp>
        </div>
      </div>

      <section className="section-padding bg-white">
        <div className="container">
          <FadeInUp delay={0}>
            <SectionHeader
              eyebrow="All Services"
              headline="What We Offer"
              subhead="Every service is delivered to the same high standard as our painting and decorating work."
            />
          </FadeInUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {supportingServices.map((service, i) => {
              const Icon = ICONS[service.id] ?? Wrench;
              return (
                <FadeInUp key={service.id} delay={0.05 * i}>
                  <div
                    id={service.slug}
                    className="card-base p-6 rounded-xl h-full flex flex-col"
                    style={{ borderRadius: "0.875rem" }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0"
                      style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.75} className="text-[#2A9D8F]" />
                    </div>
                    <h2 className="font-display font-semibold text-neutral-900 text-base mb-2">{service.title}</h2>
                    <p className="text-sm text-neutral-500 leading-relaxed flex-1">{service.longDesc}</p>
                    <ul className="mt-4 space-y-1.5">
                      {service.bullets.slice(0, 3).map((b) => (
                        <li key={b} className="text-xs text-neutral-500 flex items-center gap-2">
                          <span style={{ color: "#2A9D8F" }} aria-hidden="true">✓</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold mt-5"
                      style={{ color: "#2A9D8F" }}
                    >
                      Get a quote
                      <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>
                </FadeInUp>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
