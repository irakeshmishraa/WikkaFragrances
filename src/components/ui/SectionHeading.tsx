"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {subtitle && (
        <span className="text-wikka-gold text-sm font-medium tracking-[0.3em] uppercase mb-4 block font-[var(--font-montserrat)]">
          {subtitle}
        </span>
      )}
      <h2
        className={`font-[var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6 ${
          light ? "text-white" : "text-wikka-charcoal"
        }`}
      >
        {title}
      </h2>
      <div className={`luxury-divider-wide ${align === "center" ? "mx-auto" : ""} mb-6`} />
      {description && (
        <p
          className={`text-lg max-w-2xl font-light leading-relaxed font-[var(--font-montserrat)] ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-wikka-charcoal/70"}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
