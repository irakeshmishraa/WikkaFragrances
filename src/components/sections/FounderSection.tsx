"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Flower2 } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FounderSection() {
  return (
    <section className="py-24 bg-wikka-green relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-wikka-gold/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-wikka-gold/20 to-wikka-green-light/20 rounded-lg border border-wikka-gold/20 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto rounded-full gold-gradient flex items-center justify-center mb-6">
                  <Flower2 className="w-16 h-16 text-white" />
                </div>
                <span className="font-[var(--font-cormorant)] text-2xl text-white block mb-2">
                  Ms. Rupal Shabnam Tyagi
                </span>
                <span className="text-wikka-gold text-sm tracking-wider">
                  Co-Founder & Master Perfumer
                </span>
              </div>
            </div>
            {/* Floating credential */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-8 h-8 text-wikka-gold" />
                <div>
                  <p className="text-xs font-semibold text-wikka-charcoal">London Trained</p>
                  <p className="text-xs text-wikka-charcoal/60">Certified Aromatherapist</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block font-medium">
              The Visionary Behind Wikka
            </span>
            <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light leading-tight mb-6">
              Where Science Meets the Art of Fragrance
            </h2>
            <div className="luxury-divider-wide mb-8" />
            <p className="text-white/80 font-light leading-relaxed mb-6">
              Guided by Ms. Rupal Shabnam Tyagi, a London-trained aromatherapy expert and certified healer, Wikka bridges ancient aromatic wisdom with modern fragrance science. Her expertise in fragrance psychology and therapeutic applications has positioned Wikka as India&apos;s premier luxury scent solutions company.
            </p>
            <p className="text-white/70 font-light leading-relaxed mb-8">
              With over a decade of experience in crafting bespoke fragrances for the world&apos;s most discerning brands, Rupal&apos;s vision combines the healing power of nature with innovative diffusion technology to create transformative sensory experiences.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "Master Perfumer",
                "Certified Aromatherapist",
                "London-Trained Expert",
                "Fragrance Psychologist",
              ].map((cred) => (
                <div key={cred} className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-wikka-gold shrink-0" />
                  <span className="text-sm text-white/80">{cred}</span>
                </div>
              ))}
            </div>

            <Button href="/founder" variant="outline" size="md">
              Read Full Story
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
