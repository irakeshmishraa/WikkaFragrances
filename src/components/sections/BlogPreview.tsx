"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const posts = [
  {
    title: "The Science of Scent Marketing: How Fragrance Drives Revenue",
    category: "Scent Marketing",
    date: "May 2026",
    excerpt: "Discover how strategic scent placement can increase customer dwell time by 40% and boost purchase intent.",
  },
  {
    title: "5 Essential Oils Every Luxury Hotel Should Use in 2026",
    category: "Hospitality",
    date: "April 2026",
    excerpt: "From lobby to spa, the perfect essential oil selection for creating unforgettable guest experiences.",
  },
  {
    title: "Aromatherapy in the Workplace: Boosting Productivity Naturally",
    category: "Corporate Wellness",
    date: "March 2026",
    excerpt: "Research-backed aromatherapy solutions that enhance focus, reduce stress, and improve employee wellbeing.",
  },
];

export default function BlogPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Fragrance Insights"
          title="From Our Blog"
          description="Expert perspectives on scent marketing, aromatherapy, and luxury fragrance trends."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              {/* Image placeholder */}
              <div className="aspect-[16/10] bg-gradient-to-br from-wikka-ivory to-wikka-beige rounded-lg mb-5 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <span className="text-wikka-gold/30 font-[var(--font-cormorant)] text-6xl">W</span>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-wikka-gold tracking-wider uppercase font-medium">{post.category}</span>
                <span className="text-wikka-charcoal/30">|</span>
                <span className="text-xs text-wikka-charcoal/50 flex items-center gap-1">
                  <Calendar size={10} />
                  {post.date}
                </span>
              </div>
              <h3 className="font-semibold text-wikka-charcoal group-hover:text-wikka-gold transition-colors mb-2 leading-snug">
                {post.title}
              </h3>
              <p className="text-sm text-wikka-charcoal/60 font-light mb-3">{post.excerpt}</p>
              <span className="flex items-center gap-2 text-wikka-gold text-sm font-medium">
                Read More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/blog" variant="outline" size="md">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
