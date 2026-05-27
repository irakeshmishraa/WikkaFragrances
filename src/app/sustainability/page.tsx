"use client";

import { motion } from "framer-motion";
import { Leaf, Recycle, Droplets, Globe, Heart, TreePine } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";

const pillars = [
  { icon: Leaf, title: "Natural Ingredients", desc: "100% natural, plant-derived essential oils and fragrance ingredients sourced from sustainable farms worldwide." },
  { icon: Recycle, title: "Sustainable Packaging", desc: "Recyclable glass containers, biodegradable materials, and minimal plastic use across our product range." },
  { icon: Droplets, title: "Zero Waste Formulation", desc: "Our production processes minimize waste, with byproducts repurposed in secondary applications." },
  { icon: Globe, title: "Carbon-Conscious Logistics", desc: "Optimized supply chains and local sourcing wherever possible to reduce our carbon footprint." },
  { icon: Heart, title: "Cruelty-Free Always", desc: "No animal testing at any stage. We are committed to ethical practices throughout our entire value chain." },
  { icon: TreePine, title: "Reforestation Support", desc: "We partner with conservation organizations to support reforestation and biodiversity preservation." },
];

export default function SustainabilityPage() {
  return (
    <>
      <section className="py-24 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Commitment</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Sustainability & Safety
            </h1>
            <p className="text-white/70 text-lg font-light max-w-2xl mx-auto">
              Luxury fragrance that respects people and planet. Our commitment to sustainability guides every decision we make.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Our Pillars" title="Responsible Luxury" description="Six commitments that define our approach to sustainable fragrance." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-wikka-cream p-8 rounded-lg border border-wikka-beige/30">
                <p.icon className="w-8 h-8 text-wikka-gold mb-4" />
                <h3 className="font-semibold text-wikka-charcoal mb-2">{p.title}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
