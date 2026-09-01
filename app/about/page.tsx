import React from "react";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutStory } from "@/components/about/AboutStory";
import { AboutValues } from "@/components/about/AboutValues";
import { AboutCertifications } from "@/components/about/AboutCertifications";
import { AboutCTA } from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full font-sans antialiased text-[#011842] bg-white">
      <AboutHero />
      <AboutStory />
      <AboutValues />
      <AboutCertifications />
      {/* <AboutCTA /> */}
    </div>
  );
}
