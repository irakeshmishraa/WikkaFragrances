"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";

const caseStudies = [
  {
    client: "Hyatt Regency Delhi",
    industry: "Luxury Hospitality",
    challenge: "The hotel sought to create a distinctive lobby experience that would differentiate them from competitors and leave a lasting impression on guests.",
    solution: "We developed a signature blend combining warm sandalwood, subtle vanilla, and fresh green tea notes, diffused through cold-air nebulizing technology across the lobby, corridors, and spa areas.",
    results: ["92% increase in guest satisfaction scores", "45% improvement in brand recall among returning guests", "30% increase in spa bookings attributed to ambient scenting"],
    metric: "+92%",
    metricLabel: "Guest Satisfaction",
  },
  {
    client: "Google India Offices",
    industry: "Corporate Technology",
    challenge: "Google wanted to enhance workplace wellness and create distinct zones within their campus—energizing spaces for collaboration and calming areas for focus work.",
    solution: "We created a multi-zone scent strategy with citrus-based energizing blends for collaboration areas, eucalyptus-rosemary focus blends for quiet zones, and lavender-chamomile relaxation scents for wellness rooms.",
    results: ["35% improvement in self-reported employee mood", "22% reduction in afternoon fatigue complaints", "Named top workplace wellness initiative of the year"],
    metric: "+35%",
    metricLabel: "Employee Mood",
  },
  {
    client: "Nexus Mall Bangalore",
    industry: "Retail & Shopping",
    challenge: "The mall needed to increase average customer dwell time and create a more premium shopping atmosphere to attract high-end retail tenants.",
    solution: "We implemented a strategic scent marketing program with different fragrance zones—energizing citrus in food courts, sophisticated woody notes in luxury wings, and fresh ocean scents near entrances.",
    results: ["23% increase in average dwell time", "18% improvement in footfall to premium retail wing", "3 new luxury brand tenants attributed to enhanced ambiance"],
    metric: "+23%",
    metricLabel: "Dwell Time",
  },
  {
    client: "Max Super Specialty Hospital",
    industry: "Healthcare",
    challenge: "Reduce patient anxiety, mask clinical odors, and create a more healing environment without triggering allergies or sensitivities.",
    solution: "We developed hypoallergenic therapeutic blends—calming lavender for waiting areas, energizing peppermint for staff zones, and healing frankincense for recovery rooms. All formulations were clinically tested.",
    results: ["40% reduction in patient-reported anxiety levels", "28% improvement in staff well-being scores", "Zero allergy complaints over 12-month period"],
    metric: "-40%",
    metricLabel: "Patient Anxiety",
  },
  {
    client: "Delhi International Airport",
    industry: "Aviation & Transit",
    challenge: "Transform the transit experience for millions of annual passengers—reduce travel stress, create a welcoming first impression, and establish a memorable sensory identity.",
    solution: "We created a layered scent journey—fresh jasmine and sandalwood at arrivals (evoking India), calming lavender in departure lounges, and energizing citrus in retail zones.",
    results: ["Positive feedback from 78% of surveyed passengers", "15% increase in lounge dwell time and F&B purchases", "Featured in international airport design publications"],
    metric: "78%",
    metricLabel: "Positive Feedback",
  },
  {
    client: "PVR Cinemas Premium",
    industry: "Entertainment",
    challenge: "Enhance the premium cinema experience beyond visual and audio to create a truly multi-sensory movie-going experience.",
    solution: "We developed ambient scents for premium auditoriums—warm buttery notes in concession areas, subtle sophisticated blends in lounges, and fresh neutral scents in screening rooms.",
    results: ["25% increase in premium ticket upgrades", "32% boost in concession sales in scented areas", "Industry-first multi-sensory cinema experience in India"],
    metric: "+25%",
    metricLabel: "Premium Upgrades",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 bg-wikka-green relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-4 block">Case Studies</span>
            <h1 className="font-[var(--font-cormorant)] text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Proven Results for Premium Brands
            </h1>
            <p className="text-white/70 text-lg font-light">
              Discover how India&apos;s leading brands have transformed their customer experiences with Wikka&apos;s fragrance solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-16">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-wikka-cream rounded-lg overflow-hidden border border-wikka-beige/30"
            >
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="text-xs text-wikka-gold tracking-wider uppercase font-medium bg-wikka-gold/10 px-3 py-1 rounded-full">
                    {study.industry}
                  </span>
                  <div className="ml-auto text-right">
                    <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-wikka-green">{study.metric}</span>
                    <p className="text-xs text-wikka-charcoal/60">{study.metricLabel}</p>
                  </div>
                </div>

                <h2 className="font-[var(--font-cormorant)] text-3xl text-wikka-charcoal mb-6">{study.client}</h2>

                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-sm font-semibold text-wikka-charcoal uppercase tracking-wider mb-3">Challenge</h3>
                    <p className="text-sm text-wikka-charcoal/70 font-light leading-relaxed">{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-wikka-charcoal uppercase tracking-wider mb-3">Solution</h3>
                    <p className="text-sm text-wikka-charcoal/70 font-light leading-relaxed">{study.solution}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-wikka-charcoal uppercase tracking-wider mb-3">Results</h3>
                    <ul className="space-y-2">
                      {study.results.map((result) => (
                        <li key={result} className="flex items-start gap-2 text-sm text-wikka-charcoal/70">
                          <span className="w-1.5 h-1.5 bg-wikka-gold rounded-full mt-1.5 shrink-0" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
