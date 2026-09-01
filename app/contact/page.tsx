import React, { Suspense } from "react";
import { PageBanner } from "@/components/global/PageBanner";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactMap } from "@/components/contact/ContactMap";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactMarquee } from "@/components/contact/ContactMarquee";

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full font-sans antialiased text-[#011842] bg-white">
      {/* Top Banner Component */}
      <PageBanner
        title="Get In Touch"
        highlightText="Global Export & Trade Desk"
        bgImage="/banner/b5.png"
      />

      {/* 1. Contact Information Section (with Images & Icons) */}
      <ContactInfo />

      {/* 2. Google Maps Location Section */}
      <ContactMap />

      {/* 3. Contact Form Section (with Feature Image & Form) */}
      <Suspense fallback={<div className="py-20 text-center text-sm text-gray-500">Loading form...</div>}>
        <ContactFormSection />
      </Suspense>

      {/* 4. Contact Strip Marquee (White Background) */}
      <ContactMarquee />
    </div>
  );
}
