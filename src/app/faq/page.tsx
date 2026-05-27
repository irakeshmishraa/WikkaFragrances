"use client";

import { motion } from "framer-motion";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

export default function FAQPage() {
  return (
    <>
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Help Center</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Find answers to common questions about our fragrance solutions, certifications, and services.
            </p>
          </motion.div>
        </div>
      </section>
      <FAQSection />
      <CTASection />
    </>
  );
}
