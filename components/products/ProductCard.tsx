import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Product } from "./data";

interface ProductCardProps {
  product: Product;
  onEnquiry: (productName: string) => void;
}

export function ProductCard({ product, onEnquiry }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="flex flex-col group cursor-pointer h-full"
    >
      {/* Image Area (Flat, No rounded corners) */}
      <div className="relative aspect-square w-full bg-gray-100 overflow-hidden rounded-none mb-4">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Meta & Title */}
      <span className="text-[12px] font-bold tracking-wider text-[#1b64b3] mb-1">
        {product.category}
      </span>
      <h3 className="text-[16px] font-semibold text-[#011842] leading-tight mb-2 tracking-tight group-hover:text-brand-accent transition-colors">
        {product.name}
      </h3>

      {/* Technical Specs List */}
      <div className="border-t border-gray-200 pt-3 mt-3 mb-5">
        <div className="grid grid-cols-3 gap-4 text-[11px] leading-snug">
          <div>
            <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">Spec</span>
            <span className="text-[#011842] font-semibold line-clamp-3">{product.spec}</span>
          </div>
          <div>
            <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">Origin</span>
            <span className="text-[#011842] font-semibold line-clamp-3">{product.origin}</span>
          </div>
          <div>
            <span className="block text-[9px] font-extrabold uppercase tracking-wider text-gray-600 mb-1">Packing</span>
            <span className="text-[#011842] font-semibold line-clamp-3">{product.packing}</span>
          </div>
        </div>
      </div>

      {/* Request Enquiry Button */}
      <div className="mt-auto pt-2">
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onEnquiry(product.name);
          }}
          variant="primary"
          size="sm"
          className="w-full flex items-center justify-center text-[11px] h-9 rounded-full"
        >
          Request Enquiry
        </Button>
      </div>
    </Link>
  );
}
