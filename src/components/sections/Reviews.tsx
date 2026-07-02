// ─────────────────────────────────────────────────────────────────────────────
//  Reviews — 3-card testimonial section on homepage
//  Edit reviews in: src/data/testimonials.ts
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { Star, ArrowRight, Quote } from "lucide-react";
import { FadeInUp } from "@/components/animations/FadeInUp";
import { SectionHeader } from "@/components/common/SectionHeader";
import { testimonials } from "@/data/testimonials";

export function Reviews() {
  const featured = testimonials.filter((t) => t.featured);

  return (
    <section aria-label="Customer Reviews" className="section-padding bg-white">
      <div className="container">

        <FadeInUp delay={0}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Reviews"
              headline="What Our Customers Say"
              subhead="Example testimonials shown below — real client reviews coming soon."
            />
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
              style={{ color: "#2A9D8F" }}
            >
              All reviews
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((review, i) => (
            <FadeInUp key={review.id} delay={0.08 * i}>
              <div
                className="card-base p-6 rounded-xl flex flex-col h-full"
                style={{ borderRadius: "0.875rem" }}
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, s) => (
                    <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </div>

                {/* Quote */}
                <Quote size={20} className="text-neutral-200 mb-3" strokeWidth={2} aria-hidden="true" />
                <p className="text-sm text-neutral-600 leading-relaxed flex-1 italic">
                  &ldquo;{review.quote}&rdquo;
                </p>

                {/* Attribution */}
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

        <FadeInUp delay={0.28}>
          <div className="mt-10 text-center">
            <Link href="/reviews" className="btn-outline">
              Read All Reviews
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </FadeInUp>

      </div>
    </section>
  );
}
