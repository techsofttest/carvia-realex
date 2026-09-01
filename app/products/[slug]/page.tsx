import React from "react";
import { notFound } from "next/navigation";
import { products } from "@/components/products/data";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { getProductExtraInfo } from "@/components/product-detailed/extra-info";
import { ProductBreadcrumb } from "@/components/product-detailed/ProductBreadcrumb";
import { ProductGallery } from "@/components/product-detailed/ProductGallery";
import { ProductSpecs } from "@/components/product-detailed/ProductSpecs";
import { ProductFaqAccordion } from "@/components/product-detailed/ProductFaqAccordion";
import { ProductMainCta } from "@/components/product-detailed/ProductMainCta";
import { RelatedProducts } from "@/components/product-detailed/RelatedProducts";
import { ProductStickyCta } from "@/components/product-detailed/ProductStickyCta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);

  if (!product) {
    notFound();
  }

  const { description, faqs } = getProductExtraInfo(product);

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category) return -1;
      if (a.category !== product.category && b.category === product.category) return 1;
      return 0;
    })
    .slice(0, 4);

  return (
    <main className="w-full min-h-screen bg-white pt-24 lg:pt-24">
      <div className="max-w-7xl mx-auto px-10 lg:px-20">
        {/* Breadcrumb */}
        <ProductBreadcrumb category={product.category} name={product.name} />

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-16">
          {/* Left Column: Product Image */}
          <ProductGallery img={product.img} images={product.images} name={product.name} />

          {/* Right Column: Product Information */}
          <div className="flex flex-col h-full justify-between">
            <div>
              {/* Category Tag */}
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1b64b3] mb-3">
                {product.category}
              </span>

              {/* Product Title */}
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                {product.name}
              </h1>

              {/* Detailed Description */}
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                {description}
              </p>

              {/* Specifications Table */}
              <ProductSpecs spec={product.spec} origin={product.origin} packing={product.packing} />

              {/* FAQ Accordion */}
              <ProductFaqAccordion faqs={faqs} />

              {/* Main CTA */}
              <ProductMainCta productName={product.name} productId={product.id} />
            </div>
          </div>
        </div>

        {/* Other Products Section */}
        <RelatedProducts relatedProducts={relatedProducts} />
      </div>

      {/* Why Choose Us component embedded under product suggestion */}
      <div className="border-t border-gray-200">
        <WhyChooseUs />
      </div>

      {/* Sticky viewport CTA button */}
      <ProductStickyCta productName={product.name} productId={product.id} />
    </main>
  );
}
