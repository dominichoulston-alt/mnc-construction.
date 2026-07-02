// ─────────────────────────────────────────────────────────────────────────────
//  TESTIMONIALS
//  ⚠ PLACEHOLDER CONTENT — these are illustrative example testimonials only,
//  not real customer reviews. They use role/location labels (not real names)
//  so they cannot be mistaken for genuine Google reviews. Replace every entry
//  with real client feedback — with permission — before launch.
//  Edit this file to update reviews shown on the homepage and /reviews page.
//  Add as many as you like — the homepage shows the first 3.
// ─────────────────────────────────────────────────────────────────────────────

export interface Testimonial {
  id:       string;
  name:     string;
  location: string;
  rating:   number;
  date:     string;
  service:  string;
  quote:    string;
  featured: boolean; // true = shown on homepage
}

export const testimonials: Testimonial[] = [
  {
    id:       "placeholder-1",
    name:     "Homeowner, Billericay",
    location: "Billericay",
    rating:   5,
    date:     "Example testimonial",
    service:  "Interior Painting & Decorating",
    quote:    "MNC transformed our entire downstairs. Every edge was perfectly cut in, the prep work was meticulous, and the team were respectful of our home throughout. Our hallway and living room look incredible. Would 100% recommend.",
    featured: true,
  },
  {
    id:       "placeholder-2",
    name:     "Homeowner, Brentwood",
    location: "Brentwood",
    rating:   5,
    date:     "Example testimonial",
    service:  "Exterior Painting",
    quote:    "Had the full exterior of our Victorian semi painted. The finish is immaculate — completely transformed the kerb appeal. Turned up exactly when they said, cleaned up every day, and the price was fair. Can't ask for more.",
    featured: true,
  },
  {
    id:       "placeholder-3",
    name:     "Homeowner, Chelmsford",
    location: "Chelmsford",
    rating:   5,
    date:     "Example testimonial",
    service:  "Interior Painting & Decorating",
    quote:    "We've used MNC twice now and they never disappoint. Thorough, professional and the quality of their work speaks for itself. Our bedroom looks like something out of a magazine. Highly recommend.",
    featured: true,
  },
  {
    id:       "placeholder-4",
    name:     "Landlord, Wickford",
    location: "Wickford",
    rating:   5,
    date:     "Example testimonial",
    service:  "Property Maintenance",
    quote:    "Reliable, tidy and good value. MNC handled several maintenance jobs on our rental property and communicated well throughout. I'll be using them again without hesitation.",
    featured: false,
  },
  {
    id:       "placeholder-5",
    name:     "Homeowner, Rayleigh",
    location: "Rayleigh",
    rating:   5,
    date:     "Example testimonial",
    service:  "Front Door Painting",
    quote:    "Such a difference a painted front door makes. The team were quick, professional, and the finish is perfect. Already had three neighbours ask who did it!",
    featured: false,
  },
  {
    id:       "placeholder-6",
    name:     "Local Business, Basildon",
    location: "Basildon",
    rating:   5,
    date:     "Example testimonial",
    service:  "Commercial Decorating",
    quote:    "Used MNC to repaint our office. Minimal disruption, completed on schedule and the result is excellent. A professional outfit from start to finish.",
    featured: false,
  },
];
