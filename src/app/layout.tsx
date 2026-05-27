import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ExitIntentPopup from "@/components/ui/ExitIntentPopup";
import SEOSchema from "@/components/SEOSchema";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Wikka Fragrance Solutions | Luxury Scent Marketing & Aromatherapy",
  description:
    "Elevating brand experiences through bespoke aromas. IFRA-certified luxury fragrance solutions for hotels, corporate offices, retail spaces, and homes. Scent marketing experts since 2015.",
  keywords:
    "scent marketing India, fragrance solutions, luxury fragrance, aroma branding, hotel scent marketing, retail scent branding, office fragrance systems, aromatherapy, IFRA-certified fragrances",
  openGraph: {
    title: "Wikka Fragrance Solutions | Luxury Scent Marketing & Aromatherapy",
    description:
      "Elevating brand experiences through bespoke aromas. Premium fragrance solutions for luxury commercial and residential environments.",
    type: "website",
    locale: "en_IN",
    siteName: "Wikka Fragrance Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wikka Fragrance Solutions",
    description: "Elevating brand experiences through bespoke aromas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}>
      <head>
        <SEOSchema />
      </head>
      <body className="min-h-full flex flex-col bg-wikka-cream text-wikka-charcoal">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ExitIntentPopup />
      </body>
    </html>
  );
}
