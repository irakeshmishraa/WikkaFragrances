"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-wikka-dark">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-wikka-dark via-wikka-green-dark to-wikka-dark" />
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-wikka-gold/5 blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-wikka-green/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-wikka-gold/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-wikka-gold/5" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block text-wikka-gold text-sm tracking-[0.3em] uppercase mb-6 font-medium"
          >
            Luxury Fragrance Solutions
          </motion.span>

          <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl lg:text-7xl text-white font-light leading-[1.1] mb-6">
            Elevating Brand
            <br />
            Experiences Through
            <br />
            <span className="text-gradient-gold font-medium">Bespoke Aromas</span>
          </h1>

          <p className="text-white/70 text-lg font-light leading-relaxed max-w-lg mb-10">
            Transform your spaces into unforgettable sensory journeys. IFRA-certified fragrance solutions crafted by London-trained aromatherapy experts for the world&apos;s finest brands.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href="/demo" variant="primary" size="lg">
              Book Free Demo
            </Button>
            <Button href="/solutions" variant="outline" size="lg">
              Explore Solutions
            </Button>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-12 flex items-center gap-6 text-white/50 text-xs tracking-wider"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-wikka-gold rounded-full" />
              IFRA Certified
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-wikka-gold rounded-full" />
              REACH Compliant
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-wikka-gold rounded-full" />
              Cruelty Free
            </span>
          </motion.div>
        </motion.div>

        {/* Right side visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="hidden lg:flex items-center justify-center"
        >
          <div className="relative">
            {/* Abstract fragrance visual */}
            <div className="w-80 h-80 rounded-full border border-wikka-gold/20 flex items-center justify-center animate-float">
              <div className="w-60 h-60 rounded-full border border-wikka-gold/30 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full gold-gradient opacity-80 flex items-center justify-center">
                  <span className="font-[var(--font-cormorant)] text-white text-4xl font-light">W</span>
                </div>
              </div>
            </div>
            {/* Floating stats */}
            <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md rounded-lg px-4 py-3 border border-white/20">
              <span className="text-wikka-gold font-semibold text-lg">500+</span>
              <p className="text-white/60 text-xs">Premium Clients</p>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md rounded-lg px-4 py-3 border border-white/20">
              <span className="text-wikka-gold font-semibold text-lg">10+</span>
              <p className="text-white/60 text-xs">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-wikka-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
