import React from "react";
import Image from "next/image";
import { BlurReveal } from "@/components/ui/ScrollReveal";

export function AboutHero() {
  return (
    <section className="relative w-full h-[60vh] min-h-[400px] overflow-hidden flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about/hero.png"
          alt="Global Export Logistics"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Top Gradient Overlay for Navbar Visibility */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/70 to-transparent z-10 pointer-events-none" />
        {/* Main Dark Overlay */}
        <div className="absolute inset-0 bg-[#011842]/70 z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-16">
        <BlurReveal className="max-w-3xl">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-4">
            Connecting Quality <br />
            <span className="text-brand-light">With Global Markets</span>
          </h1>
        </BlurReveal>
      </div>
    </section>
  );
}
