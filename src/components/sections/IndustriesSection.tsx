"use client";

import { motion } from "framer-motion";
import { Hotel, Building2, ShoppingBag, Plane, Heart, Home, Dumbbell, Coffee, Film, Crown, Sparkles, Building } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const industries = [
  { icon: Hotel, name: "Luxury Hotels", desc: "Signature lobby experiences" },
  { icon: Building2, name: "Corporate Offices", desc: "Productivity-enhancing scents" },
  { icon: ShoppingBag, name: "Retail & Malls", desc: "Increase dwell time & sales" },
  { icon: Plane, name: "Airports", desc: "Calming transit experiences" },
  { icon: Heart, name: "Healthcare", desc: "Therapeutic healing environments" },
  { icon: Sparkles, name: "Wellness & Spas", desc: "Deep relaxation aromatics" },
  { icon: Home, name: "Luxury Residences", desc: "Bespoke home fragrances" },
  { icon: Coffee, name: "Restaurants & Cafes", desc: "Ambient dining scenting" },
  { icon: Dumbbell, name: "Gyms & Fitness", desc: "Energizing workout spaces" },
  { icon: Building, name: "Real Estate", desc: "Experience center scenting" },
  { icon: Film, name: "Entertainment", desc: "Immersive sensory venues" },
  { icon: Crown, name: "Premium Residences", desc: "Personalized fragrance consulting" },
];

export default function IndustriesSection() {
  return (
    <section className="py-24 bg-wikka-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Industries We Serve"
          title="Fragrance Solutions for Every Space"
          description="From five-star hotels to cutting-edge corporate environments, we craft bespoke scent experiences tailored to your industry's unique needs."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white p-6 rounded-lg border border-wikka-beige/30 hover:border-wikka-gold/40 hover:shadow-lg transition-all duration-400 group cursor-pointer text-center"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-wikka-ivory group-hover:bg-wikka-gold/10 flex items-center justify-center transition-colors">
                <industry.icon className="w-5 h-5 text-wikka-gold" />
              </div>
              <h3 className="font-semibold text-sm text-wikka-charcoal mb-1">{industry.name}</h3>
              <p className="text-xs text-wikka-charcoal/60 font-light">{industry.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/industries" variant="outline" size="md">
            Explore All Industries
          </Button>
        </div>
      </div>
    </section>
  );
}
