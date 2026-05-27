"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const scents = [
  { name: "Lavender", emotion: "Calm & Relaxation", use: "Hotels, Spas, Healthcare", color: "from-purple-100 to-purple-50" },
  { name: "Citrus", emotion: "Energy & Freshness", use: "Retail, Gyms, Offices", color: "from-yellow-100 to-orange-50" },
  { name: "Vanilla", emotion: "Warmth & Comfort", use: "Residences, Cafes, Lounges", color: "from-amber-100 to-amber-50" },
  { name: "Eucalyptus", emotion: "Clarity & Focus", use: "Offices, Coworking, Airports", color: "from-green-100 to-emerald-50" },
  { name: "Rose", emotion: "Luxury & Romance", use: "Hotels, Events, Retail", color: "from-pink-100 to-rose-50" },
  { name: "Sandalwood", emotion: "Grounding & Prestige", use: "Residences, Spas, Temples", color: "from-orange-100 to-yellow-50" },
];

export default function FragrancePsychology() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Fragrance Psychology"
          title="The Emotional Science of Scent"
          description="Every fragrance triggers specific emotional responses. We leverage this science to create targeted experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scents.map((scent, index) => (
            <motion.div
              key={scent.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 rounded-lg bg-gradient-to-br ${scent.color} border border-wikka-beige/20 hover:shadow-lg transition-all duration-300`}
            >
              <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mb-2">{scent.name}</h3>
              <p className="text-wikka-gold font-medium text-sm mb-2">{scent.emotion}</p>
              <p className="text-xs text-wikka-charcoal/60">Best for: {scent.use}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
