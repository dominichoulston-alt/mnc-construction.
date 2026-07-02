import type { Metadata } from "next";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectImage } from "@/components/common/ProjectImage";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { galleryItems } from "@/data/gallery";
import { BUSINESS_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Project Gallery — Painting & Decorating Essex | ${BUSINESS_NAME}`,
  description: "View our painting and decorating project gallery — interior, exterior and commercial work across Billericay and Essex. MNC Construction.",
};

export default function GalleryPage() {
  return (
    <>
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <SectionHeader
              eyebrow="Our Work"
              headline="Project Gallery"
              subhead="A selection of painting, decorating and property improvement projects across Billericay and Essex."
            />
          </FadeInUp>
        </div>
      </div>

      <section className="section-padding bg-white" aria-label="Gallery grid">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <FadeInUp key={item.id} delay={0.04 * i}>
                <div
                  className="group relative rounded-xl overflow-hidden shadow-card"
                  style={{ aspectRatio: "4/5" }}
                >
                  <ProjectImage
                    src={item.src}
                    alt={item.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/50 transition-colors duration-300 flex items-end p-4">
                    <div className="translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <p className="text-white/70 text-xs mt-0.5">{item.location} · {item.service}</p>
                    </div>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
