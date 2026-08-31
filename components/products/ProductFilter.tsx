import React from "react";
import { categories } from "./data";

interface ProductFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
}

export function ProductFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
}: ProductFilterProps) {
  return (
    <div className="lg:col-span-1 space-y-8 sticky top-24">
      {/* Search Input */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#011842] mb-3">
          Search Catalog
        </label>
        <div className="relative flex items-center">
          <svg
            className="absolute left-4 w-5 h-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="e.g. Basmati, Shrimp..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-11 pl-11 pr-4 text-sm border border-gray-300 placeholder-gray-500 focus:border-[#011842] focus:outline-none rounded-full text-[#011842]"
          />
        </div>
      </div>

      {/* Categories list */}
      <div>
        <label className="block text-s font-bold tracking-wider text-[#011842] mb-3">
          Categories
        </label>
        <ul className="flex flex-wrap lg:flex-col gap-1">
          {categories.map((cat) => (
            <li key={cat} className="w-full border-b border-gray-200 last:border-b-0 pb-1">
              <button
                onClick={() => onCategorySelect(cat)}
                className={`w-full text-left py-2 px-3 text-sm font-semibold tracking-wide transition-all rounded-[4px] cursor-pointer ${selectedCategory === cat
                  ? "text-[#011842] bg-gray-100 font-extrabold"
                  : "text-gray-900 hover:text-[#011842] hover:bg-gray-100"
                  }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
