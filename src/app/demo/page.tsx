"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Phone, Calendar, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";

const benefits = [
  "Complimentary on-site fragrance consultation",
  "Curated scent selection for your space",
  "No obligation or commitment required",
  "Expert guidance from certified aromatherapists",
  "Customized recommendations for your industry",
  "Same-week availability in most cities",
];

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Free Consultation</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">
              Book Your Free Fragrance Demo
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Experience the transformative power of scent. Our experts will visit your premises with a curated selection of fragrances.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-wikka-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-6">
                What to Expect
              </h2>
              <div className="luxury-divider-wide mb-8" />
              <ul className="space-y-4 mb-8">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-wikka-gold shrink-0 mt-0.5" />
                    <span className="text-wikka-charcoal/70 font-light">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-white p-6 rounded-lg border border-wikka-beige/30 space-y-4">
                <h3 className="font-semibold text-wikka-charcoal">Quick Contact</h3>
                <a href="tel:+919999999999" className="flex items-center gap-3 text-wikka-charcoal/70 hover:text-wikka-gold transition-colors">
                  <Phone size={16} className="text-wikka-gold" />
                  <span className="text-sm">+91 99999 99999</span>
                </a>
                <div className="flex items-center gap-3 text-wikka-charcoal/70">
                  <Calendar size={16} className="text-wikka-gold" />
                  <span className="text-sm">Mon-Sat, 9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex items-center gap-3 text-wikka-charcoal/70">
                  <MapPin size={16} className="text-wikka-gold" />
                  <span className="text-sm">Available PAN India</span>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {submitted ? (
                <div className="bg-white p-12 rounded-lg border border-wikka-beige/30 text-center">
                  <CheckCircle className="w-16 h-16 text-wikka-gold mx-auto mb-6" />
                  <h3 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-4">Thank You!</h3>
                  <p className="text-wikka-charcoal/70 font-light mb-6">
                    Your demo request has been received. Our fragrance consultant will contact you within 24 hours to schedule your complimentary session.
                  </p>
                  <Button href="/" variant="primary" size="md">
                    Return Home
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg border border-wikka-beige/30 space-y-5">
                  <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mb-2">Request Your Free Demo</h3>
                  <div className="luxury-divider-wide mb-6" />

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Full Name *</label>
                      <input type="text" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Phone Number *</label>
                      <input type="tel" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="+91" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Email Address *</label>
                    <input type="email" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="your@email.com" />
                  </div>

                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Company / Organization</label>
                    <input type="text" className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="Company name" />
                  </div>

                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Industry *</label>
                    <select required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold">
                      <option value="">Select your industry</option>
                      <option>Luxury Hotel</option>
                      <option>Corporate Office</option>
                      <option>Retail / Mall</option>
                      <option>Healthcare</option>
                      <option>Airport</option>
                      <option>Restaurant / Cafe</option>
                      <option>Wellness / Spa</option>
                      <option>Real Estate</option>
                      <option>Residential</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">City</label>
                    <input type="text" className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="Your city" />
                  </div>

                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Message (Optional)</label>
                    <textarea rows={3} className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold resize-none" placeholder="Tell us about your space and requirements..." />
                  </div>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Request Free Demo
                  </Button>
                  <p className="text-xs text-wikka-charcoal/50 text-center">
                    No obligation. We&apos;ll contact you within 24 hours.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
