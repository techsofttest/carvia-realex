"use client";

import React from "react";
import { Header } from "@/components/global/Header";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { Products } from "@/components/home/Products";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
// import { Partners } from "@/components/home/Partners";
import { Footer } from "@/components/global/Footer";

export default function Home() {
  return (
    <div className="flex flex-col w-full font-sans antialiased text-[#031E3C] bg-white">
      {/* Earth background overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "url('/earth.png')",
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      />
      <main className="relative z-10">
        <Hero />
        <Stats />
        <About />
        <Process />
        <Products />
        <WhyChooseUs />
        <Testimonials />
        {/* <Partners /> */}
      </main>
    </div>
  );
}