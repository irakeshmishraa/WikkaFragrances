"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";

export default function SolutionPage() {
  const title = typeof window !== "undefined" ? document.title : "";
  return (
    <>
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-20 right-20 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" /></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Fragrance Solutions</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">Premium Fragrance Solutions</h1>
            <p className="text-white/80 text-lg font-light leading-relaxed mb-8">Tailored scent strategies designed for your specific environment. IFRA-certified, therapeutic-grade formulations crafted by our expert team.</p>
            <div className="flex gap-4">
              <Button href="/demo" variant="primary" size="lg">Book Free Demo</Button>
              <Button href="/contact" variant="outline" size="lg">Get a Quote</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light mb-6">Why Choose Our Solutions</h2>
            <div className="luxury-divider-wide mb-8" />
            <div className="space-y-4 text-wikka-charcoal/70 font-light leading-relaxed">
              <p>Our expert team works closely with you to understand your space, brand identity, and objectives. We then craft bespoke fragrance solutions that create measurable impact on customer experience and business metrics.</p>
              <p>Every formulation is IFRA-certified, REACH-compliant, and free from phthalates, benzene, and harmful chemicals. Our cold-air diffusion technology ensures consistent, silent fragrance delivery without residue or maintenance concerns.</p>
              <p>From initial consultation to ongoing maintenance, we provide comprehensive support to ensure your scent strategy continues to deliver exceptional results.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {[
                { value: "100%", label: "Natural Ingredients" },
                { value: "IFRA", label: "Certified Safe" },
                { value: "24/7", label: "Support Available" },
              ].map(item => (
                <div key={item.label} className="bg-wikka-ivory p-6 rounded-lg text-center border border-wikka-beige/30">
                  <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">{item.value}</span>
                  <p className="text-xs text-wikka-charcoal/60 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
