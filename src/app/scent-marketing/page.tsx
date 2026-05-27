"use client";

import { motion } from "framer-motion";
import { Brain, TrendingUp, Target, Zap, BarChart3, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import Button from "@/components/ui/Button";

const benefits = [
  { icon: Brain, title: "Emotional Connection", desc: "Fragrance bypasses rational thought and connects directly to emotions and memory." },
  { icon: TrendingUp, title: "Revenue Growth", desc: "Strategic scenting increases purchase intent by up to 80% in retail environments." },
  { icon: Target, title: "Brand Differentiation", desc: "A signature scent creates a unique sensory identity competitors cannot replicate." },
  { icon: Zap, title: "Behavior Influence", desc: "Specific fragrances can increase dwell time, reduce perceived wait times, and boost mood." },
  { icon: BarChart3, title: "Measurable ROI", desc: "Track improvements in customer satisfaction, dwell time, and sales metrics." },
  { icon: Users, title: "Customer Loyalty", desc: "Consistent scent experiences create powerful brand associations and repeat visits." },
];

export default function ScentMarketingPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Scent Marketing</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              The Science of Scent Marketing
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed mb-8">
              Harness the most powerful sense to create unforgettable brand experiences, drive customer behavior, and build lasting emotional connections with your audience.
            </p>
            <div className="flex gap-4">
              <Button href="/demo" variant="primary" size="lg">Book Free Demo</Button>
              <Button href="/case-studies" variant="outline" size="lg">See Results</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Scent Marketing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Understanding Scent Marketing</span>
              <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light mb-6">
                What is Scent Marketing?
              </h2>
              <div className="luxury-divider-wide mb-6" />
              <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">
                Scent marketing is the strategic use of fragrance to influence customer perception, behavior, and emotional response within commercial environments. Unlike visual or auditory branding, scent marketing works at a subconscious level, creating powerful associations that drive loyalty and sales.
              </p>
              <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">
                75% of all emotions generated every day are due to smell. This makes fragrance the most direct pathway to creating lasting brand memories and influencing purchasing decisions.
              </p>
              <p className="text-wikka-charcoal/70 font-light leading-relaxed">
                At Wikka, we combine fragrance psychology, aromatherapy science, and advanced cold-air diffusion technology to create precision-targeted scent strategies for luxury brands across India.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "75%", label: "Emotions triggered by scent" },
                { value: "40%", label: "Increase in dwell time" },
                { value: "80%", label: "Higher purchase intent" },
                { value: "65%", label: "Improved brand recall" },
              ].map((stat) => (
                <div key={stat.label} className="bg-wikka-ivory p-6 rounded-lg text-center">
                  <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green block">{stat.value}</span>
                  <span className="text-xs text-wikka-charcoal/60">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Why It Works"
            title="Benefits of Scent Marketing"
            description="Science-backed advantages that make fragrance the most powerful branding tool available."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg border border-wikka-beige/30 hover:shadow-lg transition-shadow"
              >
                <benefit.icon className="w-8 h-8 text-wikka-gold mb-4" />
                <h3 className="font-semibold text-wikka-charcoal mb-2">{benefit.title}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CTASection />
    </>
  );
}
