"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-wikka-green text-white/90 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+919999999999" className="flex items-center gap-1 hover:text-wikka-gold transition-colors">
              <Phone size={12} />
              <span>+91 99999 99999</span>
            </a>
            <a href="mailto:info@wikkafragrances.com" className="flex items-center gap-1 hover:text-wikka-gold transition-colors">
              <Mail size={12} />
              <span>info@wikkafragrances.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/60">IFRA Certified</span>
            <span className="text-wikka-gold">|</span>
            <span className="text-white/60">REACH Compliant</span>
            <span className="text-wikka-gold">|</span>
            <span className="text-white/60">Cruelty Free</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
            : "bg-white/80 backdrop-blur-sm py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-[var(--font-cormorant)] text-2xl md:text-3xl font-semibold text-wikka-green tracking-wide">
                WIKKA
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-wikka-gold font-medium -mt-1">
                Fragrance Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-wikka-charcoal hover:text-wikka-gold transition-colors tracking-wide"
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} className="opacity-50" />}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 min-w-[260px] bg-white rounded-lg shadow-xl border border-wikka-beige/50 py-3 mt-1"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-wikka-charcoal/80 hover:text-wikka-gold hover:bg-wikka-ivory transition-all"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button href="/demo" variant="primary" size="sm">
              Book Free Demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-wikka-charcoal p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-wikka-beige overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      className="block text-base font-medium text-wikka-charcoal hover:text-wikka-gold transition-colors py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pl-4 space-y-1 mt-1">
                        {item.children.slice(0, 4).map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block text-sm text-wikka-charcoal/60 hover:text-wikka-gold py-1"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4 border-t border-wikka-beige">
                  <Button href="/demo" variant="primary" size="md" className="w-full">
                    Book Free Demo
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
