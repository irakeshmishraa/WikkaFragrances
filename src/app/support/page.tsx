"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Phone, HelpCircle, Package, AlertCircle, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function SupportPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Support</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">Customer Support</h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">We&apos;re here to help. Choose how you&apos;d like to reach us.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-wikka-cream">
        <div className="max-w-7xl mx-auto px-6">
          {/* Contact Options */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white p-8 rounded-lg border border-wikka-beige/30 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#25D366]/10 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <h3 className="font-semibold text-wikka-charcoal mb-2">WhatsApp</h3>
              <p className="text-sm text-wikka-charcoal/60 font-light mb-4">Instant chat support during business hours</p>
              <a href="https://wa.me/919999999999" className="text-wikka-gold text-sm font-medium hover:underline">Chat Now</a>
            </div>
            <div className="bg-white p-8 rounded-lg border border-wikka-beige/30 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-wikka-gold/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-wikka-gold" />
              </div>
              <h3 className="font-semibold text-wikka-charcoal mb-2">Email</h3>
              <p className="text-sm text-wikka-charcoal/60 font-light mb-4">Response within 24 hours</p>
              <a href="mailto:support@wikkafragrances.com" className="text-wikka-gold text-sm font-medium hover:underline">support@wikkafragrances.com</a>
            </div>
            <div className="bg-white p-8 rounded-lg border border-wikka-beige/30 text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-wikka-gold/10 flex items-center justify-center">
                <Phone className="w-6 h-6 text-wikka-gold" />
              </div>
              <h3 className="font-semibold text-wikka-charcoal mb-2">Phone</h3>
              <p className="text-sm text-wikka-charcoal/60 font-light mb-4">Mon-Sat, 9AM-6PM IST</p>
              <a href="tel:+919999999999" className="text-wikka-gold text-sm font-medium hover:underline">+91 99999 99999</a>
            </div>
          </div>

          {/* Support Ticket Form */}
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal text-center mb-8">Submit a Support Ticket</h2>
            {submitted ? (
              <div className="bg-white p-12 rounded-lg border border-wikka-beige/30 text-center">
                <CheckCircle className="w-16 h-16 text-wikka-gold mx-auto mb-6" />
                <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mb-4">Ticket Submitted!</h3>
                <p className="text-wikka-charcoal/70 font-light">Your ticket ID has been emailed. We&apos;ll respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="bg-white p-8 rounded-lg border border-wikka-beige/30 space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Name *</label>
                    <input type="text" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
                  </div>
                  <div>
                    <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Email *</label>
                    <input type="email" required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Category *</label>
                  <select required className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold">
                    <option value="">Select category</option>
                    <option>Order Issue</option>
                    <option>Product Inquiry</option>
                    <option>Service Complaint</option>
                    <option>Refill / Maintenance</option>
                    <option>Technical Support</option>
                    <option>Billing Question</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Order Number (if applicable)</label>
                  <input type="text" className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold" placeholder="e.g., WKK-12345" />
                </div>
                <div>
                  <label className="block text-sm text-wikka-charcoal/70 mb-1.5">Describe your issue *</label>
                  <textarea required rows={5} className="w-full px-4 py-3 bg-wikka-ivory border border-wikka-beige/50 rounded text-sm focus:outline-none focus:border-wikka-gold resize-none" />
                </div>
                <Button type="submit" variant="primary" size="lg" className="w-full">Submit Ticket</Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
