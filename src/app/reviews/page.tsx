import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { testimonials } from "@/data/testimonials";
import { BUSINESS_NAME, GOOGLE_REVIEW_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Customer Reviews — Painter & Decorator Essex | ${BUSINESS_NAME}`,
  description: "See what homeowners and businesses across Billericay and Essex say about MNC Construction.",
};

export default function ReviewsPage() {
  return (
    <>
      <div className="section-grey section-padding">
        <div className="container">
          <FadeInUp delay={0}>
            <p className="eyebrow mb-3">Reviews</p>
            <h1
              className="font-display font-bold text-neutral-900 tracking-tight mb-4"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", lineHeight: 1.1 }}
            >
              What Our Customers<br /><span style={{ color: "#2A9D8F" }}>Say About Us</span>
            </h1>
            <p className="text-neutral-600 text-sm mb-4" style={{ maxWidth: "480px" }}>
              Example testimonials shown below — real client reviews coming soon.
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
              aria-label="Leave us a Google review"
            >
              Leave a Review on Google
            </a>
          </FadeInUp>
        </div>
      </div>

      <section className="section-padding bg-white" aria-label="All customer reviews">
        <div className="container">
          <FadeInUp delay={0}>
            <SectionHeader
              eyebrow="What Our Customers Say"
              headline="Honest Reviews from Real Customers"
              align="center"
            />
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {testimonials.map((review, i) => (
              <FadeInUp key={review.id} delay={0.05 * i}>
                <div
                  className="card-base p-6 rounded-xl flex flex-col h-full"
                  style={{ borderRadius: "0.875rem" }}
                >
                  <div className="flex gap-0.5 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                    {[...Array(review.rating)].map((_, s) => (
                      <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote size={20} className="text-neutral-200 mb-3" strokeWidth={2} aria-hidden="true" />
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1 italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <p className="font-semibold text-neutral-900 text-sm">{review.name}</p>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      {review.service} · {review.date}
                    </p>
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
