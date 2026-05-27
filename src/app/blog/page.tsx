"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";

const posts = [
  { title: "The Science of Scent Marketing: How Fragrance Drives Revenue in 2026", category: "Scent Marketing", date: "May 15, 2026", readTime: "8 min", excerpt: "Discover the neuroscience behind scent marketing and how strategic fragrance placement can transform customer behavior and increase revenue." },
  { title: "5 Essential Oils Every Luxury Hotel Should Incorporate in 2026", category: "Hospitality", date: "May 8, 2026", readTime: "6 min", excerpt: "From lobby to spa, discover the essential oils that create unforgettable guest experiences in luxury hospitality settings." },
  { title: "Aromatherapy in the Workplace: Boosting Productivity Naturally", category: "Corporate Wellness", date: "April 28, 2026", readTime: "7 min", excerpt: "Research-backed aromatherapy strategies that enhance cognitive performance, reduce stress, and improve employee satisfaction." },
  { title: "The Complete Guide to IFRA Certification and Why It Matters", category: "Safety & Standards", date: "April 15, 2026", readTime: "10 min", excerpt: "Understanding IFRA certification and why it's essential for ensuring the safety of commercial fragrance solutions." },
  { title: "Scent and Memory: The Psychology Behind Fragrance Branding", category: "Fragrance Psychology", date: "April 5, 2026", readTime: "9 min", excerpt: "How the olfactory system creates powerful emotional memories and what this means for brand strategy." },
  { title: "Sustainable Fragrance: The Future of Ethical Scent Marketing", category: "Sustainability", date: "March 22, 2026", readTime: "7 min", excerpt: "Exploring eco-friendly fragrance solutions, sustainable sourcing, and the growing demand for conscious aromatics." },
  { title: "Hospital Aromatherapy: Reducing Patient Anxiety Through Scent", category: "Healthcare", date: "March 12, 2026", readTime: "8 min", excerpt: "Clinical evidence supporting the use of therapeutic fragrances in healthcare settings for patient comfort and healing." },
  { title: "Retail Scent Strategy: Increasing Dwell Time and Conversions", category: "Retail", date: "March 1, 2026", readTime: "6 min", excerpt: "Practical strategies for implementing scent marketing in retail environments to drive measurable business results." },
  { title: "Cold-Air Diffusion vs Traditional Methods: What You Need to Know", category: "Technology", date: "February 18, 2026", readTime: "5 min", excerpt: "Comparing fragrance delivery technologies and why cold-air nebulization delivers superior results for commercial spaces." },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Insights & Articles</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">
              The Wikka Blog
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Expert perspectives on scent marketing, aromatherapy science, and luxury fragrance trends.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-wikka-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-lg overflow-hidden border border-wikka-beige/30 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-wikka-ivory to-wikka-beige flex items-center justify-center">
                  <span className="text-wikka-gold/20 font-[var(--font-cormorant)] text-7xl">W</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs text-wikka-gold tracking-wider uppercase font-medium">{post.category}</span>
                    <span className="text-wikka-charcoal/20">|</span>
                    <span className="text-xs text-wikka-charcoal/50 flex items-center gap-1">
                      <Calendar size={10} /> {post.date}
                    </span>
                    <span className="text-xs text-wikka-charcoal/50 flex items-center gap-1">
                      <Clock size={10} /> {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-semibold text-wikka-charcoal group-hover:text-wikka-gold transition-colors mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-wikka-charcoal/60 font-light line-clamp-2">{post.excerpt}</p>
                  <span className="flex items-center gap-2 text-wikka-gold text-sm font-medium mt-4">
                    Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
