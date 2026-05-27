"use client";

import { motion } from "framer-motion";
import { Hotel, Building2, ShoppingBag, Home, Plane, Heart, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";
import CertificationsSection from "@/components/sections/CertificationsSection";

const solutions = [
  {
    icon: Hotel,
    title: "Hotel & Hospitality Fragrances",
    description: "Create signature lobby experiences, spa atmospheres, and in-room amenities that define luxury.",
    features: ["Signature lobby scents", "Spa & wellness blends", "In-room aromatherapy", "Pool & recreation areas"],
    href: "/hotel-fragrance-solutions",
  },
  {
    icon: Building2,
    title: "Corporate Fragrance Solutions",
    description: "Boost productivity, reduce stress, and create inspiring work environments with cognitive fragrances.",
    features: ["Focus-enhancing blends", "Meeting room energizers", "Reception area scenting", "Wellness room aromatherapy"],
    href: "/corporate-fragrance-solutions",
  },
  {
    icon: ShoppingBag,
    title: "Retail & Mall Scenting",
    description: "Increase dwell time, purchase intent, and brand memorability through strategic scent marketing.",
    features: ["Store identity scents", "Seasonal collections", "Customer flow optimization", "Brand signature fragrances"],
    href: "/retail-fragrance-solutions",
  },
  {
    icon: Home,
    title: "Home Fragrance Solutions",
    description: "Luxury home fragrance systems for discerning homeowners who seek personalized ambient scenting.",
    features: ["Bespoke home fragrances", "Smart diffusion systems", "Seasonal rotations", "Wellness aromatherapy"],
    href: "/home-fragrance-solutions",
  },
  {
    icon: Heart,
    title: "Healthcare Fragrance Solutions",
    description: "Therapeutic aromatherapy for hospitals, clinics, and wellness centers promoting healing environments.",
    features: ["Patient anxiety reduction", "Staff wellness blends", "Waiting area calming", "Recovery room scents"],
    href: "/healthcare-fragrance-solutions",
  },
  {
    icon: Plane,
    title: "Airport & Transit Scenting",
    description: "Transform travel experiences with calming and energizing fragrances for transit environments.",
    features: ["Terminal ambiance", "Lounge experiences", "Retail zone scenting", "Arrival experiences"],
    href: "/airport-fragrance-solutions",
  },
  {
    icon: Sparkles,
    title: "Aromatherapy Solutions",
    description: "Therapeutic-grade essential oil formulations for holistic wellness and healing applications.",
    features: ["Stress relief blends", "Sleep optimization", "Energy boosters", "Immune support"],
    href: "/aromatherapy-solutions",
  },
];

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-green relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Solutions</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Bespoke Fragrance Solutions for Every Environment
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed">
              From five-star hotels to corporate headquarters, we craft tailored scent strategies that transform spaces, influence behavior, and create lasting brand impressions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Comprehensive Solutions"
            title="Fragrance Expertise Across Industries"
          />

          <div className="space-y-12">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid lg:grid-cols-3 gap-8 p-8 bg-wikka-cream rounded-lg border border-wikka-beige/30 hover:shadow-lg transition-shadow"
              >
                <div className="lg:col-span-2">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-wikka-gold/10 flex items-center justify-center">
                      <solution.icon className="w-6 h-6 text-wikka-gold" />
                    </div>
                    <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal">{solution.title}</h3>
                  </div>
                  <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">{solution.description}</p>
                  <Button href={solution.href} variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-wikka-charcoal mb-3 uppercase tracking-wider">Includes</h4>
                  <ul className="space-y-2">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-wikka-charcoal/70">
                        <span className="w-1.5 h-1.5 bg-wikka-gold rounded-full shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection />
      <CTASection />
    </>
  );
}
