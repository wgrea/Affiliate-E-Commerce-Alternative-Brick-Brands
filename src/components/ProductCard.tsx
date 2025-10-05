// src/components/ProductCard.tsx
'use client';

import React, { useState } from 'react';
import type { Product } from '@/types/product';
import { useSavedProductsStore } from '@/store/savedProductsStore';
import Image from "next/image";
import Link from 'next/link';
import {
  trackHoverTime,
  trackUserAction,
  trackSaveAction,
} from '@/personalization/interactionTracker';

interface ProductCardProps {
  product: Product;
  showTags?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, showTags = false }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [hoverStart, setHoverStart] = useState<number | null>(null);
  const { addItem, removeItem, isSaved } = useSavedProductsStore();
  
  // Get the first variant's first image or fallback
  const thumbnailImage = 
    product.images?.[0] || 
    product.variants?.[0]?.images?.[0] || 
    '/fallback.jpg';
  
  const saved = isSaved(product.id);

  // Track hover time
  const handleMouseEnter = () => setHoverStart(Date.now());
  const handleMouseLeave = () => {
    if (hoverStart) {
      const hoverDuration = Date.now() - hoverStart;
      trackHoverTime({
        productId: product.id,
        duration: hoverDuration,
        emotionTags: product.emotionTags,
        themeTags: product.themeTags,
        compatibilityTags: product.compatibilityTags,
      });
    }
    setHoverStart(null);
  };

  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsAdding(true);
    
    if (saved) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
    
    trackSaveAction(!saved, {
      productId: product.id,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
    
    setTimeout(() => setIsAdding(false), 800);
  };

  const handleBuyNowClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Use the first variant's affiliate URL or the product's affiliate URL
    const affiliateUrl = product.variants?.[0]?.affiliateUrl || product.affiliateUrl;
    
    trackUserAction('buy_click', {
      productId: product.id,
      affiliateUrl,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
  };

  const handleProductClick = () => {
    trackUserAction('card_click', {
      productId: product.id,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
  };

  return (
    <div 
      className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-200 dark:border-slate-700 group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link href={`/shop/${product.id}`} className="block" onClick={handleProductClick}>
        {thumbnailImage && (
          <div className="relative h-80 mb-6 rounded-lg overflow-hidden">
            <Image
              src={thumbnailImage}
              alt={product.title}
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
      
        <h3 className="font-bold text-lg mb-2 text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          {product.title}
        </h3>
      </Link>

      <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 line-clamp-2">
        {product.productDescription}
      </p>

      {/* Display tags if showTags is true */}
      {showTags && (
        <div className="mb-4">
          {/* Theme Tags */}
          {(product.themeTags && product.themeTags.length > 0) && (
            <div className="mb-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Theme: </span>
              {product.themeTags.map(tag => (
                <span key={tag} className="text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full mr-1">
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          {/* Emotion Tags */}
          {(product.emotionTags && product.emotionTags.length > 0) && (
            <div className="mb-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Feel: </span>
              {product.emotionTags.map(tag => (
                <span key={tag} className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full mr-1">
                  {tag}
                </span>
              ))}
            </div>
          )}
          
          {/* Compatibility Tags */}
          {product.compatibilityTags && product.compatibilityTags.length > 0 && (
            <div className="mb-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Compatible With: </span>
              {product.compatibilityTags.map(tag => (
                <span key={tag} className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-full mr-1">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-lg font-bold text-slate-800 dark:text-white">
            ${product.salePrice.toFixed(2)}
          </p>
          {product.originalPrice > product.salePrice && (
            <p className="text-sm line-through text-slate-500 dark:text-slate-400">
              ${product.originalPrice.toFixed(2)}
            </p>
          )}
        </div>
        
        <div className="flex items-center">
          <span className="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
            {product.brand}
          </span>
          
          {/* Minifig Tags */}
          {product.minifigTags?.includes('includes-minifigs') && (
            <span className="text-xs px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full ml-2">
              Includes Minifigs
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={toggleSave}
          disabled={isAdding}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            saved 
              ? 'bg-green-600 text-white' 
              : 'bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600'
          }`}
        >
          {isAdding ? '...' : saved ? '✓ Saved' : 'Save to List'}
        </button>

        <a
          href={product.variants?.[0]?.affiliateUrl || product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white text-center"
          onClick={handleBuyNowClick}
        >
          Buy Now
        </a>
      </div>
    </div>
  );
};

export default ProductCard;