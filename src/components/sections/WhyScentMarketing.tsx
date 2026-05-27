"use client";

import { motion } from "framer-motion";
import { Brain, TrendingUp, Heart, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { icon: Brain, value: "75%", label: "of emotions are triggered by scent", description: "Fragrance connects directly to the limbic system" },
  { icon: TrendingUp, value: "40%", label: "increase in dwell time", description: "Customers stay longer in scented environments" },
  { icon: Heart, value: "80%", label: "higher purchase intent", description: "Pleasant scents drive buying decisions" },
  { icon: Clock, value: "65%", label: "improved brand recall", description: "Scent creates lasting memory associations" },
];

export default function WhyScentMarketing() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="The Science of Scent"
          title="Why Scent Marketing Matters"
          description="Fragrance is the most powerful sense for creating emotional connections, influencing behavior, and building unforgettable brand experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center p-8 rounded-lg border border-wikka-beige/50 hover:border-wikka-gold/30 hover:shadow-xl transition-all duration-500 group"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-wikka-ivory flex items-center justify-center group-hover:bg-wikka-gold/10 transition-colors">
                <stat.icon className="w-7 h-7 text-wikka-gold" />
              </div>
              <span className="font-[var(--font-cormorant)] text-4xl font-semibold text-wikka-green block mb-2">
                {stat.value}
              </span>
              <p className="text-sm font-medium text-wikka-charcoal mb-2">{stat.label}</p>
              <p className="text-xs text-wikka-charcoal/60 font-light">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
