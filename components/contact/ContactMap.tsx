import React from "react";
import { BlurReveal } from "@/components/ui/ScrollReveal";

export function ContactMap() {
  return (
    <section className="py-24 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <BlurReveal className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-1 block">
              Location & Logistics Hub
            </span>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#011842]">
              Find Our Indian Operations Office
            </h2>
          </div>
          <p className="text-xs text-gray-500 max-w-md">
            Strategically located near major agricultural hubs and sea ports (JNPT / Nhava Sheva) for rapid international dispatch.
          </p>
        </BlurReveal>

        {/* Embedded Responsive Google Map */}
        <div className="relative w-full h-[450px] overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.123!2d73.789!3d19.997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDU5JzQ5LjIiTiA3M8KwNDcnMjAuNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
            title="Carvia Realex Office Location"
          />
        </div>
      </div>
    </section>
  );
}
