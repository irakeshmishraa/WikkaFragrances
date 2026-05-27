"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const caseStudies = [
  {
    client: "Hyatt Regency",
    industry: "Luxury Hotel",
    challenge: "Create a memorable lobby experience",
    result: "92% guest satisfaction increase",
    metric: "+92%",
  },
  {
    client: "Google India",
    industry: "Corporate Office",
    challenge: "Enhance workplace wellness",
    result: "35% improvement in employee mood",
    metric: "+35%",
  },
  {
    client: "Nexus Malls",
    industry: "Retail",
    challenge: "Increase customer dwell time",
    result: "23% increase in average visit duration",
    metric: "+23%",
  },
];

export default function CaseStudyPreview() {
  return (
    <section className="py-24 bg-wikka-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Case Studies"
          title="Proven Results"
          description="Real impact stories from India's leading brands."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.client}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white rounded-lg p-8 border border-wikka-beige/30 hover:shadow-xl transition-all group"
            >
              <span className="text-xs text-wikka-gold tracking-wider uppercase font-medium">{study.industry}</span>
              <h3 className="font-[var(--font-cormorant)] text-2xl text-wikka-charcoal mt-2 mb-4">{study.client}</h3>
              <p className="text-sm text-wikka-charcoal/60 font-light mb-4">{study.challenge}</p>
              <div className="border-t border-wikka-beige/50 pt-4">
                <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">{study.metric}</span>
                <p className="text-xs text-wikka-charcoal/60 mt-1">{study.result}</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-wikka-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Read Full Study</span>
                <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/case-studies" variant="outline" size="md">
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
