"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";

export default function ExitIntentPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !sessionStorage.getItem("exitPopupShown")) {
        setShow(true);
        sessionStorage.setItem("exitPopupShown", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShow(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-lg p-8 md:p-12 max-w-lg w-full relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-wikka-charcoal/50 hover:text-wikka-charcoal transition-colors"
              aria-label="Close popup"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <span className="text-wikka-gold text-sm tracking-[0.2em] uppercase font-medium">
                Before You Go
              </span>
              <h3 className="font-[var(--font-cormorant)] text-3xl md:text-4xl text-wikka-charcoal mt-3 mb-4">
                Experience the Power of Scent
              </h3>
              <p className="text-wikka-charcoal/70 mb-6 font-light">
                Book a complimentary fragrance consultation and discover how scent can transform your space and elevate your brand.
              </p>
              <div className="luxury-divider-wide mx-auto mb-6" />
              <div className="space-y-3">
                <Button href="/demo" variant="primary" size="lg" className="w-full">
                  Book Free Demo
                </Button>
                <Button href="/shop" variant="outline" size="md" className="w-full">
                  Explore Our Collection
                </Button>
              </div>
              <p className="text-xs text-wikka-charcoal/50 mt-4">
                Get 10% off your first order with code: WELCOME10
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
