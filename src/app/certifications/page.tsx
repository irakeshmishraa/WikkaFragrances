"use client";

import { motion } from "framer-motion";
import { Shield, BadgeCheck, Leaf, FlaskConical, Award, Globe } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

const certifications = [
  { icon: BadgeCheck, name: "IFRA Certified", full: "International Fragrance Association", desc: "All our fragrances comply with IFRA guidelines, the gold standard for fragrance safety worldwide. This ensures every ingredient and concentration level is safe for its intended use." },
  { icon: Shield, name: "REACH Compliant", full: "Registration, Evaluation, Authorisation & Restriction of Chemicals", desc: "We comply with the European Union's REACH regulation, ensuring all chemical substances in our formulations are properly registered and evaluated for safety." },
  { icon: Leaf, name: "Cruelty Free", full: "No Animal Testing", desc: "None of our products or ingredients are tested on animals at any stage of development. We are committed to ethical practices throughout our supply chain." },
  { icon: FlaskConical, name: "Phthalate & Benzene Free", full: "Zero Harmful Chemicals", desc: "Our formulations contain absolutely no phthalates, benzene, or other harmful chemicals. We prioritize human health and environmental safety in every product." },
  { icon: Award, name: "Therapeutic Grade", full: "Highest Purity Standards", desc: "Our essential oils meet therapeutic-grade purity standards, ensuring maximum efficacy for aromatherapy applications and the highest quality sensory experiences." },
  { icon: Globe, name: "Sustainable Sourcing", full: "Ethical & Traceable Supply Chain", desc: "All ingredients are ethically sourced with full traceability from farm to formulation. We support fair trade practices and environmental conservation." },
];

export default function CertificationsPage() {
  return (
    <>
      <section className="py-24 bg-wikka-dark">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Trust & Compliance</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Certifications & Compliance
            </h1>
            <p className="text-white/70 text-lg font-light max-w-2xl mx-auto">
              Every fragrance we create meets the highest international safety, quality, and ethical standards.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-wikka-cream p-8 rounded-lg border border-wikka-beige/30 flex flex-col md:flex-row gap-6"
            >
              <div className="w-16 h-16 shrink-0 rounded-full bg-wikka-gold/10 flex items-center justify-center">
                <cert.icon className="w-7 h-7 text-wikka-gold" />
              </div>
              <div>
                <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mb-1">{cert.name}</h3>
                <p className="text-sm text-wikka-gold mb-3">{cert.full}</p>
                <p className="text-wikka-charcoal/70 font-light leading-relaxed">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
