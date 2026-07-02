// ─────────────────────────────────────────────────────────────────────────────
//  SERVICES DATA
//  Full service details used on /painting-decorating and /services pages.
//  Edit descriptions, images and bullet points here.
// ─────────────────────────────────────────────────────────────────────────────

export interface ServiceDetail {
  id:          string;
  title:       string;
  slug:        string;          // used as anchor #slug on the page
  description: string;         // short intro
  longDesc:    string;         // full paragraph for the dedicated section
  bullets:     string[];       // key points / what's included
  image:       string;         // /public/images/...
  imageAlt:    string;
  href:        string;
  isPrimary:   boolean;        // true = painting/decorating, false = supporting
}

// ── PAINTING & DECORATING (primary) ──────────────────────────────────────────
export const paintingServices: ServiceDetail[] = [
  {
    id:          "interior-painting",
    title:       "Interior Painting & Decorating",
    slug:        "interior",
    description: "Full room redecorations finished to a flawless standard.",
    longDesc:    "Whether you're refreshing a single room or redecorating your entire home, MNC Construction delivers interior painting and decorating that looks exceptional and lasts. We take pride in meticulous preparation — the foundation of any quality finish — and use premium trade paints to ensure a result you'll love for years to come.",
    bullets:     ["Full room redecorations", "Ceiling, wall and woodwork painting", "Feature walls and colour consultations", "Hallways, staircases and landings", "Furniture protection and full site cleanup"],
    image:       "/images/interior-before-after-essex.jpg",
    imageAlt:    "Room transformed from bare plaster to a freshly painted dark grey feature wall — before and after interior decorating by MNC Construction, Billericay, Essex",
    href:        "/painting-decorating#interior",
  isPrimary:   true,
  },
  {
    id:          "exterior-painting",
    title:       "Exterior Painting & Decorating",
    slug:        "exterior",
    description: "Weather-resistant exterior painting for all property types.",
    longDesc:    "First impressions matter. Our exterior painting service covers everything from rendered and masonry walls to timber cladding, soffits, fascias, and window frames. We use specialist weather-resistant paints and prepare surfaces thoroughly to ensure the finish withstands the Essex climate season after season.",
    bullets:     ["Rendered and masonry walls", "Soffits, fascias and guttering", "Timber cladding and fencing", "Window frames and door surrounds", "Power washing and surface preparation included"],
    image:       "/images/exterior-render-before-after-essex.jpg",
    imageAlt:    "Exterior render transformed from bare pebbledash to fresh white paint — before and after exterior painting by MNC Construction, Essex",
    href:        "/painting-decorating#exterior",
  isPrimary:   true,
  },
  {
    id:          "commercial-decorating",
    title:       "Commercial Decorating",
    slug:        "commercial",
    description: "Professional decorating for offices, retail and commercial spaces.",
    longDesc:    "MNC Construction works with businesses across Essex to deliver high-quality commercial decorating with minimal disruption. We can work out of hours, weekends, or in phases to keep your business running. From offices and retail units to landlord refreshes and managed properties, we deliver a professional finish every time.",
    bullets:     ["Offices and retail units", "Landlord and rental property refreshes", "Out-of-hours and weekend availability", "Large-area commercial spaces", "Managed property programmes"],
    image:       "/images/commercial-decorating-essex.jpg",
    imageAlt:    "Freshly decorated commercial office — MNC Construction, Essex",
    href:        "/painting-decorating#commercial",
  isPrimary:   true,
  },
  {
    id:          "door-painting",
    title:       "Front Door & Garage Door Painting",
    slug:        "doors",
    description: "Instant kerb appeal — transform your entrance in a day.",
    longDesc:    "A freshly painted front door can transform the look of your home in a single day. We specialise in painting composite, timber and steel doors to a smooth, durable finish in any colour. Garage doors, gates and railings are also included. The perfect upgrade before selling or simply refreshing your home's appearance.",
    bullets:     ["Composite, timber and steel doors", "Garage doors and gates", "Any RAL or BS colour available", "Smooth spray or brush finish", "Iron railings and metalwork"],
    image:       "/images/front-door-painting-billericay.jpg",
    imageAlt:    "Anthracite grey painted composite front door — MNC Construction, Billericay",
    href:        "/painting-decorating#doors",
  isPrimary:   true,
  },
];

// ── SUPPORTING SERVICES (secondary) ──────────────────────────────────────────
// Decorating-adjacent trades only.
export const supportingServices: ServiceDetail[] = [
  {
    id:          "property-maintenance",
    title:       "Property Maintenance",
    slug:        "maintenance",
    description: "Reliable ongoing maintenance for homes and businesses.",
    longDesc:    "Keep your property in peak condition with MNC Construction's property maintenance service. Whether you're a homeowner, landlord or business owner, we provide reliable, professional maintenance covering a wide range of trades under one roof.",
    bullets:     ["Ongoing maintenance contracts", "Landlord property management", "General repairs and upkeep", "Pre-sale and pre-let condition work", "Emergency call-out available"],
    image:       "/images/property-maintenance-essex.jpg",
    imageAlt:    "Property maintenance works — MNC Construction, Billericay, Essex",
    href:        "/services#maintenance",
  isPrimary:   false,
  },
  {
    id:          "kitchens-bathrooms",
    title:       "Kitchens & Bathrooms",
    slug:        "kitchens",
    description: "Supply and fit of kitchens and bathrooms end to end.",
    longDesc:    "From design and supply through to full installation, MNC Construction handles kitchen and bathroom projects from start to finish. We coordinate all trades and ensure a smooth, professional result with minimal disruption to your daily life.",
    bullets:     ["Full kitchen supply and fit", "Bathroom supply and fit", "Tiling and flooring", "All trades coordinated", "Full project management"],
    image:       "/images/bathroom-shower-essex.jpg",
    imageAlt:    "Newly finished marble-tiled bathroom with walk-in shower — MNC Construction, Essex",
    href:        "/services#kitchens",
  isPrimary:   false,
  },
  {
    id:          "extensions-renovations",
    title:       "Extensions & Renovations",
    slug:        "extensions",
    description: "Home extensions and full renovations managed end to end.",
    longDesc:    "Planning a home extension or full renovation? MNC Construction manages the entire project from planning through to the finishing touches. Our experienced team handles structural works, building regulation compliance, and full interior finishing.",
    bullets:     ["Single and double storey extensions", "Loft conversions", "Full property renovations", "Planning and building regs support", "End-to-end project management"],
    image:       "/images/extension-renovation-essex.jpg",
    imageAlt:    "Home extension and renovation works — MNC Construction, Essex",
    href:        "/services#extensions",
  isPrimary:   false,
  },
  {
    id:          "roofing-guttering",
    title:       "Roofing & Guttering",
    slug:        "roofing",
    description: "Roof repairs, felt, and full gutter installation.",
    longDesc:    "MNC Construction provides reliable roofing and guttering services across Essex. From minor repairs to full felt replacement and new gutter installation, we ensure your property is weatherproofed and protected.",
    bullets:     ["Roof tile and slate repairs", "Flat roof felt replacement", "Full gutter replacement", "Fascia and soffit work", "Chimney repointing"],
    image:       "/images/roofing-essex.jpg",
    imageAlt:    "Roofing and guttering works — MNC Construction, Essex",
    href:        "/services#roofing",
  isPrimary:   false,
  },
  {
    id:          "carpentry",
    title:       "Carpentry & Joinery",
    slug:        "carpentry",
    description: "Bespoke carpentry, door fitting and timber work.",
    longDesc:    "Our carpentry service covers everything from fitting new internal doors and skirting boards to bespoke built-in storage and timber repairs. All carpentry work is finished to a high standard, ready for painting or staining.",
    bullets:     ["Internal door fitting", "Skirting boards and architrave", "Built-in wardrobes and storage", "Staircase repairs", "Timber repairs and restoration"],
    image:       "/images/carpentry-essex.jpg",
    imageAlt:    "Carpentry and joinery works — MNC Construction, Essex",
    href:        "/services#carpentry",
  isPrimary:   false,
  },
  {
    id:          "damp-proofing",
    title:       "Damp Proofing",
    slug:        "damp",
    description: "Damp investigation, treatment and prevention.",
    longDesc:    "Damp can cause significant damage if left untreated. MNC Construction investigates the source, treats the problem, and prevents recurrence. We handle rising damp, penetrating damp, condensation and associated remedial works.",
    bullets:     ["Rising and penetrating damp treatment", "Damp membrane installation", "Condensation solutions", "Associated redecoration after treatment", "Written reports available"],
    image:       "/images/damp-proofing-essex.jpg",
    imageAlt:    "Damp proofing treatment — MNC Construction, Essex",
    href:        "/services#damp",
  isPrimary:   false,
  },
  {
    id:          "decking-outdoor",
    title:       "Decking & Outdoor Spaces",
    slug:        "decking",
    description: "Timber decking, garden structures and outdoor transformations.",
    longDesc:    "Transform your outdoor space with quality timber decking, pergolas, garden structures and fencing from MNC Construction. We design and build outdoor spaces that last, using treated timber and quality materials throughout.",
    bullets:     ["Composite and timber decking", "Pergolas and garden structures", "Fencing and gates", "Outdoor painting and staining", "Garden landscaping groundwork"],
    image:       "/images/decking-essex.jpg",
    imageAlt:    "Timber decking installation — MNC Construction, Essex",
    href:        "/services#decking",
  isPrimary:   false,
  },
  {
    id:          "plumbing",
    title:       "Plumbing",
    slug:        "plumbing",
    description: "General plumbing, installations and leak repairs.",
    longDesc:    "MNC Construction provides general plumbing services across Essex — from bathroom installations and radiator work to fixing leaks and replacing fixtures. We work alongside our other services to provide a fully coordinated finish.",
    bullets:     ["Bathroom and en-suite plumbing", "Radiator installation and repair", "Leak detection and repair", "Tap and fixture replacement", "Pipe repairs and upgrades"],
    image:       "/images/plumbing-essex.jpg",
    imageAlt:    "Plumbing works — MNC Construction, Essex",
    href:        "/services#plumbing",
  isPrimary:   false,
  },
];
