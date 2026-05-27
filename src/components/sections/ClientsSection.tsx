"use client";

import { motion } from "framer-motion";
import { CLIENTS } from "@/lib/constants";

export default function ClientsSection() {
  return (
    <section className="py-20 bg-white border-y border-wikka-beige/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase font-medium">
            Trusted By
          </span>
          <h2 className="font-[var(--font-cormorant)] text-3xl md:text-4xl text-wikka-charcoal mt-3">
            India&apos;s Most Prestigious Brands
          </h2>
        </motion.div>

        {/* Logo Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {CLIENTS.map((client, index) => (
            <motion.div
              key={client}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-center p-4 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <div className="text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-wikka-ivory border border-wikka-beige/50 flex items-center justify-center mb-2">
                  <span className="font-[var(--font-cormorant)] text-lg font-semibold text-wikka-green">
                    {client.charAt(0)}
                  </span>
                </div>
                <span className="text-[10px] text-wikka-charcoal/60 font-medium tracking-wide">
                  {client}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
