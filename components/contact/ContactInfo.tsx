import React from "react";
import Image from "next/image";
import { BlurReveal } from "@/components/ui/ScrollReveal";

const contactDetails = [
  {
    title: "Corporate Office",
    detail: "39/492 A1, Vadickal Jn., Thiruvangad, Temple Gate, Thalassery, Kannur, Kerala, India - 670102",
    subDetail: "Registered with APEDA, MPEDA, FSSAI & Spices Board",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 0h4m-4 0H9" />
      </svg>
    )
  },
  {
    title: "Direct Phone & WhatsApp",
    detail: "+91 98765 43210 / +91 91234 56789",
    subDetail: "24/7 WhatsApp response desk for international buyers",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    )
  },
  {
    title: "Global Export Email",
    detail: "connectcarviarealex@gmail.com",
    subDetail: "Primary contact for all inquiries",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    title: "Operating Hours",
    detail: "Monday - Saturday: 9:00 AM - 7:00 PM (IST)",
    subDetail: "Logistics and customs documentation desk active daily",
    icon: (
      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export function ContactInfo() {
  return (
    <section className="pt-16 lg:pt-24 pb-0 w-full">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <BlurReveal className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-accent text-sm font-bold uppercase tracking-[0.2em] mb-3 block">
            Direct Channels
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#011842] leading-tight">
            How to Reach Our Trade Desk
          </h2>
        </BlurReveal>
      </div>

      {/* Full Width Main Card */}
      <div className="relative w-full overflow-hidden bg-[#011842] py-20 lg:py-28 min-h-[440px] flex items-center text-white">
        {/* Background Image /hero/h1.png */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero/h2.png"
            alt="Contact Background"
            fill
            sizes="100vw"
            className="object-cover object-right"
            priority
          />
          {/* Blue Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#011842]/95 via-[#011842]/80 to-transparent z-10" />
        </div>

        {/* Left-aligned Content Container (Keeping Right Edge Free) */}
        <div className="w-full px-6 lg:px-16 relative z-20">
          <div className="max-w-3xl lg:w-7/12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactDetails.map((item, i) => (
                <div key={i} className="space-y-2 border-b border-white/10 pb-6 sm:border-b-0 sm:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-white/10 backdrop-blur border border-white/20 shrink-0">
                      {item.icon}
                    </div>
                    <h4 className="text-base font-bold text-white">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm font-semibold text-gray-100 leading-snug">
                    {item.detail}
                  </p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.subDetail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
