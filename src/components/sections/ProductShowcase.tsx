"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const products = [
  {
    name: "Lavender Serenity Oil",
    category: "Essential Oil",
    price: "₹1,299",
    originalPrice: "₹1,599",
    rating: 4.9,
    tag: "Bestseller",
  },
  {
    name: "Celestial Diffuser Pro",
    category: "Aroma Diffuser",
    price: "₹4,999",
    originalPrice: "₹6,499",
    rating: 4.8,
    tag: "New",
  },
  {
    name: "Forest Whisper Reed Set",
    category: "Reed Diffuser",
    price: "₹2,499",
    originalPrice: "₹2,999",
    rating: 4.7,
    tag: "Popular",
  },
  {
    name: "Golden Hour Candle",
    category: "Scented Candle",
    price: "₹1,799",
    originalPrice: "₹2,199",
    rating: 4.9,
    tag: "Limited",
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="Shop Collection"
          title="Luxury Home Fragrances"
          description="Bring the Wikka experience home. Premium essential oils, diffusers, and candles crafted with therapeutic-grade ingredients."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-wikka-cream rounded-lg overflow-hidden border border-wikka-beige/30 hover:shadow-xl transition-all duration-500"
            >
              {/* Product Image Placeholder */}
              <div className="aspect-square bg-gradient-to-br from-wikka-ivory to-wikka-beige relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-wikka-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <ShoppingBag className="w-8 h-8 text-wikka-gold" />
                  </div>
                </div>
                {/* Tag */}
                <span className="absolute top-3 left-3 bg-wikka-gold text-white text-[10px] px-2 py-1 rounded uppercase tracking-wider font-medium">
                  {product.tag}
                </span>
                {/* Quick add */}
                <div className="absolute bottom-0 left-0 right-0 bg-wikka-green/90 text-white text-center py-3 text-sm font-medium tracking-wider translate-y-full group-hover:translate-y-0 transition-transform duration-300 cursor-pointer">
                  Add to Cart
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <span className="text-xs text-wikka-gold tracking-wider uppercase">{product.category}</span>
                <h3 className="font-semibold text-wikka-charcoal mt-1 mb-2 text-sm">{product.name}</h3>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-wikka-gold text-wikka-gold" />
                  ))}
                  <span className="text-xs text-wikka-charcoal/60 ml-1">{product.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-wikka-green">{product.price}</span>
                  <span className="text-sm text-wikka-charcoal/40 line-through">{product.originalPrice}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button href="/shop" variant="primary" size="lg">
            Shop All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
