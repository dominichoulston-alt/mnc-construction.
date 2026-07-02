import type { Metadata } from "next";
import { SEO_DEFAULTS } from "@/lib/constants";

// ── Homepage sections ─────────────────────────────────────────────────────────
import { Hero }               from "@/components/sections/Hero";
import { TrustBar }           from "@/components/sections/TrustBar";
import { PaintingSection }    from "@/components/sections/PaintingSection";
import { GalleryPreview }     from "@/components/sections/GalleryPreview";
import { SupportingServices } from "@/components/sections/SupportingServices";
import { AboutSection }       from "@/components/sections/AboutSection";
import { WhyChooseUs }        from "@/components/sections/WhyChooseUs";
import { AreasCovered }       from "@/components/sections/AreasCovered";
import { Reviews }            from "@/components/sections/Reviews";
import { CtaBanner }          from "@/components/sections/CtaBanner";
import { ContactSection }     from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title:       SEO_DEFAULTS.title,
  description: SEO_DEFAULTS.description,
  alternates:  { canonical: SEO_DEFAULTS.url },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <PaintingSection />
      <GalleryPreview />
      <SupportingServices />
      <AboutSection />
      <WhyChooseUs />
      <AreasCovered />
      <Reviews />
      <CtaBanner />
      <ContactSection />
    </>
  );
}
