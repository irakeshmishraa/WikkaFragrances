"use client";

import { motion } from "framer-motion";
import { Shield, Leaf, FlaskConical, BadgeCheck, Sparkles, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const certifications = [
  { icon: BadgeCheck, name: "IFRA Certified", desc: "International Fragrance Association" },
  { icon: Shield, name: "REACH Compliant", desc: "EU Chemical Safety Standards" },
  { icon: Leaf, name: "Cruelty Free", desc: "No Animal Testing" },
  { icon: FlaskConical, name: "Phthalate Free", desc: "Zero Harmful Chemicals" },
  { icon: Sparkles, name: "Therapeutic Grade", desc: "Highest Purity Oils" },
  { icon: Award, name: "ISO Certified", desc: "Quality Management" },
];

export default function CertificationsSection() {
  return (
    <section className="py-24 bg-wikka-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(196,162,101,0.3),transparent_50%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeading
          subtitle="Trust & Safety"
          title="Certified Excellence"
          description="Every fragrance we create meets the highest international safety and quality standards."
          light
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-lg border border-white/10 hover:border-wikka-gold/30 transition-all group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-wikka-gold/30 flex items-center justify-center group-hover:bg-wikka-gold/10 transition-colors">
                <cert.icon className="w-6 h-6 text-wikka-gold" />
              </div>
              <h3 className="text-white text-sm font-medium mb-1">{cert.name}</h3>
              <p className="text-white/50 text-xs">{cert.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
