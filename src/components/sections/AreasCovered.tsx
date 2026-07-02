// ─────────────────────────────────────────────────────────────────────────────
//  AreasCovered — service area section on homepage
//  Edit areas in: src/lib/constants.ts (PRIMARY_SERVICE_AREAS, EXTENDED_SERVICE_AREAS)
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { PRIMARY_SERVICE_AREAS, EXTENDED_SERVICE_AREAS, BUSINESS_TOWN } from "@/lib/constants";

export function AreasCovered() {
  return (
    <section aria-label="Areas We Cover" className="section-padding section-grey">
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — copy */}
          <div>
            <FadeInUp delay={0}>
              <SectionHeader
                eyebrow="Service Area"
                headline="Painting & Decorating Across Essex"
                subhead={`Based in ${BUSINESS_TOWN}, we cover Essex and surrounding areas. Get in touch to confirm we cover your location.`}
              />
            </FadeInUp>

            <FadeInUp delay={0.12}>
              <div className="mt-8">
                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Primary areas
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {PRIMARY_SERVICE_AREAS.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: "rgba(42,157,143,0.1)", color: "#1F7268" }}
                    >
                      <MapPin size={10} strokeWidth={2.5} aria-hidden="true" />
                      {area}
                    </span>
                  ))}
                </div>

                <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                  Extended coverage
                </p>
                <div className="flex flex-wrap gap-2">
                  {EXTENDED_SERVICE_AREAS.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-500"
                      style={{ backgroundColor: "#f5f5f5" }}
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>

            <FadeInUp delay={0.2}>
              <Link href="/areas-covered" className="inline-flex items-center gap-2 mt-8 btn-primary">
                View Areas & Coverage
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </FadeInUp>
          </div>

          {/* Right — service area visual */}
          <FadeInUp delay={0.1}>
            <div
              className="relative rounded-2xl overflow-hidden flex flex-col items-center justify-center p-10 text-center"
              style={{
                minHeight: "320px",
                background: "linear-gradient(135deg, rgba(42,157,143,0.09) 0%, rgba(42,157,143,0.02) 100%)",
                border: "1px solid rgba(42,157,143,0.15)",
              }}
              aria-hidden="true"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
                style={{ backgroundColor: "rgba(42,157,143,0.12)" }}
              >
                <MapPin size={34} style={{ color: "#2A9D8F" }} strokeWidth={1.5} />
              </div>
              <p className="font-display font-bold text-neutral-900 text-xl mb-2">Serving All of Essex</p>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Based in {BUSINESS_TOWN}, working across every town and village in between.
              </p>
            </div>
          </FadeInUp>

        </div>
      </div>
    </section>
  );
}
