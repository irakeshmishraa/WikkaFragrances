"use client";

import { motion } from "framer-motion";
import CTASection from "@/components/sections/CTASection";

const timeline = [
  { year: "2015", title: "The Beginning", desc: "Wikka Fragrance Solutions founded with a vision to bring luxury scent marketing to India." },
  { year: "2016", title: "First Hotel Client", desc: "Partnered with a premier luxury hotel chain, establishing our hospitality expertise." },
  { year: "2017", title: "Corporate Expansion", desc: "Entered the corporate wellness space with Fortune 500 company partnerships." },
  { year: "2018", title: "IFRA Certification", desc: "Achieved international fragrance safety certification, setting new industry standards." },
  { year: "2019", title: "100 Clients Milestone", desc: "Crossed 100 premium clients across hospitality, corporate, and retail sectors." },
  { year: "2020", title: "Healthcare Innovation", desc: "Developed therapeutic fragrance solutions for hospitals during the wellness revolution." },
  { year: "2021", title: "D2C Launch", desc: "Launched our home fragrance collection, making luxury aromatherapy accessible to all." },
  { year: "2022", title: "Pan-India Presence", desc: "Expanded operations to 15+ cities with dedicated regional teams." },
  { year: "2023", title: "500+ Clients", desc: "Surpassed 500 premium clients including India's most prestigious brands." },
  { year: "2024", title: "International Expansion", desc: "Began serving clients in Southeast Asia and the Middle East." },
  { year: "2025", title: "Innovation Lab", desc: "Opened state-of-the-art fragrance development laboratory in New Delhi." },
  { year: "2026", title: "The Future", desc: "Continuing to pioneer the intersection of fragrance science, technology, and wellness." },
];

export default function OurStoryPage() {
  return (
    <>
      <section className="py-24 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Our Journey</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Our Story
            </h1>
            <p className="text-white/70 text-lg font-light">
              From a passion for aromatherapy to India&apos;s leading luxury fragrance solutions company—a decade of transforming spaces through scent.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-16">
            <p className="text-lg text-wikka-charcoal/70 font-light leading-relaxed mb-6">
              Wikka Fragrance Solutions was born from a simple yet profound observation: while luxury brands invest millions in visual and auditory branding, the most powerful sense—smell—remained largely untapped in India&apos;s premium commercial spaces.
            </p>
            <p className="text-lg text-wikka-charcoal/70 font-light leading-relaxed">
              Founded by Ms. Rupal Shabnam Tyagi, a London-trained aromatherapist and master perfumer, Wikka set out to bridge this gap by bringing world-class scent marketing expertise to Indian hospitality, corporate, and retail environments. Today, we serve over 500 premium clients and continue to pioneer the art and science of fragrance in the region.
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-wikka-gold/20" />
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex gap-8 items-start"
                >
                  <div className="w-16 h-16 shrink-0 rounded-full bg-wikka-ivory border-2 border-wikka-gold/30 flex items-center justify-center relative z-10">
                    <span className="text-xs font-semibold text-wikka-gold">{item.year}</span>
                  </div>
                  <div className="pt-3">
                    <h3 className="font-semibold text-wikka-charcoal mb-1">{item.title}</h3>
                    <p className="text-sm text-wikka-charcoal/60 font-light">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
