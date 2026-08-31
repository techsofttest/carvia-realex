"use client";

import React, { use, useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, Product } from "@/components/products/data";
import { ProductCard } from "@/components/products/ProductCard";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getProductExtraInfo(product: Product) {
  const descriptions: Record<string, string> = {
    "basmati-rice": "Our Premium Basmati Rice is sourced from the fertile foothills of the Himalayas. Aged for 2 years to mature its exquisite aroma and extra-long grain elongation, it meets strict international export standards. It cooks dry and separate, making it perfect for premium cuisines worldwide.",
    "wheat-sharbati": "Grown in the mineral-rich soils of Madhya Pradesh, Sharbati wheat is known as the golden grain. It has a higher gluten content and natural sweetness, making it the most preferred choice for soft, premium flatbreads (chapatis) and bakery goods.",
    "red-onions": "Fresh, well-cured Indian Red Onions directly from Nasik, Maharashtra—the onion hub of India. Known for their pungent flavor, crispy texture, and excellent shelf life, they are sorted, graded, and packed in ventilated mesh bags for safe long-distance transit.",
    "spices-turmeric": "Premium double-polished Turmeric and dried red Chilli sourced from the core farming clusters of Andhra Pradesh and Kerala. Processed under hygienic conditions to maintain high curcumin index and natural capsicum oil levels, compliant with food safety standards.",
    "tiger-shrimp": "Sourced from sustainable coastal aquaculture farms in West Bengal and Andhra Pradesh. Our Black Tiger Shrimps are block-frozen or IQF within hours of harvest to preserve their natural sweetness, firm texture, and premium quality.",
    "ribbon-fish": "Freshly caught whole-round Ribbon Fish from the pristine coastal waters of Gujarat. Block frozen on-shore to maintain freshness, texture, and taste. A highly demanded species in East Asian culinary markets.",
    "squid-tubes": "First-class cleaned, skinless squid tubes harvested from the clean waters of the Indian Ocean. Processed chemical-free and individually quick frozen (IQF) to maintain premium tenderness and culinary quality.",
    "wooden-handicrafts": "Exquisitely hand-carved decorative wooden items made of premium seasoned rosewood, teakwood, and mango wood by traditional artisans. Each piece undergoes moisture treatment and strict quality control.",
    "brass-decor": "Traditional brass artifacts and tableware crafted by master artisans in Moradabad, India (the Brass City). Polished to a brilliant finish and lacquer-coated for long-lasting luster and tarnish resistance.",
    "bamboo-kitchen": "100% natural, biodegradable bamboo products including eco-friendly kitchenware, cups, and storage baskets. Ethically sourced from North-East India, promoting sustainable living and rural livelihoods.",
    "coco-peat": "High-grade organic coco peat blocks produced from washed coconut husks. Low electrical conductivity (EC < 0.5 mS/cm) and balanced pH make it an exceptional soil conditioner and soil-less growing medium.",
    "coir-fiber": "Premium natural golden brown coir fiber extracted from mature coconut husks. High tensile strength, moisture-resistant, and 100% biodegradable—ideal for manufacturing mats, mattresses, and erosion-control geotextiles.",
    "activated-carbon": "High-activity granular activated carbon manufactured from select coconut shells. Known for its superior hardness and highly developed micro-porosity, making it excellent for water and air purification filters.",
    "cotton-garments": "Ethically manufactured organic cotton garments made of 100% combed organic cotton. Certified skin-friendly, customizable in various weights (GSM), colors, and modern stitch designs.",
    "promo-tshirts": "High-durability promotional and corporate crewneck and polo T-shirts. Constructed with premium blended cotton/polyester yarns for long-lasting wear, suitable for printing, embroidery, and custom branding."
  };

  const defaultDescription = `Our premium ${product.name} is selected from the finest export-grade resources in India, adhering strictly to global quality assurance and certified standards. Packaged in customized export packaging to guarantee maximum freshness, durability, and safety during sea transit.`;

  const description = descriptions[product.id] || defaultDescription;

  const faqs = [
    {
      q: "What certifications are available for this product?",
      a: "All our export consignments come with standard international quality testing certificates, phytosanitary certificates, and country-of-origin documentation as required by the destination port."
    },
    {
      q: "What is the Minimum Order Quantity (MOQ)?",
      a: "The standard MOQ depends on the shipping container constraints, typically starting from a 20-foot Full Container Load (FCL). Contact our sales desk for customized LCL options."
    },
    {
      q: "How are shipping and delivery handled?",
      a: "We offer flexible shipping terms including FOB, CFR, and CIF. Our logistics team coordinates sea freight and customs clearance at the Indian ports to ensure timely delivery."
    }
  ];

  return { description, faqs };
}

export default function ProductDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const product = products.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  const { description, faqs } = getProductExtraInfo(product);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showStickyCta, setShowStickyCta] = useState(true);
  const mainCtaRef = useRef<HTMLDivElement>(null);

  // Set up intersection observer to hide sticky CTA when main FAQ button is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyCta(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    const currentRef = mainCtaRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // Get up to 4 other products, prioritizing the same category
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category) return -1;
      if (a.category !== product.category && b.category === product.category) return 1;
      return 0;
    })
    .slice(0, 4);

  return (
    <main className="w-full min-h-screen bg-white pt-24 lg:pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-gray-500 mb-8 uppercase tracking-wider">
          <Link href="/" className="hover:text-[#011842] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#011842] transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-gray-400">{product.category}</span>
          <span>/</span>
          <span className="text-[#011842] font-bold">{product.name}</span>
        </nav>

        {/* Classic Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">

          {/* Left Column: Product Image (No back button) */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="relative aspect-square w-full bg-gray-50 overflow-hidden border border-gray-200">
              <Image
                src={product.img}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Product Information */}
          <div className="flex flex-col h-full justify-between">
            <div>
              {/* Category Tag */}
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b64b3] mb-3">
                {product.category}
              </span>

              {/* Product Title */}
              <h1 className="text-3xl lg:text-4xl font-extrabold text-[#011842] tracking-tight leading-tight mb-4">
                {product.name}
              </h1>

              {/* Detailed Description */}
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                {description}
              </p>

              {/* Specifications Table */}
              <div className="border-t border-gray-200 pt-4">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#011842] mb-3">
                  Technical Specifications
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-gray-200 pb-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <svg className="w-4 h-4 text-[#1b64b3]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Spec
                    </span>
                    <p className="text-sm text-[#011842] font-semibold">{product.spec}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <svg className="w-4 h-4 text-[#1b64b3]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Origin
                    </span>
                    <p className="text-sm text-[#011842] font-semibold">{product.origin}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <svg className="w-4 h-4 text-[#1b64b3]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      Packing
                    </span>
                    <p className="text-sm text-[#011842] font-semibold">{product.packing}</p>
                  </div>
                </div>
              </div>

              {/* FAQ Accordion below Technical Specifications */}
              <div className="pt-5 mt-5">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#011842] mb-3">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-2">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-[4px] overflow-hidden">
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                        className="w-full flex items-center justify-between p-3 text-left font-bold text-[#011842] text-xs uppercase tracking-wider bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <svg
                          className={`w-4 h-4 text-[#1b64b3] transform transition-transform duration-200 ${openFaqIndex === idx ? "rotate-180" : ""
                            }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {openFaqIndex === idx && (
                        <div className="p-3 bg-white text-xs text-gray-700 leading-relaxed border-t border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA under FAQ Accordion */}
              <div ref={mainCtaRef} className="mt-5 pt-4 border-t border-gray-200">
                <Link
                  href={`/#contact?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center justify-center bg-brand-accent text-white hover:bg-[#011842] px-8 h-12 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 gap-3 w-full shadow-lg group"
                >
                  Start Export Enquiry
                  <svg className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>

            </div>
          </div>

        </div>

        {/* Other Products Section */}
        <div className="border-t border-gray-200 pt-16 mb-20">
          <h2 className="text-xl font-bold text-[#011842] uppercase tracking-wider mb-8">
            Other Premium Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onEnquiry={(productName) => {
                  window.location.href = `/#contact?product=${encodeURIComponent(productName)}`;
                }}
              />
            ))}
          </div>
        </div>

        {/* Why Choose Us component embedded under product suggestion */}
        <div className="border-t border-gray-200 pt-8">
          <WhyChooseUs />
        </div>

      </div>

      {/* Sticky viewport CTA button (hides when bottom FAQ CTA is in view) */}
      {showStickyCta && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur border border-gray-200/80 py-3 px-6 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.15)] z-40 flex items-center gap-6 animate-in slide-in-from-bottom duration-300 max-w-[90vw] md:max-w-xl">
          <div className="hidden sm:block text-left text-md">
            <span className="text-gray-800 font-medium block leading-tight">Looking to import</span>
            <strong className="text-[#1b64b3] font-semibold block leading-tight">{product.name}?</strong>
          </div>
          <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>
          <Link
            href={`/#contact?product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center justify-center bg-brand-accent hover:bg-brand-mid text-white px-6 h-10 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 gap-2 shadow hover:scale-105 whitespace-nowrap"
          >
            Inquire Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      )}
    </main>
  );
}
