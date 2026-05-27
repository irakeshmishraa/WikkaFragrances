"use client";

import { motion } from "framer-motion";
import { INDUSTRIES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import Button from "@/components/ui/Button";

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-wikka-green/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Industries We Serve</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Fragrance Solutions Across 16+ Industries
            </h1>
            <p className="text-white/70 text-lg font-light leading-relaxed">
              Each industry has unique requirements. Our expert team develops tailored scent strategies that address specific challenges and maximize impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry, index) => (
              <motion.div
                key={industry.name}
                id={industry.name.toLowerCase().replace(/\s+/g, "")}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-wikka-cream p-8 rounded-lg border border-wikka-beige/30 hover:border-wikka-gold/30 hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 rounded-full bg-wikka-ivory group-hover:bg-wikka-gold/10 flex items-center justify-center mb-5 transition-colors">
                  <span className="text-wikka-gold text-2xl font-[var(--font-cormorant)] font-semibold">
                    {industry.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-[var(--font-cormorant)] text-xl text-wikka-charcoal mb-2">{industry.name}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light leading-relaxed mb-4">{industry.description}</p>
                <Button href="/demo" variant="ghost" size="sm" className="!px-0">
                  Get a Quote →
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="The Business Case"
            title="ROI of Scent Marketing"
            description="Data-driven results that demonstrate the commercial impact of strategic fragrance implementation."
          />
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { metric: "40%", label: "Increase in dwell time" },
              { metric: "80%", label: "Higher purchase intent" },
              { metric: "65%", label: "Improved brand recall" },
              { metric: "20%", label: "Revenue uplift average" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center bg-white p-8 rounded-lg border border-wikka-beige/30"
              >
                <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green">{item.metric}</span>
                <p className="text-sm text-wikka-charcoal/60 mt-2">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
