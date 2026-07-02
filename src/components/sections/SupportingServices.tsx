// ─────────────────────────────────────────────────────────────────────────────
//  SupportingServices — secondary services grid (homepage)
//  Edit services in: src/data/services.ts (supportingServices)
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { ArrowRight, Wrench, Home, Layers, Droplets, TreePine, Pipette, type LucideProps } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { supportingServices } from "@/data/services";

type IconType = React.ComponentType<LucideProps>;

const ICONS: Record<string, IconType> = {
  "property-maintenance":   Wrench,
  "kitchens-bathrooms":     Home,
  "extensions-renovations": Layers,
  "roofing-guttering":      Home,
  "carpentry":              Wrench,
  "damp-proofing":          Droplets,
  "decking-outdoor":        TreePine,
  "plumbing":               Pipette,
};

export function SupportingServices() {
  return (
    <section aria-label="Supporting Services" className="section-padding bg-white">
      <div className="container">

        <FadeInUp delay={0}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="More Services"
              headline="Property Services Across Essex"
              subhead="Beyond decorating, MNC Construction covers a wide range of property services — all under one roof."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
              style={{ color: "#2A9D8F" }}
            >
              All services
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {supportingServices.map((service, i) => {
            const Icon = (ICONS[service.id] ?? Wrench) as IconType;
            return (
              <FadeInUp key={service.id} delay={0.05 * i}>
                <Link
                  href={service.href}
                  className="group card-base p-5 flex flex-col h-full transition-colors duration-200"
                  style={{ borderRadius: "0.75rem" }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 shrink-0 transition-colors duration-200 group-hover:bg-[#2A9D8F]/15"
                    style={{ backgroundColor: "rgba(42,157,143,0.08)" }}
                    aria-hidden="true"
                  >
                    <Icon size={18} strokeWidth={1.75} className="text-[#2A9D8F]" />
                  </div>
                  <h3 className="font-display font-semibold text-neutral-900 text-sm mb-1.5 group-hover:text-[#2A9D8F] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed flex-1">{service.description}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-medium mt-3 text-[#2A9D8F]">
                    Learn more
                    <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              </FadeInUp>
            );
          })}
        </div>

      </div>
    </section>
  );
}
