// ─────────────────────────────────────────────────────────────────────────────
//  GalleryPreview — 6-image masonry-style grid on the homepage
//  Edit images in: src/data/gallery.ts
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProjectImage } from "@/components/common/ProjectImage";
import { galleryItems } from "@/data/gallery";

export function GalleryPreview() {
  const featured = galleryItems.filter((g) => g.featured).slice(0, 6);

  return (
    <section aria-label="Our Work — Project Gallery" className="section-padding section-grey">
      <div className="container">

        <FadeInUp delay={0}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Our Work"
              headline="Recent Projects Across Essex"
              subhead="A selection of painting, decorating and property improvement projects."
            />
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto pb-1"
              style={{ color: "#2A9D8F" }}
            >
              View all projects
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        {/* 3-column grid — consistent aspect ratio suits our mostly-portrait project photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((item, i) => (
            <FadeInUp key={item.id} delay={0.06 * i}>
              <Link
                href="/gallery"
                className="group relative block rounded-xl overflow-hidden shadow-card hover:shadow-card-md transition-shadow duration-200"
                aria-label={`${item.title} — ${item.location}`}
              >
                <div
                  className="relative w-full bg-neutral-100"
                  style={{ aspectRatio: "4/5" }}
                >
                  <ProjectImage
                    src={item.src}
                    alt={item.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/40 transition-colors duration-300 flex items-end p-4">
                    <div className="translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-white font-semibold text-sm leading-tight">{item.title}</p>
                      <p className="text-white/70 text-xs mt-0.5">{item.location} · {item.service}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeInUp>
          ))}
        </div>

        <FadeInUp delay={0.3}>
          <div className="text-center mt-10">
            <Link href="/gallery" className="btn-primary">
              View Full Gallery
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

      </div>
    </section>
  );
}
