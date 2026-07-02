// ─────────────────────────────────────────────────────────────────────────────
//  TrustBar — credibility strip between Hero and main content
// ─────────────────────────────────────────────────────────────────────────────

import { ShieldCheck, Star, Clock, Paintbrush, Phone } from "lucide-react";
import { PHONE_NUMBER, PHONE_NUMBER_HREF } from "@/lib/constants";

const items = [
  { icon: ShieldCheck, text: "Respect For Your Property"  },
  { icon: Star,        text: "Quality Finish"              },
  { icon: Clock,       text: "Careful Preparation"          },
  { icon: Paintbrush,  text: "Domestic & Commercial"        },
] as const;

export function TrustBar() {
  return (
    <div className="bg-neutral-900 text-white" aria-label="Trust signals">
      <div className="container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4">

          {/* Trust items */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            {items.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon size={14} style={{ color: "#2A9D8F" }} strokeWidth={2} aria-hidden="true" />
                <span className="text-xs font-medium text-neutral-300 whitespace-nowrap">{text}</span>
              </div>
            ))}
          </div>

          {/* Phone CTA */}
          <a
            href={PHONE_NUMBER_HREF}
            className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white hover:text-[#2A9D8F] transition-colors duration-200 shrink-0"
            aria-label={`Call us free on ${PHONE_NUMBER}`}
          >
            <Phone size={14} strokeWidth={2.5} style={{ color: "#2A9D8F" }} aria-hidden="true" />
            {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </div>
  );
}
