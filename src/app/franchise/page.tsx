"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, TrendingUp, Shield, Globe, Handshake, Award } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

const benefits = [
  { icon: TrendingUp, title: "High-Growth Market", desc: "The Indian scent marketing industry is growing at 25%+ annually" },
  { icon: Shield, title: "Established Brand", desc: "Leverage Wikka's reputation with 500+ premium clients" },
  { icon: Globe, title: "Pan-India Opportunity", desc: "Exclusive territories available across major metros and cities" },
  { icon: Handshake, title: "Full Support", desc: "Training, marketing materials, and ongoing operational guidance" },
  { icon: Award, title: "Proven Model", desc: "Battle-tested business model with demonstrated ROI" },
  { icon: CheckCircle, title: "Low Investment", desc: "Attractive entry point with strong profit margins" },
];

export default function FranchisePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Partnership</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Franchise & Partnership Opportunities
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed">
              Join India&apos;s fastest-growing luxury scent marketing brand. Exclusive franchise and partnership opportunities now available.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Why Partner" title="The Wikka Advantage" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div key={b.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-wikka-cream p-8 rounded-lg border border-wikka-beige/30">
                <b.icon className="w-8 h-8 text-wikka-gold mb-4" />
                <h3 className="font-semibold text-wikka-charcoal mb-2">{b.title}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-3xl mx-auto px-6">
          {submitted ? (
            <div className="bg-white p-12 rounded-lg border border-wikka-beige/30 text-center">
              <CheckCircle className="w-16 h-16 text-wikka-gold mx-auto mb-6" />
              <h3 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-4">Application Received!</h3>
              <p className="text-wikka-charcoal/70 font-light">Our partnerships team will review your application and contact you within 48 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white p-8 rounded-lg border border-wikka-beige/30 space-y-5">
              <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mb-4">Franchise Inquiry Form</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Full Name *</label>
                  <input type="text" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
                </div>
                <div>
                  <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Phone *</label>
                  <input type="tel" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Email *</label>
                <input type="email" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
              </div>
              <div>
                <label className="block text-sm text-wikka-charcoal/70 mb-1.5">City / Region of Interest *</label>
                <input type="text" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
              </div>
              <div>
                <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Investment Budget</label>
                <select className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold">
                  <option>Under ₹10 Lakhs</option>
                  <option>₹10 - 25 Lakhs</option>
                  <option>₹25 - 50 Lakhs</option>
                  <option>₹50 Lakhs+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Tell us about yourself</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold resize-none" placeholder="Your background, experience, and why you're interested..." />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">Submit Application</Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
