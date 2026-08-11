"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { IconArrowRight } from "@/components/ui/Icons";
import { BlurReveal } from "@/components/ui/ScrollReveal";

export function About() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="about" className="w-full py-24 lg:py-32 bg-white relative overflow-hidden z-10">
      {/* Concentric Curves Overlay (Emons-style) in our brand colors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute w-[180%] h-[180%] -left-[20%] -bottom-[40%] text-[#478FDD]/15" viewBox="0 0 1000 1000" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="200" cy="800" r="180" strokeDasharray="6 6" />
          <circle cx="200" cy="800" r="320" />
          <circle cx="200" cy="800" r="480" />
          <circle cx="200" cy="800" r="640" />
          <circle cx="200" cy="800" r="800" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-end">

          {/* Left Column: Headline */}
          <BlurReveal className="mb-6 lg:mb-0">
            {/* <div className="text-[#478FDD] text-sm font-bold uppercase tracking-[0.2em] mb-4">About Carvia Realex</div> */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#031E3C] leading-[1.1] tracking-tight">
              Your Cargo.<br />
              Our Mission.<br />
              Welcome to Carvia Realex.
            </h2>
          </BlurReveal>

          {/* Right Column: Truck Image + CTAs + Description */}
          <div className="flex flex-col">
            {/* Truck Image positioned on the top-right of this column */}
            <div className="relative w-full h-[240px] md:h-[320px] lg:h-[360px] lg:-mt-32 mb-8">
              <Image
                src="/truck/truck.png"
                alt="Carvia Realex Cargo Truck"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-right-bottom select-none pointer-events-none"
                priority
              />
            </div>

            {/* Action Buttons & Description */}
            <BlurReveal delay={0.2} className="max-w-xl">
              {/* Pill Buttons */}
              <div className="flex flex-wrap gap-4 mb-8">
                <Button onClick={() => scrollTo("#contact")} variant="primary">
                  Track Cargo <IconArrowRight className="w-4 h-4" />
                </Button>
                <Button onClick={() => scrollTo("#contact")} variant="dark">
                  Request Quote <IconArrowRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Company Description */}
              <p className="text-[#031E3C]/70 text-[15px] leading-relaxed mb-6">
                Since 15+ years, Carvia Realex stands for quality, flexibility, and innovation in the logistics and export industry. We connect premium products to major global trade hubs with our extensive multi-modal freight solutions.
              </p>
              <p className="text-[#031E3C]/70 text-[15px] leading-relaxed">
                Our expertise covers national and international transports, multimodal logistics, and state-of-the-art digital services to ensure your supply chain operates with absolute precision.
              </p>
            </BlurReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
