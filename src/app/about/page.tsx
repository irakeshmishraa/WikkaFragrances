"use client";

import { motion } from "framer-motion";
import { Award, Users, Globe, Leaf, Target, Lightbulb } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import ClientsSection from "@/components/sections/ClientsSection";

const values = [
  { icon: Leaf, title: "Natural Purity", desc: "We believe in the healing power of nature. Every formulation uses only the purest, ethically sourced ingredients." },
  { icon: Target, title: "Precision Crafting", desc: "Each fragrance is meticulously developed to achieve specific emotional and behavioral outcomes." },
  { icon: Lightbulb, title: "Innovation", desc: "We combine ancient aromatherapy wisdom with cutting-edge diffusion technology." },
  { icon: Users, title: "Partnership", desc: "We don't just supply fragrances—we become your long-term scent strategy partners." },
  { icon: Globe, title: "Sustainability", desc: "From sourcing to packaging, every decision prioritizes environmental responsibility." },
  { icon: Award, title: "Excellence", desc: "International certifications and rigorous quality control define everything we create." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-green relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">About Us</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Elevating Experiences Through the Art & Science of Fragrance
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed">
              Wikka Fragrance Solutions integrates nature&apos;s healing elements with modern fragrance technology to create signature scent experiences for luxury environments worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Mission</span>
              <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light mb-6">
                Transforming Spaces Into Sensory Destinations
              </h2>
              <div className="luxury-divider-wide mb-6" />
              <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">
                Rooted in the ancient science of aromatherapy, Wikka Fragrance Solutions bridges centuries of aromatic wisdom with modern fragrance engineering. We believe that scent is the most powerful—yet underutilized—tool for creating emotional connections between brands and their audiences.
              </p>
              <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">
                Our mission is to help luxury brands, hospitality leaders, and wellness-focused organizations harness the transformative power of fragrance to create unforgettable experiences, drive measurable business results, and promote well-being.
              </p>
              <p className="text-wikka-charcoal/70 font-light leading-relaxed">
                Every formulation is IFRA-certified, cruelty-free, and crafted without phthalates, benzene, or harmful chemicals—because luxury should never come at the cost of safety.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-wikka-ivory p-8 rounded-lg text-center">
                <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green block">500+</span>
                <span className="text-sm text-wikka-charcoal/60">Premium Clients</span>
              </div>
              <div className="bg-wikka-ivory p-8 rounded-lg text-center">
                <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green block">10+</span>
                <span className="text-sm text-wikka-charcoal/60">Years Experience</span>
              </div>
              <div className="bg-wikka-ivory p-8 rounded-lg text-center">
                <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green block">200+</span>
                <span className="text-sm text-wikka-charcoal/60">Signature Scents</span>
              </div>
              <div className="bg-wikka-ivory p-8 rounded-lg text-center">
                <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green block">16+</span>
                <span className="text-sm text-wikka-charcoal/60">Industries Served</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Our Values"
            title="What Drives Us"
            description="The principles that guide every fragrance we create and every partnership we build."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg border border-wikka-beige/30"
              >
                <value.icon className="w-8 h-8 text-wikka-gold mb-4" />
                <h3 className="font-semibold text-wikka-charcoal mb-2">{value.title}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ClientsSection />
      <CTASection />
    </>
  );
}
