"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Globe, ExternalLink, Share2, CirclePlay } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-wikka-dark text-white/80">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-[var(--font-cormorant)] text-3xl text-white mb-2">
                Stay Connected
              </h3>
              <p className="text-white/60 font-light">
                Subscribe for exclusive fragrance insights, wellness tips, and special offers.
              </p>
            </div>
            <form className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 bg-white/10 border border-white/20 rounded text-white placeholder:text-white/40 focus:outline-none focus:border-wikka-gold w-full md:w-72 text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-wikka-gold text-white text-sm font-medium tracking-wider uppercase hover:bg-wikka-gold-dark transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="font-[var(--font-cormorant)] text-3xl font-semibold text-white tracking-wide">
                WIKKA
              </span>
              <p className="text-[10px] tracking-[0.35em] uppercase text-wikka-gold mt-1">
                Fragrance Solutions
              </p>
            </div>
            <p className="text-white/60 font-light leading-relaxed mb-6 max-w-sm">
              Elevating brand experiences through bespoke aromas. IFRA-certified luxury fragrance solutions for premium commercial and residential environments.
            </p>
            <div className="space-y-3">
              <a href="tel:+919999999999" className="flex items-center gap-3 text-white/60 hover:text-wikka-gold transition-colors">
                <Phone size={16} />
                <span className="text-sm">+91 99999 99999</span>
              </a>
              <a href="mailto:info@wikkafragrances.com" className="flex items-center gap-3 text-white/60 hover:text-wikka-gold transition-colors">
                <Mail size={16} />
                <span className="text-sm">info@wikkafragrances.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span className="text-sm">New Delhi, India</span>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Solutions</h4>
            <ul className="space-y-3">
              {["Scent Marketing", "Hotel Fragrances", "Corporate Solutions", "Retail Scenting", "Home Fragrances", "Aromatherapy"].map((item) => (
                <li key={item}>
                  <Link href="/solutions" className="text-sm text-white/60 hover:text-wikka-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Story", href: "/our-story" },
                { label: "Case Studies", href: "/case-studies" },
                { label: "Blog", href: "/blog" },
                { label: "Careers", href: "/contact" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-white/60 hover:text-wikka-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Shop</h4>
            <ul className="space-y-3">
              {["Essential Oils", "Aroma Diffusers", "Reed Diffusers", "Scented Candles", "Gift Sets", "Wellness Kits"].map((item) => (
                <li key={item}>
                  <Link href="/shop" className="text-sm text-white/60 hover:text-wikka-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Wikka Fragrance Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/40 hover:text-wikka-gold transition-colors" aria-label="Instagram">
              <Globe size={18} />
            </a>
            <a href="#" className="text-white/40 hover:text-wikka-gold transition-colors" aria-label="Facebook">
              <ExternalLink size={18} />
            </a>
            <a href="#" className="text-white/40 hover:text-wikka-gold transition-colors" aria-label="LinkedIn">
              <Share2 size={18} />
            </a>
            <a href="#" className="text-white/40 hover:text-wikka-gold transition-colors" aria-label="YouTube">
              <CirclePlay size={18} />
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <Link href="/faq" className="hover:text-wikka-gold transition-colors">Privacy Policy</Link>
            <Link href="/faq" className="hover:text-wikka-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
