// ─────────────────────────────────────────────────────────────────────────────
//  PaintingSection — primary service focus section on homepage
//  Edit copy in: src/data/services.ts (paintingServices)
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectImage } from "@/components/common/ProjectImage";
import { paintingServices } from "@/data/services";

export function PaintingSection() {
  return (
    <section aria-label="Painting and Decorating Services" className="section-padding bg-white">
      <div className="container">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* LEFT — copy */}
          <div>
            <FadeInUp delay={0}>
              <SectionHeader
                eyebrow="Our Speciality"
                headline="Painting & Decorating in Billericay & Essex"
                subhead="From immaculate interior redecorations to kerb-appeal transforming exterior work — this is what we do best."
              />
            </FadeInUp>

            {/* Service list */}
            <div className="mt-8 space-y-5">
              {paintingServices.map((service, i) => (
                <FadeInUp key={service.id} delay={0.08 + i * 0.08}>
                  <Link
                    href={service.href}
                    className="group flex items-start gap-4 p-4 rounded-xl border border-neutral-100 hover:border-[#2A9D8F]/30 hover:bg-[#2A9D8F]/[0.02] transition-all duration-200"
                  >
                    <CheckCircle
                      size={18}
                      strokeWidth={2}
                      className="shrink-0 mt-0.5"
                      style={{ color: "#2A9D8F" }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display font-semibold text-neutral-900 text-sm mb-1 group-hover:text-[#2A9D8F] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-neutral-500 leading-relaxed">{service.description}</p>
                    </div>
                    <ArrowRight size={16} className="shrink-0 mt-0.5 ml-auto text-neutral-300 group-hover:text-[#2A9D8F] transition-colors" aria-hidden="true" />
                  </Link>
                </FadeInUp>
              ))}
            </div>

            <FadeInUp delay={0.4}>
              <div className="mt-8 flex flex-col xs:flex-row gap-3">
                <Link href="/painting-decorating" className="btn-primary justify-center">
                  All Painting Services
                </Link>
                <Link href="/contact" className="btn-outline justify-center">
                  Get a Free Quote
                </Link>
              </div>
            </FadeInUp>
          </div>

          {/* RIGHT — image grid: one tall feature shot + two stacked supporting shots.
              Aspect ratios matched to our real (portrait) project photos rather than
              forcing them into wide landscape frames. */}
          <FadeInUp delay={0.12} className="grid grid-cols-2 gap-3">
            <div className="relative rounded-xl overflow-hidden row-span-2" style={{ aspectRatio: "3/4" }}>
              <ProjectImage
                src="/images/interior-before-after-essex.jpg"
                alt="Room transformed from bare plaster to a freshly painted dark grey feature wall — interior painting and decorating in Billericay, MNC Construction"
                priority
                sizes="(max-width: 1024px) 50vw, 24vw"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ProjectImage
                src="/images/exterior-render-before-after-essex.jpg"
                alt="Exterior render transformed from bare pebbledash to fresh white paint — exterior painting Essex, MNC Construction"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <ProjectImage
                src="/images/front-door-painting-billericay.jpg"
                alt="Front door painting Billericay — MNC Construction"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </div>
          </FadeInUp>

        </div>
      </div>
    </section>
  );
}
