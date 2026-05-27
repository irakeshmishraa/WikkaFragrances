import type { Metadata } from "next";

// SEO metadata for all pages
export const PAGE_SEO: Record<string, Metadata> = {
  home: {
    title: "Wikka Fragrance Solutions | Luxury Scent Marketing & Aromatherapy India",
    description:
      "Elevating brand experiences through bespoke aromas. IFRA-certified luxury fragrance solutions for hotels, corporate offices, retail, and homes. India's premier scent marketing company.",
    keywords:
      "scent marketing India, fragrance solutions India, luxury fragrance company, aroma branding, hotel scent marketing, retail scent branding, IFRA certified fragrances, aromatherapy solutions",
  },
  about: {
    title: "About Wikka Fragrance Solutions | India's Leading Scent Marketing Company",
    description:
      "Discover Wikka's journey as India's premier luxury fragrance solutions company. 500+ clients, 10+ years, IFRA-certified scent marketing excellence.",
    keywords: "about Wikka fragrance, scent marketing company India, aromatherapy company, fragrance solutions provider",
  },
  founder: {
    title: "Ms. Rupal Shabnam Tyagi | Founder & Master Perfumer | Wikka Fragrances",
    description:
      "London-trained aromatherapist and master perfumer leading India's luxury scent marketing revolution. Certified fragrance psychology expert.",
    keywords: "Rupal Shabnam Tyagi, master perfumer India, aromatherapist, fragrance expert, scent marketing pioneer",
  },
  solutions: {
    title: "Fragrance Solutions | Scent Marketing for Hotels, Offices & Retail | Wikka",
    description:
      "Bespoke fragrance solutions for luxury hotels, corporate offices, retail stores, malls, airports, and homes. IFRA-certified scent marketing systems.",
    keywords: "fragrance solutions, scent marketing services, commercial fragrance systems, luxury diffuser solutions India",
  },
  scentMarketing: {
    title: "Scent Marketing India | Aroma Branding & Fragrance Marketing | Wikka",
    description:
      "Transform customer experiences with strategic scent marketing. Increase dwell time by 40%, boost purchase intent by 80%. India's #1 scent marketing company.",
    keywords: "scent marketing India, aroma branding, fragrance marketing, olfactory branding, scent strategy",
  },
  industries: {
    title: "Industries We Serve | Fragrance Solutions for 16+ Industries | Wikka",
    description:
      "Custom fragrance solutions for luxury hotels, corporate offices, retail, malls, airports, hospitals, wellness centers, and residences.",
    keywords: "hotel fragrance solutions, corporate scenting, retail aroma, mall fragrance, airport scenting India",
  },
  hotelFragrance: {
    title: "Hotel Fragrance Solutions | Luxury Lobby Scenting | Wikka Fragrances",
    description:
      "Create unforgettable guest experiences with signature hotel fragrances. Lobby scenting, spa aromatherapy, and in-room fragrances for luxury hotels.",
    keywords: "hotel fragrance solutions, lobby scenting, hotel aroma, luxury hotel scent, spa aromatherapy hotel",
  },
  retailFragrance: {
    title: "Retail Fragrance Solutions | Store Scent Marketing | Wikka Fragrances",
    description:
      "Increase retail dwell time and sales with strategic store scenting. Custom fragrance solutions for retail stores, boutiques, and shopping malls.",
    keywords: "retail fragrance solutions, store scenting, retail scent marketing, shopping mall fragrance India",
  },
  corporateFragrance: {
    title: "Corporate Fragrance Solutions | Office Scenting Systems | Wikka",
    description:
      "Enhance workplace productivity and employee wellness with cognitive fragrance solutions for corporate offices and coworking spaces.",
    keywords: "corporate fragrance, office scenting, workplace aromatherapy, corporate wellness fragrance India",
  },
  shop: {
    title: "Shop Luxury Home Fragrances | Essential Oils, Diffusers & Candles | Wikka",
    description:
      "Premium home fragrance collection - therapeutic-grade essential oils, cold-air diffusers, reed diffusers, scented candles, and wellness kits.",
    keywords: "buy essential oils India, luxury diffusers, scented candles online, aromatherapy products, home fragrance India",
  },
  caseStudies: {
    title: "Case Studies | Proven Scent Marketing Results | Wikka Fragrances",
    description:
      "Real results from India's leading brands. See how Wikka's fragrance solutions transformed customer experiences and drove measurable business impact.",
    keywords: "scent marketing case studies, fragrance ROI, aroma branding results, hotel scenting results",
  },
  blog: {
    title: "Fragrance Blog | Scent Marketing Insights & Aromatherapy Tips | Wikka",
    description:
      "Expert articles on scent marketing strategy, aromatherapy science, fragrance psychology, and luxury fragrance trends.",
    keywords: "scent marketing blog, aromatherapy articles, fragrance insights, fragrance science blog",
  },
  demo: {
    title: "Book Free Fragrance Demo | Scent Marketing Consultation | Wikka",
    description:
      "Book a complimentary on-site fragrance consultation. Experience how scent marketing can transform your space. No obligation, PAN India availability.",
    keywords: "free scent demo, fragrance consultation India, scent marketing demo, aroma branding consultation",
  },
  contact: {
    title: "Contact Wikka Fragrance Solutions | Get in Touch",
    description:
      "Contact India's leading luxury fragrance solutions company. Get a quote for scent marketing, aromatherapy solutions, or home fragrances.",
    keywords: "contact Wikka fragrances, scent marketing inquiry, fragrance solutions quote",
  },
  franchise: {
    title: "Franchise & Partnership | Wikka Fragrance Solutions Business Opportunity",
    description:
      "Join India's fastest-growing scent marketing brand. Franchise and partnership opportunities available PAN India. Low investment, high growth.",
    keywords: "scent marketing franchise India, fragrance business opportunity, aroma franchise, Wikka partnership",
  },
  certifications: {
    title: "Certifications & Compliance | IFRA, REACH, Cruelty-Free | Wikka",
    description:
      "All Wikka fragrances are IFRA-certified, REACH-compliant, cruelty-free, and free from phthalates and benzene. Safety is our priority.",
    keywords: "IFRA certified fragrances India, REACH compliant aromatherapy, cruelty free fragrance company",
  },
  sustainability: {
    title: "Sustainability & Safety | Eco-Friendly Luxury Fragrances | Wikka",
    description:
      "Our commitment to sustainable, ethical, and eco-friendly luxury fragrance solutions. Natural ingredients, sustainable packaging, cruelty-free always.",
    keywords: "sustainable fragrances India, eco-friendly aromatherapy, ethical fragrance company, natural essential oils",
  },
  faq: {
    title: "FAQ | Scent Marketing & Fragrance Solutions Questions | Wikka",
    description:
      "Answers to common questions about scent marketing, fragrance safety, custom scent creation, pricing, and our IFRA-certified solutions.",
    keywords: "scent marketing FAQ, fragrance solutions questions, aromatherapy FAQ",
  },
};

// JSON-LD Schema generators
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Wikka Fragrance Solutions",
    url: "https://wikkafragrances.com",
    logo: "https://wikkafragrances.com/logo.png",
    description:
      "India's premier luxury fragrance solutions company specializing in scent marketing, aromatherapy, and bespoke fragrance experiences for commercial and residential environments.",
    foundingDate: "2015",
    founder: {
      "@type": "Person",
      name: "Rupal Shabnam Tyagi",
      jobTitle: "Co-Founder & Master Perfumer",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9999999999",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      "https://www.instagram.com/wikkafragrances",
      "https://www.facebook.com/wikkafragrances",
      "https://www.linkedin.com/company/wikkafragrances",
    ],
    areaServed: "IN",
    serviceType: [
      "Scent Marketing",
      "Fragrance Solutions",
      "Aromatherapy",
      "Hotel Fragrance Solutions",
      "Corporate Fragrance Solutions",
      "Retail Scent Marketing",
    ],
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Wikka Fragrance Solutions",
    image: "https://wikkafragrances.com/logo.png",
    url: "https://wikkafragrances.com",
    telephone: "+91-9999999999",
    email: "info@wikkafragrances.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    priceRange: "₹₹₹",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "250",
    },
    openingHours: "Mo-Sa 09:00-18:00",
  };
}

export function generateProductSchema(product: {
  name: string;
  description: string;
  price: number;
  currency?: string;
  rating?: number;
  reviewCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "Wikka Fragrance Solutions",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency || "INR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Wikka Fragrance Solutions",
      },
    },
    aggregateRating: product.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating,
          reviewCount: product.reviewCount || 10,
        }
      : undefined,
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  provider?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: service.provider || "Wikka Fragrance Solutions",
      url: "https://wikkafragrances.com",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}
