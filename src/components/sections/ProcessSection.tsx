"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProcessSection() {
  return (
    <section className="py-24 bg-wikka-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Our Process"
          title="From Consultation to Experience"
          description="A seamless journey to your signature scent, guided by expertise at every step."
        />

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-wikka-gold/20 -translate-y-1/2" />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full gold-gradient flex items-center justify-center text-white font-semibold text-lg relative z-10">
                  {step.step}
                </div>
                <h3 className="font-semibold text-wikka-charcoal mb-2">{step.title}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
