"use client";

import { motion } from "framer-motion";
import { Hotel, Star, Users, Sparkles, Coffee, Flower2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CTASection from "@/components/sections/CTASection";

const zones = [
  { icon: Hotel, name: "Lobby & Reception", desc: "Create an unforgettable first impression with a signature welcome scent", scent: "Warm sandalwood, vanilla, green tea" },
  { icon: Sparkles, name: "Spa & Wellness", desc: "Deep relaxation aromatherapy for transformative spa experiences", scent: "Lavender, eucalyptus, chamomile" },
  { icon: Coffee, name: "Restaurants & Bars", desc: "Complement culinary experiences with ambient food-pairing scents", scent: "Citrus, herbs, warm spices" },
  { icon: Users, name: "Conference & Events", desc: "Energizing and focus-enhancing fragrances for productive meetings", scent: "Peppermint, rosemary, lemon" },
  { icon: Flower2, name: "Guest Rooms", desc: "Calming bedtime rituals and fresh morning wake-up experiences", scent: "Lavender, jasmine, fresh linen" },
  { icon: Star, name: "Corridors & Elevators", desc: "Consistent brand identity throughout every guest touchpoint", scent: "Signature custom blend" },
];

export default function HotelFragrancePage() {
  return (
    <>
      <section className="py-24 bg-wikka-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-wikka-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Hotel Solutions</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Luxury Hotel Fragrance Solutions
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed mb-8">
              Transform your property into an unforgettable sensory destination. From lobby signature scents to in-room aromatherapy, we create comprehensive fragrance strategies for the world&apos;s finest hotels.
            </p>
            <div className="flex gap-4">
              <Button href="/demo" variant="primary" size="lg">Book Free Demo</Button>
              <Button href="/case-studies" variant="outline" size="lg">See Hotel Case Studies</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading subtitle="Zone-Based Scenting" title="Every Space, Perfectly Scented" description="We develop distinct fragrance zones across your property for a cohesive yet varied guest journey." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones.map((zone, i) => (
              <motion.div key={zone.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-wikka-cream p-6 rounded-lg border border-wikka-beige/30 hover:shadow-lg transition-all">
                <zone.icon className="w-8 h-8 text-wikka-gold mb-4" />
                <h3 className="font-semibold text-wikka-charcoal mb-2">{zone.name}</h3>
                <p className="text-sm text-wikka-charcoal/60 font-light mb-3">{zone.desc}</p>
                <p className="text-xs text-wikka-gold italic">Recommended: {zone.scent}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-wikka-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Why Hotels Choose Wikka</span>
              <h2 className="font-[var(--font-cormorant)] text-4xl text-wikka-charcoal font-light mb-6">Trusted by India&apos;s Premier Hotels</h2>
              <div className="luxury-divider-wide mb-8" />
              <p className="text-wikka-charcoal/70 font-light leading-relaxed mb-4">
                Leading hotel brands choose Wikka for our combination of aromatherapy expertise, IFRA-certified safety, and luxury-grade formulations. Our hotel clients report significant improvements in guest satisfaction scores and brand perception.
              </p>
              <ul className="space-y-3 mb-8">
                {["IFRA-certified safe for enclosed environments", "Custom signature scents unique to your property", "Silent cold-air diffusion technology", "Flexible maintenance and refill schedules", "Guest amenity line available"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-wikka-charcoal/70">
                    <span className="w-1.5 h-1.5 bg-wikka-gold rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href="/demo" variant="primary" size="md">Schedule Hotel Consultation</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-lg text-center border border-wikka-beige/30">
                <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">50+</span>
                <p className="text-xs text-wikka-charcoal/60 mt-1">Hotels Served</p>
              </div>
              <div className="bg-white p-6 rounded-lg text-center border border-wikka-beige/30">
                <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">92%</span>
                <p className="text-xs text-wikka-charcoal/60 mt-1">Guest Satisfaction</p>
              </div>
              <div className="bg-white p-6 rounded-lg text-center border border-wikka-beige/30">
                <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">5-Star</span>
                <p className="text-xs text-wikka-charcoal/60 mt-1">Properties</p>
              </div>
              <div className="bg-white p-6 rounded-lg text-center border border-wikka-beige/30">
                <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">Zero</span>
                <p className="text-xs text-wikka-charcoal/60 mt-1">Complaints</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
