"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Get In Touch</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">
              Contact Us
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Ready to transform your space with fragrance? We&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-wikka-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-6">
                  Let&apos;s Connect
                </h2>
                <div className="luxury-divider-wide mb-6" />
                <p className="text-wikka-charcoal/70 font-light leading-relaxed">
                  Whether you&apos;re a luxury hotel, corporate office, or homeowner seeking premium fragrance solutions, our team is here to help.
                </p>
              </div>

              <div className="space-y-5">
                <a href="tel:+919999999999" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-wikka-gold/10 flex items-center justify-center shrink-0 group-hover:bg-wikka-gold/20 transition-colors">
                    <Phone size={16} className="text-wikka-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-wikka-charcoal">Phone</p>
                    <p className="text-sm text-wikka-charcoal/60">+91 99999 99999</p>
                  </div>
                </a>

                <a href="mailto:info@wikkafragrances.com" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-wikka-gold/10 flex items-center justify-center shrink-0 group-hover:bg-wikka-gold/20 transition-colors">
                    <Mail size={16} className="text-wikka-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-wikka-charcoal">Email</p>
                    <p className="text-sm text-wikka-charcoal/60">info@wikkafragrances.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-wikka-gold/10 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-wikka-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-wikka-charcoal">Office</p>
                    <p className="text-sm text-wikka-charcoal/60">New Delhi, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-wikka-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-wikka-gold" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-wikka-charcoal">Hours</p>
                    <p className="text-sm text-wikka-charcoal/60">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <a href="https://wa.me/919999999999" className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                    <MessageCircle size={16} className="text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-wikka-charcoal">WhatsApp</p>
                    <p className="text-sm text-wikka-charcoal/60">Chat with us instantly</p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              {submitted ? (
                <div className="bg-white p-12 rounded-lg border border-wikka-beige/30 text-center">
                  <CheckCircle className="w-16 h-16 text-wikka-gold mx-auto mb-6" />
                  <h3 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-4">Message Sent!</h3>
                  <p className="text-wikka-charcoal/70 font-light">
                    Thank you for reaching out. Our team will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                  className="bg-white p-8 rounded-lg border border-wikka-beige/30 space-y-5"
                >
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
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Subject</label>
                    <select className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold">
                      <option>General Inquiry</option>
                      <option>Scent Marketing Solutions</option>
                      <option>Product Inquiry</option>
                      <option>Partnership / Franchise</option>
                      <option>Bulk / Corporate Order</option>
                      <option>Support / Complaint</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Message *</label>
                    <textarea required rows={5} className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold resize-none" />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
