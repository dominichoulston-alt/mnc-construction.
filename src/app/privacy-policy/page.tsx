import type { Metadata } from "next";
import { BUSINESS_NAME, EMAIL_ADDRESS } from "@/lib/constants";

export const metadata: Metadata = {
  title:       `Privacy Policy | ${BUSINESS_NAME}`,
  description: "Privacy policy for MNC Construction website.",
  robots:      { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="section-padding">
      <div className="container">
        <div className="max-w-2xl mx-auto prose prose-neutral">
          <h1 className="font-display font-bold text-neutral-900 mb-2" style={{ fontSize: "2rem" }}>
            Privacy Policy
          </h1>
          <p className="text-neutral-500 text-sm mb-8">Last updated: June 2025</p>

          <h2 className="font-display font-semibold text-neutral-900 text-lg mb-2">Who we are</h2>
          <p className="text-neutral-600 mb-6">
            {BUSINESS_NAME} is a painting and decorating company based in Billericay, Essex.
            This policy explains how we handle personal data submitted through this website.
          </p>

          <h2 className="font-display font-semibold text-neutral-900 text-lg mb-2">What data we collect</h2>
          <p className="text-neutral-600 mb-6">
            When you submit our contact form, we collect your name, phone number, email address, and the message you send.
            We do not collect any data unless you actively submit it.
          </p>

          <h2 className="font-display font-semibold text-neutral-900 text-lg mb-2">How we use your data</h2>
          <p className="text-neutral-600 mb-6">
            Your data is used solely to respond to your enquiry. We will not pass your details to third parties or use them for marketing without your explicit consent.
          </p>

          <h2 className="font-display font-semibold text-neutral-900 text-lg mb-2">Contact</h2>
          <p className="text-neutral-600">
            Questions about this policy? Email{" "}
            <a href={`mailto:${EMAIL_ADDRESS}`} style={{ color: "#2A9D8F" }}>
              {EMAIL_ADDRESS}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
