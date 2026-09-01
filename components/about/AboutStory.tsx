import React from "react";
import Image from "next/image";
import { BlurReveal } from "@/components/ui/ScrollReveal";

export function AboutStory() {
  return (
    <section className="py-20 lg:py-24 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about/sec-bg-2.png"
          alt="Section Background"
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="lg:col-span-7">
            <BlurReveal>
              <span className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-3 block">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#011842] leading-[1.15] tracking-tight mb-6">
                Rooted in Trust, Driven by Excellence
              </h2>
              <div className="space-y-6 text-[#011842]/80 text-[15px] leading-relaxed">
                <p>
                  Established with a vision to bridge the gap between premium Indian producers and global buyers, Carvia Realex Private Limited has grown into a highly trusted name in international trade. We specialize in sourcing, verifying, and exporting diverse categories ranging from fresh farm produce and marine delicacies to exquisite handicrafts.
                </p>
                <p>
                  Our core strength lies in our direct-from-source model. By collaborating directly with local farmer cooperatives, organic growers, and skilled traditional artisans across India, we bypass unnecessary middlemen. This ensures that our clients receive authentic, premium quality products while securing fair returns for our growers and creators.
                </p>
                <p className="font-medium text-[#011842]">
                  Every shipment we send is fully compliant, securely packed, and quality-tested to exceed client expectations.
                </p>
              </div>
            </BlurReveal>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-5 relative">
            <BlurReveal delay={0.2} className="relative h-[450px] w-full overflow-hidden shadow-xl border border-gray-100">
              <Image
                src="/about/story2.png"
                alt="Sustainable Indian Farming"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </BlurReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
