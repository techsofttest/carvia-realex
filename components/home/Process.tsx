"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { BlurReveal } from "@/components/ui/ScrollReveal";

const processSlides = [
  { num: "01", title: "Inquiry & Sourcing", desc: "Share your product requirements and destination. We identify and source the finest quality goods directly from verified farms, fisheries, and artisan units." },
  { num: "02", title: "Quality Inspection & Packaging", desc: "Every product batch undergoes rigorous quality checks and is packed to international export standards, preserving freshness, integrity, and compliance." },
  { num: "03", title: "Export Documentation & Compliance", desc: "We handle all customs documentation, certificates of origin, phytosanitary and food safety certifications — ensuring smooth clearance at any global port." },
  { num: "04", title: "Shipment & Delivery", desc: "Your consignment is dispatched via sea, air, or land freight and delivered to your warehouse or port with full tracking and post-shipment support." },
];

export function Process() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="process" className="relative w-full py-24 lg:py-32 z-10">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/truck/blue-shipping-container.jpg"
          alt="Process Background"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left Column: Section Header */}
          <BlurReveal className="lg:col-span-4 self-start">
            {/* <div className="text-[#011842] text-sm font-bold uppercase tracking-[0.2em] mb-4">Our Process</div> */}
            <h2 className="text-3xl lg:text-4xl font-bold text-[#011842] leading-tight mb-6">
              How We Export<br />Your Goods
            </h2>
            {/* <p className="text-[#011842]/70 text-base lg:text-lg leading-relaxed max-w-md">
              We manage every step of the export journey, ensuring your cargo meets international standard procedures from start to finish.
            </p> */}
          </BlurReveal>

          {/* Right Column: Stacked Warm Sand Panels */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {processSlides.map((slide, idx) => (
              <BlurReveal key={idx} delay={idx * 0.1}>
                <div className="bg-[#FAF7F2] text-[#011842] p-8 lg:p-10 transition-all duration-300 relative overflow-hidden border border-gray-100 rounded-none flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

                  {/* Left content block */}
                  <div className="flex-1 max-w-2xl">
                    <h3 className="text-xl font-bold text-[#011842] mb-4">
                      {slide.title}
                    </h3>
                    <p className="text-[#011842]/70 text-sm leading-relaxed mb-6">
                      {slide.desc}
                    </p>

                    <div className="flex items-center gap-3">
                      <Button onClick={() => scrollTo("#contact")} variant="dark">
                        Get Started
                      </Button>
                    </div>
                  </div>

                  {/* Right Metric detail block (Uses step number as metric to avoid new content) */}
                  <div className="text-left md:text-right flex-shrink-0 md:min-w-[140px] border-t md:border-t-0 md:border-l border-[#011842]/10 pt-4 md:pt-0 md:pl-6 w-full md:w-auto">
                    <div className="text-3xl lg:text-4xl font-bold text-[#011842] tracking-tight">
                      {slide.num}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#011842]/40 mt-1">
                      Phase
                    </div>
                  </div>

                </div>
              </BlurReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
