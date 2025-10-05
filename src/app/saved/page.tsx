'use client';

import { useSavedProductsStore } from '@/store/savedProductsStore';
import ProductCard from '@/components/ProductCard';

export default function SavedPage() {
  const { savedItems, clearSaved } = useSavedProductsStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Your Saved Products ({savedItems.length})
        </h1>
        {savedItems.length > 0 && (
          <button
            onClick={clearSaved}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
          >
            Clear All
          </button>
        )}
      </div>

      {savedItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            {"You haven't saved any products yet."}
          </p>
          <p className="text-slate-500 dark:text-slate-500 mt-2">
            {"Click \"Save to List\" on products to add them here."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}