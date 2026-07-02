import type { Metadata } from "next";
import { MapPin, CheckCircle } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";
import {
  PRIMARY_SERVICE_AREAS,
  EXTENDED_SERVICE_AREAS,
  BUSINESS_NAME,
  BUSINESS_TOWN,
  BUSINESS_COUNTY,
} from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Areas Covered — Painter & Decorator Essex | ${BUSINESS_NAME}`,
  description: `Painting and decorating across Billericay, Brentwood, Chelmsford, Basildon and all of Essex. Based in ${BUSINESS_TOWN}. Free quotes.`,
};

const ALL_AREAS = [
  ...PRIMARY_SERVICE_AREAS.map((a) => ({ name: a, primary: true })),
  ...EXTENDED_SERVICE_AREAS.map((a) => ({ name: a, primary: false })),
];

export default function AreasCoveredPage() {
  return (
    <>
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-3">Service Area</p>
            <h1
              className="font-display font-bold text-neutral-900 tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
            >
              Painting &amp; Decorating
              <br /><span style={{ color: "#2A9D8F" }}>Across Essex</span>
            </h1>
            <p className="text-neutral-600" style={{ fontSize: "1.0625rem", maxWidth: "560px" }}>
              Based in {BUSINESS_TOWN}, {BUSINESS_COUNTY}, we serve homes and businesses throughout Essex and surrounding areas. Not sure if we cover your area? Just ask.
            </p>
          </FadeInUp>
        </div>
      </div>

      <section className="section-padding bg-white" aria-label="All service areas">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

            <FadeInUp delay={0}>
              <SectionHeader
                eyebrow="Primary Areas"
                headline="Our Main Coverage Zones"
                subhead="We regularly work across these Essex towns and have built strong local reputations in each."
              />
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PRIMARY_SERVICE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-3 p-4 rounded-xl"
                    style={{ backgroundColor: "rgba(42,157,143,0.06)", border: "1px solid rgba(42,157,143,0.15)" }}
                  >
                    <MapPin size={15} style={{ color: "#2A9D8F" }} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-neutral-900 text-sm">{area}</p>
                      <p className="text-xs text-neutral-400">Essex</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInUp>

            <FadeInUp delay={0.1}>
              <SectionHeader
                eyebrow="Extended Coverage"
                headline="We Also Cover"
                subhead="We travel further for larger projects. Contact us to confirm availability for your postcode."
              />
              <div className="mt-8 grid grid-cols-2 gap-2">
                {EXTENDED_SERVICE_AREAS.map((area) => (
                  <div key={area} className="flex items-center gap-2 py-2 border-b border-neutral-100">
                    <CheckCircle size={13} style={{ color: "#2A9D8F" }} strokeWidth={2} className="shrink-0" aria-hidden="true" />
                    <span className="text-sm text-neutral-700">{area}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-xl" style={{ backgroundColor: "#f5f5f5" }}>
                <p className="font-semibold text-neutral-900 text-sm mb-1">Not on the list?</p>
                <p className="text-sm text-neutral-500">
                  We cover a wide area across Essex and are happy to travel further for the right project. Get in touch and we&apos;ll let you know.
                </p>
              </div>
            </FadeInUp>

          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
