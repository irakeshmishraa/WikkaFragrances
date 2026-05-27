// Navigation Structure
export const NAV_ITEMS = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/our-story" },
      { label: "Founder's Message", href: "/founder" },
      { label: "Certifications & Compliance", href: "/certifications" },
      { label: "Sustainability & Safety", href: "/sustainability" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Scent Marketing", href: "/scent-marketing" },
      { label: "Signature Fragrances", href: "/signature-fragrances" },
      { label: "Aromatherapy Solutions", href: "/aromatherapy-solutions" },
      { label: "Home Fragrance Solutions", href: "/home-fragrance-solutions" },
      { label: "Hotel Fragrance Solutions", href: "/hotel-fragrance-solutions" },
      { label: "Retail Fragrance Solutions", href: "/retail-fragrance-solutions" },
      { label: "Corporate Fragrance Solutions", href: "/corporate-fragrance-solutions" },
      { label: "Healthcare Fragrance Solutions", href: "/healthcare-fragrance-solutions" },
      { label: "Airport Fragrance Solutions", href: "/airport-fragrance-solutions" },
      { label: "Mall Fragrance Solutions", href: "/mall-fragrance-solutions" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Luxury Hotels", href: "/industries#hotels" },
      { label: "Corporate Offices", href: "/industries#corporate" },
      { label: "Retail & Malls", href: "/industries#retail" },
      { label: "Healthcare", href: "/industries#healthcare" },
      { label: "Airports", href: "/industries#airports" },
      { label: "Wellness & Spas", href: "/industries#wellness" },
      { label: "Real Estate", href: "/industries#realestate" },
      { label: "Restaurants & Cafes", href: "/industries#restaurants" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Essential Oils", href: "/shop?category=essential-oils" },
      { label: "Aroma Diffusers", href: "/shop?category=diffusers" },
      { label: "Reed Diffusers", href: "/shop?category=reed-diffusers" },
      { label: "Scented Candles", href: "/shop?category=candles" },
      { label: "Luxury Gift Sets", href: "/shop?category=gift-sets" },
      { label: "Wellness Kits", href: "/shop?category=wellness-kits" },
    ],
  },
  {
    label: "Case Studies",
    href: "/case-studies",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

// Client Logos
export const CLIENTS = [
  "Google",
  "Hyatt",
  "Raffles",
  "Fairmont",
  "PwC",
  "Brookfield",
  "Embassy Group",
  "Nexus Malls",
  "Delhi Airport",
  "Siemens",
  "Sodexo",
  "Max Hospitals",
  "PVR",
  "Capgemini",
  "GMR Group",
  "Lulu Malls",
];

// Industries Served
export const INDUSTRIES = [
  { name: "Luxury Hotels", icon: "hotel", description: "Create signature lobby experiences that guests remember forever" },
  { name: "Resorts", icon: "palmtree", description: "Immersive tropical and wellness scent experiences" },
  { name: "Retail Stores", icon: "store", description: "Increase dwell time and purchase intent with strategic scenting" },
  { name: "Shopping Malls", icon: "building", description: "Transform vast spaces into fragrant destinations" },
  { name: "Corporate Offices", icon: "briefcase", description: "Boost productivity and well-being with cognitive fragrances" },
  { name: "Coworking Spaces", icon: "users", description: "Energize creative spaces with focus-enhancing aromas" },
  { name: "Airports", icon: "plane", description: "Calm travelers and elevate the transit experience" },
  { name: "Hospitals", icon: "heart", description: "Reduce anxiety and promote healing through therapeutic scents" },
  { name: "Wellness Spaces", icon: "sparkles", description: "Deepen relaxation with therapeutic aromatherapy blends" },
  { name: "Gyms & Spas", icon: "dumbbell", description: "Energize workouts and enhance spa treatments" },
  { name: "Cafes & Restaurants", icon: "coffee", description: "Complement culinary experiences with ambient scenting" },
  { name: "Luxury Residences", icon: "home", description: "Bespoke home fragrance for discerning homeowners" },
  { name: "Real Estate", icon: "building2", description: "Elevate experience centers and model apartments" },
  { name: "Entertainment", icon: "film", description: "Create immersive sensory experiences in cinemas and venues" },
  { name: "Cinemas", icon: "clapperboard", description: "Multi-sensory movie experiences through scent diffusion" },
  { name: "Luxury Homeowners", icon: "crown", description: "Personalized fragrance consulting for elite residences" },
];

// Shop Categories
export const SHOP_CATEGORIES = [
  { name: "Essential Oils", slug: "essential-oils", description: "Pure, therapeutic-grade essential oils" },
  { name: "Aroma Diffusers", slug: "diffusers", description: "Premium cold-air diffusion technology" },
  { name: "Reed Diffusers", slug: "reed-diffusers", description: "Elegant continuous fragrance" },
  { name: "Home Fragrance Sprays", slug: "sprays", description: "Instant ambiance transformation" },
  { name: "Scented Candles", slug: "candles", description: "Hand-poured luxury candles" },
  { name: "Aromatherapy Oils", slug: "aromatherapy-oils", description: "Healing blends for wellness" },
  { name: "Signature Fragrance Oils", slug: "signature-oils", description: "Bespoke fragrance concentrates" },
  { name: "Sleep & Relaxation", slug: "sleep-relaxation", description: "Calming bedtime rituals" },
  { name: "Stress Relief", slug: "stress-relief", description: "Tension-releasing aromatics" },
  { name: "Luxury Gift Sets", slug: "gift-sets", description: "Curated luxury gift experiences" },
  { name: "Wellness Kits", slug: "wellness-kits", description: "Complete wellness collections" },
];

// Testimonials
export const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    role: "General Manager",
    company: "Hyatt Regency",
    quote: "Wikka transformed our lobby into an unforgettable sensory experience. Guests consistently mention the signature scent as a highlight of their stay.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    role: "Head of Facilities",
    company: "Google India",
    quote: "The custom fragrance solution for our offices has measurably improved employee satisfaction scores. The team loves the energizing morning blend.",
    rating: 5,
  },
  {
    name: "Ankit Verma",
    role: "Director of Operations",
    company: "Nexus Malls",
    quote: "Since implementing Wikka's scent marketing across our properties, we've seen a 23% increase in average dwell time. The ROI is remarkable.",
    rating: 5,
  },
  {
    name: "Dr. Sunita Kapoor",
    role: "Chief Medical Officer",
    company: "Max Hospitals",
    quote: "The therapeutic blends have created a noticeably calmer environment for our patients. Staff feedback has been overwhelmingly positive.",
    rating: 5,
  },
];

// Certifications
export const CERTIFICATIONS = [
  { name: "IFRA Certified", description: "International Fragrance Association compliance" },
  { name: "REACH Compliant", description: "EU chemical safety regulation" },
  { name: "Cruelty Free", description: "No animal testing in any product" },
  { name: "Phthalate Free", description: "Zero harmful phthalates" },
  { name: "Therapeutic Grade", description: "Highest purity essential oils" },
  { name: "ISO 9001", description: "Quality management certified" },
];

// FAQ Data
export const FAQS = [
  {
    question: "What is scent marketing and how does it work?",
    answer: "Scent marketing is the strategic use of fragrance to influence customer behavior, enhance brand perception, and create memorable experiences. Our cold-air diffusion technology disperses micro-fine fragrance particles throughout your space, creating a consistent and luxurious ambient scent without heat, residue, or wet surfaces.",
  },
  {
    question: "Are your fragrances safe for enclosed spaces?",
    answer: "Absolutely. All our fragrances are IFRA-certified and REACH-compliant, meaning they meet the highest international safety standards. We use no phthalates, benzene, or harmful chemicals. Our formulations are therapeutic-grade and safe for continuous use in any commercial or residential environment.",
  },
  {
    question: "Can you create a custom signature scent for our brand?",
    answer: "Yes! Custom scent creation is our specialty. Our Master Perfumer works closely with your team to understand your brand identity, target audience, and desired emotional response. We then craft a bespoke fragrance that becomes your unique olfactory brand signature.",
  },
  {
    question: "What industries do you serve?",
    answer: "We serve luxury hotels, corporate offices, retail stores, shopping malls, airports, hospitals, wellness centers, spas, restaurants, real estate experience centers, entertainment venues, and luxury residences. Each solution is tailored to the specific needs and objectives of the industry.",
  },
  {
    question: "How long does a fragrance consultation take?",
    answer: "Our initial consultation is complimentary and typically takes 30-45 minutes. We discuss your space, objectives, and preferences. Following the consultation, we present fragrance recommendations within 5-7 business days, with full implementation typically completed within 2-3 weeks.",
  },
  {
    question: "Do you offer maintenance and refill services?",
    answer: "Yes, we provide comprehensive maintenance plans including regular refills, equipment servicing, and fragrance rotation recommendations. Our team ensures your scent experience remains consistent and optimal year-round.",
  },
  {
    question: "What is the ROI of scent marketing?",
    answer: "Studies show that strategic scent marketing can increase dwell time by up to 40%, boost purchase intent by 80%, and improve brand recall by 65%. Our clients consistently report significant improvements in customer satisfaction scores and revenue metrics.",
  },
  {
    question: "Can I book a free demonstration?",
    answer: "Absolutely! We offer complimentary scent demonstrations at your premises. Our fragrance consultant will bring a curated selection of fragrances suited to your space and walk you through the possibilities. Book your free demo through our website or WhatsApp.",
  },
];

// Process Steps
export const PROCESS_STEPS = [
  { step: 1, title: "Consultation", description: "Understanding your space, brand, and objectives" },
  { step: 2, title: "Fragrance Design", description: "Crafting bespoke scent profiles for your environment" },
  { step: 3, title: "Trial & Refinement", description: "On-site testing and fine-tuning the experience" },
  { step: 4, title: "Implementation", description: "Professional installation of diffusion systems" },
  { step: 5, title: "Ongoing Support", description: "Regular maintenance, refills, and optimization" },
];

// WhatsApp
export const WHATSAPP_NUMBER = "919999999999";
export const WHATSAPP_MESSAGE = "Hi! I'm interested in Wikka's fragrance solutions. Can you help me?";
