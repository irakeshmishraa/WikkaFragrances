"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Filter, Grid3X3, LayoutList, Heart } from "lucide-react";
import { SHOP_CATEGORIES } from "@/lib/constants";
import SectionHeading from "@/components/ui/SectionHeading";

const products = [
  { id: 1, name: "Lavender Serenity Essential Oil", category: "essential-oils", price: 1299, originalPrice: 1599, rating: 4.9, reviews: 128, tag: "Bestseller" },
  { id: 2, name: "Celestial Cold-Air Diffuser Pro", category: "diffusers", price: 4999, originalPrice: 6499, rating: 4.8, reviews: 89, tag: "New" },
  { id: 3, name: "Forest Whisper Reed Diffuser Set", category: "reed-diffusers", price: 2499, originalPrice: 2999, rating: 4.7, reviews: 156, tag: "Popular" },
  { id: 4, name: "Golden Hour Soy Candle", category: "candles", price: 1799, originalPrice: 2199, rating: 4.9, reviews: 203, tag: "Limited" },
  { id: 5, name: "Deep Sleep Aromatherapy Kit", category: "sleep-relaxation", price: 3499, originalPrice: 4299, rating: 4.8, reviews: 94, tag: "Trending" },
  { id: 6, name: "Eucalyptus Focus Blend", category: "essential-oils", price: 999, originalPrice: 1299, rating: 4.6, reviews: 67, tag: "" },
  { id: 7, name: "Luxury Wellness Gift Box", category: "gift-sets", price: 7999, originalPrice: 9999, rating: 5.0, reviews: 45, tag: "Premium" },
  { id: 8, name: "Stress Relief Roll-On Trio", category: "stress-relief", price: 1899, originalPrice: 2399, rating: 4.7, reviews: 112, tag: "Bestseller" },
  { id: 9, name: "Rose & Sandalwood Signature Oil", category: "signature-oils", price: 2999, originalPrice: 3599, rating: 4.9, reviews: 78, tag: "Exclusive" },
  { id: 10, name: "Morning Energy Diffuser Blend", category: "aromatherapy-oils", price: 1499, originalPrice: 1799, rating: 4.5, reviews: 134, tag: "" },
  { id: 11, name: "Complete Wellness Starter Kit", category: "wellness-kits", price: 5999, originalPrice: 7499, rating: 4.8, reviews: 56, tag: "Value" },
  { id: 12, name: "Vanilla Amber Room Spray", category: "sprays", price: 899, originalPrice: 1199, rating: 4.6, reviews: 189, tag: "Popular" },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="py-16 bg-wikka-green">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="text-wikka-gold text-sm tracking-[0.3em] uppercase mb-3 block">Shop Collection</span>
            <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl text-white font-light mb-4">
              Luxury Home Fragrances
            </h1>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Bring the Wikka experience home. IFRA-certified, therapeutic-grade formulations for mindful living.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-16 bg-wikka-cream">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={16} className="text-wikka-charcoal/50" />
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                  activeCategory === "all" ? "bg-wikka-gold text-white" : "bg-white text-wikka-charcoal/70 hover:bg-wikka-gold/10"
                }`}
              >
                All Products
              </button>
              {SHOP_CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-3 py-1.5 text-xs rounded-full transition-colors ${
                    activeCategory === cat.slug ? "bg-wikka-gold text-white" : "bg-white text-wikka-charcoal/70 hover:bg-wikka-gold/10"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? "bg-wikka-gold text-white" : "text-wikka-charcoal/50"}`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${viewMode === "list" ? "bg-wikka-gold text-white" : "text-wikka-charcoal/50"}`}
              >
                <LayoutList size={16} />
              </button>
              <span className="text-sm text-wikka-charcoal/50 ml-2">{filteredProducts.length} products</span>
            </div>
          </div>

          {/* Products Grid */}
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1"}`}>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group bg-white rounded-lg overflow-hidden border border-wikka-beige/30 hover:shadow-xl transition-all duration-500 ${
                  viewMode === "list" ? "flex" : ""
                }`}
              >
                {/* Image */}
                <div className={`bg-gradient-to-br from-wikka-ivory to-wikka-beige relative overflow-hidden ${
                  viewMode === "list" ? "w-48 shrink-0" : "aspect-square"
                }`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-wikka-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <ShoppingBag className="w-8 h-8 text-wikka-gold" />
                    </div>
                  </div>
                  {product.tag && (
                    <span className="absolute top-3 left-3 bg-wikka-gold text-white text-[10px] px-2 py-1 rounded uppercase tracking-wider font-medium">
                      {product.tag}
                    </span>
                  )}
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                    <Heart size={14} className="text-wikka-charcoal" />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-wikka-green/90 text-white text-center py-3 text-sm font-medium tracking-wider translate-y-full group-hover:translate-y-0 transition-transform duration-300 cursor-pointer">
                    Add to Cart
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1">
                  <span className="text-xs text-wikka-gold tracking-wider uppercase">
                    {SHOP_CATEGORIES.find((c) => c.slug === product.category)?.name || product.category}
                  </span>
                  <h3 className="font-semibold text-wikka-charcoal mt-1 mb-2 text-sm leading-snug">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className={`${i < Math.floor(product.rating) ? "fill-wikka-gold text-wikka-gold" : "text-wikka-beige"}`} />
                    ))}
                    <span className="text-xs text-wikka-charcoal/50 ml-1">({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-wikka-green">&#8377;{product.price.toLocaleString()}</span>
                    <span className="text-sm text-wikka-charcoal/40 line-through">&#8377;{product.originalPrice.toLocaleString()}</span>
                    <span className="text-xs text-green-600 font-medium">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe & Save */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionHeading
            subtitle="Subscribe & Save"
            title="Never Run Out of Your Favorites"
            description="Set up auto-delivery for your essential oils and diffuser refills. Save 15% on every subscription order."
          />
          <div className="bg-wikka-ivory p-8 rounded-lg border border-wikka-gold/20">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <span className="font-[var(--font-cormorant)] text-3xl text-wikka-green font-semibold">15%</span>
                <p className="text-sm text-wikka-charcoal/60 mt-1">Savings on every order</p>
              </div>
              <div>
                <span className="font-[var(--font-cormorant)] text-3xl text-wikka-green font-semibold">Free</span>
                <p className="text-sm text-wikka-charcoal/60 mt-1">Shipping on subscriptions</p>
              </div>
              <div>
                <span className="font-[var(--font-cormorant)] text-3xl text-wikka-green font-semibold">Flexible</span>
                <p className="text-sm text-wikka-charcoal/60 mt-1">Cancel or modify anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
