"use client";

import React, { useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { IconChevronLeft, IconChevronRight, IconArrowRight } from "@/components/ui/Icons";

const heroSlides = [
  {
    img: "/hero/h1.png",
    title: "Bridging Markets.",
    highlight: "Delivering Trust.",
    desc: "Carvia Realex connects premium raw materials to global markets with end-to-end logistics and real-time tracking."
  },
  {
    img: "/hero/h2.png",
    title: "Global Reach.",
    highlight: "Local Expertise.",
    desc: "From farm gate to final destination — we manage every handoff with precision across 40+ countries."
  },
  {
    img: "/hero/h3.png",
    title: "Quality Assured.",
    highlight: "Every Shipment.",
    desc: "Rigorous inspection protocols and compliance with international food safety and trade standards."
  }
];

function useCarousel(length: number) {
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => setCurrent((p) => (p + 1) % length), [length]);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + length) % length), [length]);
  return { current, next, prev, setCurrent };
}

export function Hero() {
  const heroCarousel = useCarousel(heroSlides.length);

  useEffect(() => {
    const id = setInterval(heroCarousel.next, 6000);
    return () => clearInterval(id);
  }, [heroCarousel.next]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative w-full h-[100dvh] lg:h-[90vh] overflow-hidden">
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === heroCarousel.current ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          <Image src={slide.img} alt={slide.title} fill sizes="100vw" className="object-cover" priority={idx === 0} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031E3C]/90 via-[#031E3C]/30 to-transparent" />
        </div>
      ))}

      <div className="relative z-20 h-full flex items-center max-w-7xl mx-auto px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          {heroSlides.map((slide, idx) => (
            <div key={idx} className={`${idx === heroCarousel.current ? "block" : "hidden"}`}>
              <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight mb-8">
                {slide.title}<br />
                <span className="text-white">{slide.highlight}</span>
              </h1>
            </div>
          ))}

          <div className="flex">
            <Button onClick={() => scrollTo("#contact")} variant="primary" className="hover:gap-4 transition-all">
              Get a Free Quote <IconArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      <button onClick={heroCarousel.prev} className="absolute left-4 lg:left-4 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white transition-colors cursor-pointer p-2">
        <IconChevronLeft className="w-10 h-10" />
      </button>

      <button onClick={heroCarousel.next} className="absolute right-4 lg:right-4 top-1/2 -translate-y-1/2 z-20 text-white/50 hover:text-white transition-colors cursor-pointer p-2">
        <IconChevronRight className="w-10 h-10" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => heroCarousel.setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${idx === heroCarousel.current ? "w-8 bg-[#80BDFF]" : "w-4 bg-white/30 hover:bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
