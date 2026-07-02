// ─────────────────────────────────────────────────────────────────────────────
//  GALLERY / PROJECT IMAGES
//  Edit this file to add, remove or update gallery photos.
//  Upload images to /public/images/ and update the src paths here.
//  The homepage shows items where featured: true (first 6).
// ─────────────────────────────────────────────────────────────────────────────

export interface GalleryItem {
  id:       string;
  src:      string;                     // path relative to /public
  alt:      string;                     // descriptive alt text for SEO + accessibility
  title:    string;                     // shown in gallery overlay
  location: string;                     // e.g. "Billericay" or "Brentwood, Essex"
  service:  string;                     // service category label
  featured: boolean;                    // show on homepage gallery preview
}

export const galleryItems: GalleryItem[] = [
  {
    id:       "living-room-redecoration",
    src:      "/images/living-room-redecoration-billericay.jpg",
    alt:      "Freshly redecorated living room with statement lighting and a bold feature wall — interior decorating by MNC Construction, Billericay, Essex",
    title:    "Living Room Redecoration",
    location: "Billericay",
    service:  "Interior Painting",
    featured: true,
  },
  {
    id:       "exterior-render",
    src:      "/images/exterior-render-before-after-essex.jpg",
    alt:      "Exterior render transformed from bare pebbledash to fresh white paint — before and after exterior house painting by MNC Construction, Essex",
    title:    "Exterior Render Transformation",
    location: "Essex",
    service:  "Exterior Painting",
    featured: true,
  },
  {
    id:       "front-door",
    src:      "/images/front-door-painting-billericay.jpg",
    alt:      "Anthracite grey painted composite front door — door painting by MNC Construction, Billericay",
    title:    "Anthracite Front Door",
    location: "Billericay",
    service:  "Door Painting",
    featured: true,
  },
  {
    id:       "bathroom-finish",
    src:      "/images/bathroom-finish-essex.jpg",
    alt:      "Newly finished bathroom with timber vanity shelf and stone countertop basin — bathroom decorating by MNC Construction, Essex",
    title:    "Bathroom Refresh",
    location: "Essex",
    service:  "Interior Painting",
    featured: true,
  },
  {
    id:       "kitchen-fit",
    src:      "/images/kitchen-fit-billericay.jpg",
    alt:      "Modern kitchen with newly fitted dark grey and white units — kitchen fitting by MNC Construction, Billericay, Essex",
    title:    "Modern Kitchen Fit",
    location: "Billericay",
    service:  "Kitchens & Bathrooms",
    featured: true,
  },
  {
    id:       "bedroom-transformation",
    src:      "/images/interior-before-after-bedroom-essex.jpg",
    alt:      "Bedroom wall transformed from bare plaster to a fresh olive green feature wall — before and after interior painting by MNC Construction, Essex",
    title:    "Bedroom Transformation",
    location: "Essex",
    service:  "Interior Painting",
    featured: true,
  },
  {
    id:       "commercial-office",
    src:      "/images/commercial-decorating-essex.jpg",
    alt:      "Freshly painted commercial office space — commercial decorating by MNC Construction, Essex",
    title:    "Commercial Office Decoration",
    location: "Basildon",
    service:  "Commercial Decorating",
    featured: false,
  },
  {
    id:       "bathroom-renovation",
    src:      "/images/bathroom-renovation-essex.jpg",
    alt:      "Renovated bathroom with marble-effect tiling, vanity unit and chrome towel rail — bathroom decorating by MNC Construction, Essex",
    title:    "Bathroom Renovation",
    location: "Essex",
    service:  "Interior Painting",
    featured: false,
  },
];
