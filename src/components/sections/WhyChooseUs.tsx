// ─────────────────────────────────────────────────────────────────────────────
//  WhyChooseUs — 6-card grid of differentiators
//  Edit points in: src/data/about.ts (whyChooseUs)
// ─────────────────────────────────────────────────────────────────────────────

import { ShieldCheck, Star, Clock, Paintbrush, ThumbsUp, MapPin, type LucideProps } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { whyChooseUs } from "@/data/about";

type IconType = React.ComponentType<LucideProps>;

const ICON_MAP: Record<string, IconType> = {
  ShieldCheck, Star, Clock, Paintbrush, ThumbsUp, MapPin,
};

export function WhyChooseUs() {
  return (
    <section aria-label="Why Choose MNC Construction" className="section-padding bg-white">
      <div className="container">

        <FadeInUp delay={0}>
          <SectionHeader
            eyebrow="Why Choose Us"
            headline="What Sets MNC Construction Apart"
            subhead="Painting and decorating is a trust business. Here's why Essex homeowners and businesses choose us."
            align="center"
          />
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {whyChooseUs.map(({ iconName, title, body }, i) => {
            const Icon = (ICON_MAP[iconName] ?? ShieldCheck) as IconType;
            return (
              <FadeInUp key={title} delay={0.06 * i}>
                <div className="card-base p-6 rounded-xl h-full">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(42,157,143,0.09)" }}
                    aria-hidden="true"
                  >
                    <Icon size={20} strokeWidth={1.75} className="text-[#2A9D8F]" />
                  </div>
                  <h3 className="font-display font-semibold text-neutral-900 text-sm mb-2">{title}</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">{body}</p>
                </div>
              </FadeInUp>
            );
          })}
        </div>

      </div>
    </section>
  );
}
