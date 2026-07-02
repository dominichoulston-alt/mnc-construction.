"use client";
// ─────────────────────────────────────────────────────────────────────────────
//  AboutSection — homepage about snippet
//  Edit copy in: src/data/about.ts
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { aboutContent } from "@/data/about";

const STATS = [
  { value: "Careful Preparation" },
  { value: "Clean & Tidy Work" },
  { value: "Local Essex Service" },
] as const;

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-label="About MNC Construction" className="section-padding section-grey">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image */}
          <FadeInUp delay={0.05} className="relative order-2 lg:order-1 max-w-[420px] mx-auto lg:mx-0">
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                aspectRatio: "3/4",
                boxShadow: "0 20px 50px -10px rgba(0,0,0,0.18)",
              }}
            >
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
                <ImagePlaceholder
                  filename="/public/images/company-van-billericay.jpg"
                  label="Team / about photo"
                  className="absolute inset-0"
                />
              )}
            </div>

            {/* Stat cards row */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {STATS.map(({ value }) => (
                <div
                  key={value}
                  className="bg-white rounded-xl p-3 text-center flex items-center justify-center"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)", minHeight: "4.5rem" }}
                >
                  <p
                    className="font-display font-semibold text-neutral-900 leading-snug"
                    style={{ fontSize: "0.8125rem", color: "#2A9D8F" }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <FadeInUp delay={0}>
              <SectionHeader
                eyebrow="About Us"
                headline={aboutContent.headline}
                subhead={aboutContent.subheadline}
              />
            </FadeInUp>
            <div className="mt-5 space-y-4">
              {aboutContent.body.map((para, i) => (
                <FadeInUp key={i} delay={0.1 + i * 0.08}>
                  <p className="text-neutral-600 leading-relaxed" style={{ fontSize: "1.0625rem" }}>
                    {para}
                  </p>
                </FadeInUp>
              ))}
            </div>
            <FadeInUp delay={0.28}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-7 font-semibold text-sm"
                style={{ color: "#2A9D8F" }}
              >
                More about us
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </Link>
            </FadeInUp>
          </div>

        </div>
      </div>
    </section>
  );
}
