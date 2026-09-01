"use client";

import React, { use } from "react";
import Link from "next/link";
import { products, Product } from "@/components/products/data";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryBreadcrumb } from "@/components/enquiry/EnquiryBreadcrumb";
import { EnquiryProductCard } from "@/components/enquiry/EnquiryProductCard";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductEnquiryPage({ params }: PageProps) {
  const { slug } = use(params);

  // Find product by slug or default to basmati-rice
  const product: Product =
    products.find((p) => p.id === slug) || products[0];

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 4);

  return (
    <div className="w-full min-h-screen bg-white pt-24 lg:pt-24 pb-16 text-[#011842]">
      <div className="max-w-7xl mx-auto px-8 md:px-14 lg:px-24">

        <EnquiryBreadcrumb product={product} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 items-start mb-10">
          <EnquiryProductCard product={product} />
          <EnquiryForm product={product} />
        </div>

        <div className="border-t border-gray-200 pt-16 mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1b64b3] block mb-1">
                Complementary Lines
              </span>
              <h3 className="text-2xl font-bold text-[#011842]">
                Explore Related Export Goods
              </h3>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-[#1b64b3] hover:underline"
            >
              View Full Product Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
