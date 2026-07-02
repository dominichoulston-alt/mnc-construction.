"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Reviews } from "@/components/sections/Reviews";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { aboutContent } from "@/data/about";

const STATS = [
  { value: "Careful Preparation" },
  { value: "Clean & Tidy Work" },
  { value: "Domestic & Commercial" },
  { value: "Local Essex Service" },
] as const;

export default function AboutPage() {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-3">About Us</p>
            <h1
              className="font-display font-bold text-neutral-900 tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
            >
              {aboutContent.headline}
            </h1>
            <p className="text-neutral-600" style={{ fontSize: "1.0625rem", maxWidth: "560px" }}>
              {aboutContent.subheadline}
            </p>
          </FadeInUp>
        </div>
      </div>

      {/* Story section */}
      <section className="section-padding bg-white" aria-label="Our story">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <FadeInUp delay={0}>
              <SectionHeader eyebrow="Our Story" headline="Local Craftsmen. Premium Finish." />
              <div className="mt-5 space-y-4">
                {aboutContent.body.map((para, i) => (
                  <p key={i} className="text-neutral-600 leading-relaxed" style={{ fontSize: "1.0625rem" }}>
                    {para}
                  </p>
                ))}
              </div>
              <Link href="/contact" className="btn-primary mt-8 inline-flex">
                Get a Free Quote
              </Link>
            </FadeInUp>

            <FadeInUp delay={0.1} className="max-w-[420px] mx-auto lg:mx-0 lg:ml-auto">
              <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4", boxShadow: "0 20px 50px -10px rgba(0,0,0,0.18)" }}>
                {!imgError ? (
                  <Image
                    src={aboutContent.image}
                    alt={aboutContent.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <ImagePlaceholder filename="/public/images/company-van-billericay.jpg" label="Team / about photo" className="absolute inset-0" />
                )}
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-grey section-padding" aria-label="Key figures">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map(({ value }) => (
              <FadeInUp key={value} delay={0}>
                <div className="bg-white rounded-2xl p-6 text-center flex items-center justify-center" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.06)", minHeight: "6rem" }}>
                  <p className="font-display font-semibold" style={{ fontSize: "1.0625rem", color: "#2A9D8F" }}>{value}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Reviews />
      <CtaBanner />
    </>
  );
}
