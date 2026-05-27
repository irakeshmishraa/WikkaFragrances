"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="py-24 bg-wikka-green relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-80 h-80 bg-wikka-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-wikka-gold/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block font-medium">
            Transform Your Space
          </span>
          <h2 className="font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl text-white font-light leading-tight mb-6">
            Ready to Create Your
            <br />
            Signature Scent Experience?
          </h2>
          <div className="luxury-divider-wide mx-auto mb-8" />
          <p className="text-white/80 text-lg font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Book a complimentary fragrance consultation with our experts. Discover how scent can transform your space, elevate your brand, and create unforgettable experiences.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/demo" variant="primary" size="lg">
              Book Free Demo
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
          <p className="text-white/50 text-sm mt-6">
            No obligation. Free consultation at your premises.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
