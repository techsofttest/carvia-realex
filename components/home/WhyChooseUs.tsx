"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { IconGlobe, IconShield, IconTrendingUp, IconPackage, IconArrowRight } from "@/components/ui/Icons";
import { BlurReveal } from "@/components/ui/ScrollReveal";

const features = [
  { icon: IconGlobe, title: "Global Network", desc: "Direct connections across 40+ countries with local expertise in every region." },
  { icon: IconShield, title: "Quality Assured", desc: "Rigorous inspection protocols and compliance with international standards." },
  { icon: IconTrendingUp, title: "Scalable Logistics", desc: "Infrastructure built to grow alongside your business, from pilot orders to enterprise volume." },
  { icon: IconPackage, title: "End-to-End Service", desc: "From farm gate or factory floor to the final destination — one partner, zero handoff friction." },
];

export function WhyChooseUs() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="w-full py-24 lg:py-32 bg-gradient-to-b from-[#031E3C] to-[#011429] text-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Centered Section Header */}
        <BlurReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
            Why Carvia Realex
          </h2>
        </BlurReveal>

        {/* Clean, High-Contrast Grid Cards (No Boxes) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {features.map((f, i) => (
            <BlurReveal key={i} delay={i * 0.1}>
              <div className="group flex flex-col items-center text-center">
                <f.icon className="w-10 h-10 text-[#80BDFF] mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-white mb-3">{f.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </BlurReveal>
          ))}
        </div>

        {/* Centered CTA Trigger */}
        <BlurReveal delay={0.4} className="flex justify-center mt-16">
          <Button onClick={() => scrollTo("#contact")} variant="primary" className="hover:gap-4 transition-all">
            Start Shipping <IconArrowRight className="w-5 h-5" />
          </Button>
        </BlurReveal>

      </div>
    </section>
  );
}
