import React, { Suspense } from "react";
import { ProductCatalog } from "@/components/products/ProductCatalog";

export default function ProductsPage() {
  return (
    <main className="w-full bg-white">
      <Suspense fallback={<div className="min-h-screen pt-24 text-center">Loading...</div>}>
        <ProductCatalog />
      </Suspense>
    </main>
  );
}

