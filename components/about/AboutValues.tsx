import React from "react";
import Image from "next/image";
import { IconGlobe, IconShield, IconTrendingUp, IconPackage } from "@/components/ui/Icons";
import { BlurReveal, StaggerChildren, StaggerItem } from "@/components/ui/ScrollReveal";

const values = [
  {
    icon: <IconShield className="w-8 h-8 text-brand-accent" />,
    title: "Uncompromising Quality",
    desc: "From farm selection to final packaging, we implement rigorous quality checks that comply with international food safety and product standards."
  },
  {
    icon: <IconGlobe className="w-8 h-8 text-brand-accent" />,
    title: "Global Compliance",
    desc: "We ensure full customs and health documentation alignment, holding active credentials with FDA, APEDA, MPEDA, and Spice Board."
  },
  {
    icon: <IconTrendingUp className="w-8 h-8 text-brand-accent" />,
    title: "Sustainable Sourcing",
    desc: "We support local Indian agricultural communities and craftsmen, promoting fair trade and environmentally sustainable farming methods."
  },
  {
    icon: <IconPackage className="w-8 h-8 text-brand-accent" />,
    title: "Reliable Logistics",
    desc: "Our robust supply chain guarantees temperature-controlled shipping and secure ocean/air freight to over 40 countries."
  }
];

export function AboutValues() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/about/sec-bg-1.png"
          alt="Section Background"
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <BlurReveal>
            <span className="text-[#011842] text-sm font-bold uppercase tracking-[0.2em] mb-3 block">
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#011842] tracking-tight">
              The Pillars of Our Operations
            </h2>
          </BlurReveal>
        </div>

        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <StaggerItem key={i} className="bg-white p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="mb-5 inline-block p-3 bg-brand-accent/5">
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold text-[#011842] mb-3">{v.title}</h3>
                <p className="text-[#011842]/75 text-sm leading-relaxed">{v.desc}</p>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </section>
  );
}
