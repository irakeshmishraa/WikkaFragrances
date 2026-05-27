"use client";

import { motion } from "framer-motion";
import { Droplets, Wind, Leaf, Shield, Beaker, Globe } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const benefits = [
  {
    icon: Droplets,
    title: "Therapeutic-Grade Purity",
    description: "100% pure essential oils sourced from the finest global suppliers, ensuring maximum therapeutic benefit.",
  },
  {
    icon: Wind,
    title: "Cold-Air Diffusion",
    description: "Advanced nebulizing technology that preserves molecular integrity without heat or water dilution.",
  },
  {
    icon: Leaf,
    title: "Natural & Safe",
    description: "No synthetic chemicals, phthalates, or benzene. Pure aromatherapy safe for all environments.",
  },
  {
    icon: Shield,
    title: "IFRA & REACH Certified",
    description: "Meeting the highest international safety standards for fragrance ingredients and formulations.",
  },
  {
    icon: Beaker,
    title: "In-House Formulation",
    description: "Every fragrance is developed in our laboratory by certified aromatherapists and perfumers.",
  },
  {
    icon: Globe,
    title: "Sustainable Sourcing",
    description: "Ethically sourced ingredients with full traceability from farm to formulation.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 bg-wikka-cream">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Why Choose Wikka"
          title="The Wikka Difference"
          description="What sets our fragrance solutions apart from conventional air freshening systems."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg border border-wikka-beige/30 hover:border-wikka-gold/30 hover:shadow-lg transition-all duration-400 group"
            >
              <div className="w-14 h-14 rounded-lg bg-wikka-ivory group-hover:bg-wikka-gold/10 flex items-center justify-center mb-5 transition-colors">
                <benefit.icon className="w-6 h-6 text-wikka-gold" />
              </div>
              <h3 className="font-semibold text-wikka-charcoal mb-3">{benefit.title}</h3>
              <p className="text-sm text-wikka-charcoal/60 font-light leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
