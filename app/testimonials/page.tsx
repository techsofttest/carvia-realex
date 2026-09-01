import React from "react";
import Image from "next/image";
import { PageBanner } from "@/components/global/PageBanner";
import { IconQuote } from "@/components/ui/Icons";
import { BlurReveal } from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    quote: "Carvia Realex has been our go-to supplier for basmati rice and premium spices. Their export quality and documentation are impeccable — zero issues at customs, ever.",
    name: "Arjun Mehta",
    role: "Director",
    company: "AgriGlobal Imports, UAE",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "We import cotton garments from Carvia Realex for our European retail chain. The quality consistency and FSSAI-compliant packaging make them our most reliable supplier.",
    name: "Sarah Chen",
    role: "Procurement Lead",
    company: "Pacific Retail Group, Germany",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "We started with a trial order of frozen shrimp. Three years later, Carvia Realex supplies our entire seafood range across Southeast Asia. Exceptional quality every time.",
    name: "James O'Brien",
    role: "CEO",
    company: "OceanFresh Trading, Singapore",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Their coir and coconut products helped us scale from a small UK importer to a major European distributor. Reliable quality, competitive pricing, and excellent communication.",
    name: "Devendra K.",
    role: "Founder",
    company: "CocoNature UK Ltd.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The brass and wooden handicrafts from Carvia Realex are beautifully crafted and always arrive in perfect condition. Our boutique customers love every piece.",
    name: "Priya Sharma",
    role: "Managing Partner",
    company: "ArtHaus Imports, Netherlands",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "As a bulk importer of fresh vegetables and fruits, Carvia Realex's phytosanitary compliance and cold-chain packaging is exactly what we need. Highly recommended.",
    name: "Michael Chang",
    role: "Head of Sourcing",
    company: "Apex Fresh Markets, USA",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
  }
];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="bg-white p-8 lg:p-10 border-1 border-[#1E5CD6]/20 relative hover:shadow-xl transition-all duration-300 rounded-none flex flex-col justify-between h-full min-h-[280px] group overflow-hidden">
      {/* Background SVG Pattern */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none bg-repeat bg-center transition-opacity group-hover:opacity-25"
        style={{ backgroundImage: `url('/bg-svg/pattern.svg')` }}
      />

      <div className="relative z-10">
        <IconQuote className="w-10 h-6 text-[#478FDD]/30 mb-6 group-hover:text-[#478FDD] transition-colors" />
        <p className="text-[#011842]/90 leading-relaxed mb-8 text-[16px] font-normal">
          &ldquo;{t.quote}&rdquo;
        </p>
      </div>
      <div className="flex items-center gap-4 border-t border-gray-100 pt-6 relative z-10">
        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-gray-200">
          <Image src={t.img} alt={t.name} fill sizes="48px" className="object-cover" />
        </div>
        <div>
          <div className="font-bold text-[#011842] text-sm">{t.name}</div>
          <div className="text-gray-500 text-xs font-medium">{t.role}, {t.company}</div>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  // Split testimonials into 3 staggered columns
  const col1 = [testimonials[0], testimonials[3]];
  const col2 = [testimonials[1], testimonials[4]];
  const col3 = [testimonials[2], testimonials[5]];

  return (
    <div className="flex flex-col w-full font-sans antialiased text-white bg-white">
      {/* Top Banner Component */}
      <PageBanner
        title="Client Testimonials"
        highlightText="Trusted Across 40+ Countries"
        bgImage="/banner/b1.png"
      />

      {/* Main Content Section */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        {/* Section Header */}
        {/* <BlurReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-3 block">
            Partner Stories
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#011842] leading-tight">
            What Global Importers Say About Carvia Realex
          </h2>
        </BlurReveal> */}

        {/* Staggered 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {/* Column 1: Standard Top Alignment */}
          <div className="space-y-8">
            {col1.map((t, idx) => (
              <BlurReveal key={idx} delay={idx * 0.1}>
                <TestimonialCard t={t} />
              </BlurReveal>
            ))}
          </div>

          {/* Column 2: Slightly Lower Alignment (pt-8 / lg:pt-12) */}
          <div className="space-y-8 pt-0 md:pt-6 lg:pt-12">
            {col2.map((t, idx) => (
              <BlurReveal key={idx} delay={0.15 + idx * 0.1}>
                <TestimonialCard t={t} />
              </BlurReveal>
            ))}
          </div>

          {/* Column 3: Lower Alignment than Column 2 (pt-12 / lg:pt-24) */}
          <div className="space-y-8 pt-0 lg:pt-24 md:col-span-2 lg:col-span-1">
            {col3.map((t, idx) => (
              <BlurReveal key={idx} delay={0.3 + idx * 0.1}>
                <TestimonialCard t={t} />
              </BlurReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
