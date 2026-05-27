"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Flower2, Globe, BookOpen, Heart } from "lucide-react";
import CTASection from "@/components/sections/CTASection";

const credentials = [
  { icon: GraduationCap, title: "London-Trained Aromatherapist", desc: "Certified from prestigious London institutions" },
  { icon: Flower2, title: "Master Perfumer", desc: "Over a decade of bespoke fragrance creation" },
  { icon: Heart, title: "Certified Healing Practitioner", desc: "Therapeutic aromatherapy specialist" },
  { icon: Globe, title: "International Expertise", desc: "Trained in global fragrance houses" },
  { icon: BookOpen, title: "Fragrance Psychology Expert", desc: "Deep understanding of scent-emotion connections" },
  { icon: Award, title: "Industry Pioneer", desc: "Pioneering scent marketing in India" },
];

export default function FounderPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-wikka-green/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">The Visionary</span>
              <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
                Ms. Rupal Shabnam Tyagi
              </h1>
              <p className="text-wikka-gold text-lg mb-6">Co-Founder & Master Perfumer</p>
              <div className="luxury-divider-wide mb-8" />
              <p className="text-white/80 font-light leading-relaxed">
                A visionary entrepreneur who transformed the Indian fragrance industry by combining London-trained aromatherapy expertise with the ancient healing traditions of the East.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex justify-center"
            >
              <div className="w-80 h-80 rounded-full border-2 border-wikka-gold/30 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full gold-gradient flex items-center justify-center">
                  <Flower2 className="w-24 h-24 text-white" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light mb-8">
              A Journey of Passion, Purpose & Fragrance
            </h2>
            <div className="luxury-divider-wide mb-8" />
            <div className="space-y-6 text-wikka-charcoal/70 font-light leading-relaxed">
              <p>
                Ms. Rupal Shabnam Tyagi&apos;s journey into the world of fragrance began with a deep fascination for how scents can influence emotions, heal the body, and transform everyday experiences. This passion led her to London, where she trained under master perfumers and certified aromatherapists, acquiring expertise that would later revolutionize the Indian fragrance landscape.
              </p>
              <p>
                Armed with international certifications in aromatherapy, fragrance psychology, and perfumery, Rupal returned to India with a vision: to bring world-class scent marketing and therapeutic fragrance solutions to the subcontinent&apos;s most prestigious brands and spaces.
              </p>
              <p>
                Under her guidance, Wikka Fragrance Solutions has grown from a boutique aromatherapy practice to India&apos;s leading luxury scent solutions company, serving over 500 premium clients including international hotel chains, Fortune 500 companies, luxury malls, and healthcare institutions.
              </p>
              <p>
                Rupal&apos;s approach is unique in the industry—she combines the healing philosophy of aromatherapy with the strategic precision of modern scent marketing, creating solutions that are not just pleasant, but purposeful. Every fragrance she develops is designed to achieve specific emotional and behavioral outcomes while maintaining the highest standards of safety and sustainability.
              </p>
              <p>
                Her vision for Wikka extends beyond commercial success. She is committed to educating businesses and individuals about the transformative power of fragrance, advocating for natural and cruelty-free formulations, and pioneering the use of aromatherapy in healthcare and wellness settings.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Expertise & Credentials</span>
            <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light">
              A Legacy of Excellence
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((cred, index) => (
              <motion.div
                key={cred.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg border border-wikka-beige/30 flex items-start gap-4"
              >
                <div className="w-12 h-12 shrink-0 rounded-full bg-wikka-gold/10 flex items-center justify-center">
                  <cred.icon className="w-5 h-5 text-wikka-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-wikka-charcoal mb-1">{cred.title}</h3>
                  <p className="text-sm text-wikka-charcoal/60 font-light">{cred.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
