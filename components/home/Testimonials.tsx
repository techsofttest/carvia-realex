"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { IconQuote, IconChevronLeft, IconChevronRight } from "@/components/ui/Icons";
import { BlurReveal } from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    quote: "Carvia Realex reduced our shipping time by 34% and eliminated customs delays entirely. Their agricultural export expertise is unmatched.",
    name: "Arjun Mehta",
    role: "Director",
    company: "AgriGlobal Exports",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The transparency in their process gave us peace of mind. Real-time tracking, clear documentation, and proactive communication at every step.",
    name: "Sarah Chen",
    role: "Supply Chain Lead",
    company: "Pacific Textiles Ltd.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "We started with a single container of seafood exports. Three years later, they manage our entire global distribution network.",
    name: "James O'Brien",
    role: "CEO",
    company: "OceanFresh Trading",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Their coconut and coir export division helped us scale from local retail to wholesale distribution in Europe within 6 months.",
    name: "Devendra K.",
    role: "Founder",
    company: "Kerala Coir Works",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Managing handicraft exports requires careful handling of fragile goods. Carvia Realex ensures zero damage shipments every single time.",
    name: "Priya Sharma",
    role: "Managing Partner",
    company: "BrassCraft India",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "Reliable logistics partners are rare. Their end-to-end supply chain integration has allowed us to focus purely on procurement.",
    name: "Michael Chang",
    role: "Global Procurement Head",
    company: "Apex Imports NY",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
  }
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="testimonials" className="w-full py-24 lg:py-32 bg-[#F5F8FC] relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <BlurReveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#031E3C] leading-tight">Don't Take Our Word For It</h2>
        </BlurReveal>

        {/* Carousel Viewport Container */}
        <div className="relative px-2 lg:px-6">
          {/* Controls */}
          <button onClick={scrollPrev} className="absolute left-0 lg:-left-6 top-1/2 -translate-y-1/2 z-20 text-[#031E3C]/50 hover:text-[#031E3C] transition-colors cursor-pointer p-1">
            <IconChevronLeft className="w-10 h-10" />
          </button>
          
          <button onClick={scrollNext} className="absolute right-0 lg:-right-6 top-1/2 -translate-y-1/2 z-20 text-[#031E3C]/50 hover:text-[#031E3C] transition-colors cursor-pointer p-1">
            <IconChevronRight className="w-10 h-10" />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -mx-3">
              {testimonials.map((t, i) => (
                <div key={i} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333333%] flex-shrink-0 px-3">
                  <BlurReveal delay={i * 0.1} className="h-full">
                    <div className="bg-white p-8 lg:p-10 border border-gray-100 relative hover:shadow-xl transition-shadow rounded-none flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <IconQuote className="w-10 h-6 text-[#478FDD]/20 mb-6" />
                        <p className="text-[#031E3C]/80 leading-relaxed mb-8 text-[16px]">&ldquo;{t.quote}&rdquo;</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image src={t.img} alt={t.name} fill sizes="48px" className="object-cover" />
                        </div>
                        <div>
                          <div className="font-bold text-[#031E3C] text-sm">{t.name}</div>
                          <div className="text-[#031E3C]/50 text-xs">{t.role}, {t.company}</div>
                        </div>
                      </div>
                    </div>
                  </BlurReveal>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
