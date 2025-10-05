// src/app/shop/page.tsx
"use client";

import { useState } from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import FilterBar from '@/components/FilterBar';

export default function ShopPage() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [selectedCompatibility, setSelectedCompatibility] = useState<string | null>(null);
  const [selectedPriceTier, setSelectedPriceTier] = useState<string | null>(null);
  const [selectedMinifig, setSelectedMinifig] = useState<boolean | null>(null);

  const filteredProducts = products.filter((product) => {
    // Theme filter
    const themeMatch = selectedTheme ? product.themeTags?.includes(selectedTheme) : true;
    
    // Emotion filter
    const emotionMatch = selectedEmotion ? product.emotionTags?.includes(selectedEmotion) : true;
    
    // Compatibility filter
    const compatibilityMatch = selectedCompatibility ? 
      product.compatibilityTags?.includes(selectedCompatibility) : true;
    
    // Price tier filter
    const priceTierMatch = selectedPriceTier ? 
      product.priceTier === selectedPriceTier : true;
    
    // Minifig filter - check if minifigTags array has any items
    let minifigMatch = true;
    if (selectedMinifig !== null) {
      if (selectedMinifig) {
        // Filter for products that HAVE minifigs (minifigTags array is not empty)
        minifigMatch = !!product.minifigTags && product.minifigTags.length > 0;
      } else {
        // Filter for products that DON'T have minifigs (minifigTags is empty or undefined)
        minifigMatch = !product.minifigTags || product.minifigTags.length === 0;
      }
    }

    return themeMatch && emotionMatch && compatibilityMatch && priceTierMatch && minifigMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 dark:from-slate-900 dark:to-red-950 py-16">
      <section className="max-w-6xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-6 text-slate-800 dark:text-white">Alternative Brick Collection</h1>
          <div className="w-24 h-2 bg-gradient-to-r from-red-600 to-red-700 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Quality building sets from trusted alternative brands. Same great building experience, better prices.
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar
          selectedTheme={selectedTheme}
          setSelectedTheme={setSelectedTheme}
          selectedEmotion={selectedEmotion}
          setSelectedEmotion={setSelectedEmotion}
          selectedCompatibility={selectedCompatibility}
          setSelectedCompatibility={setSelectedCompatibility}
          selectedPriceTier={selectedPriceTier}
          setSelectedPriceTier={setSelectedPriceTier}
          selectedMinifig={selectedMinifig}
          setSelectedMinifig={setSelectedMinifig}
        />

        {/* Results Count */}
        <div className="mb-8 text-slate-600 dark:text-slate-400 flex items-center gap-2">
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <p>{filteredProducts.length} set{filteredProducts.length !== 1 ? 's' : ''} found</p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} showTags={true} />
            ))}
          </div>
        ) : (
          <div className="text-center text-slate-600 dark:text-slate-300 mt-12 py-16 bg-white dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-lg mb-4 font-medium">No sets match your filters.</p>
            <p className="text-sm max-w-md mx-auto mb-6">
              {"I'm constantly adding new alternative brick sets to the collection. Try adjusting your filters or check back soon!"}
            </p>
            <button
              onClick={() => {
                setSelectedTheme(null);
                setSelectedEmotion(null);
                setSelectedCompatibility(null);
                setSelectedPriceTier(null);
                setSelectedMinifig(null);
              }}
              className="mt-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}