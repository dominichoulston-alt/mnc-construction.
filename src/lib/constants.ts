// ─────────────────────────────────────────────────────────────────────────────
//  MNC Construction — Site-wide constants
//  EDIT THIS FILE to update contact details, business info, and service areas.
//  This is the single source of truth — changes here update the whole site.
// ─────────────────────────────────────────────────────────────────────────────

// ── Business identity ─────────────────────────────────────────────────────────
export const BUSINESS_NAME        = "MNC Construction";
export const BUSINESS_TAGLINE     = "Quality You Can See";
export const BUSINESS_DESCRIPTION =
  "Professional painting and decorating services for homes and businesses across Billericay and Essex. Careful preparation, clean and tidy work, and trusted by local homeowners.";

// ── Contact details ───────────────────────────────────────────────────────────
// No personal or home address is stored or displayed anywhere on the site.
export const PHONE_NUMBER         = "07778 341488";
export const PHONE_NUMBER_HREF    = "tel:07778341488";
export const EMAIL_ADDRESS        = "xmncconstructionx@outlook.com";
export const WHATSAPP_NUMBER      = "447778341488";                  // country code + digits, no +

// ── Business location & coverage ─────────────────────────────────────────────
export const BUSINESS_TOWN        = "Billericay";
export const BUSINESS_COUNTY      = "Essex";
export const GOOGLE_MAPS_AREA_URL = "https://maps.google.com/?q=Billericay,Essex";

// ── Response promise ──────────────────────────────────────────────────────────
export const RESPONSE_PROMISE     = "We respond to all enquiries within 24 hours.";

// ── Contact form ───────────────────────────────────────────────────────────────
// TODO PLACEHOLDER — replace with your real Formspree endpoint before launch.
// 1. Sign up free at https://formspree.io and create a new form.
// 2. Copy the endpoint it gives you (looks like https://formspree.io/f/xxxxxxxx).
// 3. Paste it in as the value below, replacing the whole placeholder string.
// This value is safe to expose publicly — a Formspree endpoint is meant to be
// embedded in client-side code, it is not a secret API key.
export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/TODO_REPLACE_WITH_REAL_FORM_ID";

// ── Google reviews ────────────────────────────────────────────────────────────
// TODO PLACEHOLDER — these are NOT real links. Replace both with the real
// Google Business Profile URLs before launch. Deliberately left as obvious
// fake domains so they can never be mistaken for genuine links.
export const GOOGLE_REVIEW_URL    = "https://TODO-REPLACE-WITH-REAL-GOOGLE-REVIEW-LINK.example";
export const GOOGLE_PROFILE_URL   = "https://TODO-REPLACE-WITH-REAL-GOOGLE-PROFILE-LINK.example";

// ── Trust signals ─────────────────────────────────────────────────────────────
// Proof-safe messaging only. Do NOT add years-trading, insurance cover,
// review counts/ratings, or project counts here until real figures are
// confirmed by the business owner and can be evidenced.
export const TRUST_POINTS = [
  "Careful Preparation",
  "Clean & Tidy Work",
  "Domestic & Commercial",
  "Local Essex Service",
  "Free Quotes",
  "Clear Communication",
  "Respect For Your Property",
  "Quality Finish",
] as const;

// ── SEO defaults — override per page via Next.js Metadata API ─────────────────
export const SEO_DEFAULTS = {
  siteName:    BUSINESS_NAME,
  title:       `Painter & Decorator in Billericay, Essex | ${BUSINESS_NAME}`,
  description: BUSINESS_DESCRIPTION,
  url:         "https://TODO-REPLACE-WITH-REAL-DOMAIN.example", // TODO PLACEHOLDER — not the live domain yet
  ogImage:     "/images/og-image.jpg",
} as const;

// ── Navigation ────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Painting & Decorating", href: "/painting-decorating" },
  { label: "Services",              href: "/services"            },
  { label: "Gallery",               href: "/gallery"             },
  { label: "About",                 href: "/about"               },
  { label: "Areas Covered",         href: "/areas-covered"       },
  { label: "Contact",               href: "/contact"             },
] as const;

// ── Service areas ─────────────────────────────────────────────────────────────
export const PRIMARY_SERVICE_AREAS = [
  "Billericay", "Brentwood", "Chelmsford", "Basildon",
  "Wickford", "Rayleigh", "Southend-on-Sea",
] as const;

export const EXTENDED_SERVICE_AREAS = [
  "Ingatestone", "Shenfield", "Hutton", "Galleywood",
  "Stock", "Writtle", "Danbury", "South Woodham Ferrers",
  "Burnham-on-Crouch", "Maldon", "Witham", "Braintree",
  "Colchester", "Canvey Island", "Leigh-on-Sea", "Benfleet",
] as const;

// ── Painting services (primary) ───────────────────────────────────────────────
export const PAINTING_SERVICES = [
  { id: "interior-painting",   title: "Interior Painting & Decorating", description: "Full room redecorations, ceilings, walls, woodwork and trims finished to a flawless standard.", href: "/painting-decorating#interior" },
  { id: "exterior-painting",   title: "Exterior Painting & Decorating", description: "Weather-resistant exterior painting for rendered walls, masonry, soffits, fascias and doors.", href: "/painting-decorating#exterior" },
  { id: "commercial-decorating",title: "Commercial Decorating",          description: "Professional decorating for offices, retail units and commercial spaces across Essex.",           href: "/painting-decorating#commercial" },
  { id: "door-painting",       title: "Front Door & Garage Door Painting",description: "Transform your kerb appeal with a freshly painted front door or garage door in any colour.",  href: "/painting-decorating#doors" },
] as const;

// ── Supporting services (secondary) — decorating-adjacent trades only ────────
export const SUPPORTING_SERVICES = [
  { id: "property-maintenance",  title: "Property Maintenance",      description: "Reliable ongoing maintenance for residential and commercial properties across Essex.",  href: "/services#maintenance"    },
  { id: "kitchens-bathrooms",    title: "Kitchens & Bathrooms",      description: "Supply and fit of kitchens and bathrooms, from design through to full installation.",   href: "/services#kitchens"       },
  { id: "extensions-renovations",title: "Extensions & Renovations",  description: "Home extensions and full property renovations managed from start to finish.",           href: "/services#extensions"     },
  { id: "roofing-guttering",     title: "Roofing & Guttering",       description: "Roof repairs, felt replacement, and full gutter installation and maintenance.",          href: "/services#roofing"        },
  { id: "decking-outdoor",       title: "Decking & Outdoor Spaces",  description: "Timber decking, garden structures and outdoor space transformations.",                  href: "/services#decking"        },
  { id: "carpentry",             title: "Carpentry & Joinery",       description: "Bespoke carpentry, door fitting, skirting, architrave and timber repairs.",              href: "/services#carpentry"      },
  { id: "damp-proofing",        title: "Damp Proofing",              description: "Damp investigation, treatment and prevention for homes and commercial properties.",      href: "/services#damp"           },
  { id: "plumbing",             title: "Plumbing",                   description: "General plumbing, bathroom installations and leak repairs across Essex.",                href: "/services#plumbing"       },
] as const;

// ── Quote form service options ────────────────────────────────────────────────
export const QUOTE_SERVICE_OPTIONS = [
  { value: "interior-painting",    label: "Interior Painting & Decorating" },
  { value: "exterior-painting",    label: "Exterior Painting & Decorating" },
  { value: "commercial-decorating",label: "Commercial Decorating"          },
  { value: "door-painting",        label: "Front Door / Garage Door"       },
  { value: "property-maintenance", label: "Property Maintenance"           },
  { value: "kitchen-bathroom",     label: "Kitchens & Bathrooms"           },
  { value: "extension-renovation", label: "Extension or Renovation"        },
  { value: "roofing-guttering",    label: "Roofing & Guttering"            },
  { value: "decking",              label: "Decking & Outdoor Spaces"       },
  { value: "carpentry",            label: "Carpentry & Joinery"            },
  { value: "damp-proofing",        label: "Damp Proofing"                  },
  { value: "plumbing",             label: "Plumbing"                       },
  { value: "other",                label: "Other / Not Sure"               },
] as const;
