//src/components/ProductDetailClient.tsx
'use client';

import { useState, useEffect } from 'react';
import ProductGallery from '@/components/ProductGallery';
import type { Product, ProductVariant } from '@/types/product';
import { useSavedProductsStore } from '@/store/savedProductsStore';
import {
  trackHoverTime,
  trackUserAction,
  trackSaveAction,
} from '@/personalization/interactionTracker';
import ProductCard from '@/components/ProductCard';

interface Props {
  product: Product;
  products: Product[];
}

export default function ProductDetailClient({ product, products }: Props) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hoverStart, setHoverStart] = useState<number | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addItem, removeItem, isSaved } = useSavedProductsStore();

  // Ensure variant is set after mount
  useEffect(() => {
    if (product.variants?.length) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  // Calculate related products based on shared tags
  useEffect(() => {
    if (!product || !products) return;
    
    // Handle potentially undefined tags
    const productThemeTags = product.themeTags || [];
    const productEmotionTags = product.emotionTags || [];
    const productCompatibilityTags = product.compatibilityTags || [];
    
    const related = products.filter(p => 
      p.id !== product.id && ( // Exclude current product
        (p.themeTags || []).some(tag => productThemeTags.includes(tag)) ||
        (p.emotionTags || []).some(tag => productEmotionTags.includes(tag)) ||
        (p.compatibilityTags || []).some(tag => productCompatibilityTags.includes(tag))
      )
    );
    
    // Limit to 4 products for better UX
    setRelatedProducts(related.slice(0, 4));
  }, [product, products]);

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

  if (!product) return <div className="p-8 text-red-600">Product not found.</div>;

  // Calculate prices based on selected variant
  const variantPrice = selectedVariant?.price || product.salePrice;
  const variantOriginalPrice = selectedVariant?.originalPrice || product.originalPrice;
  const hasDiscount = variantOriginalPrice > variantPrice;
  
  // Get images for the selected variant or fall back to product images
  const gallery: string[] =
    selectedVariant?.images?.length
      ? selectedVariant.images
      : product.images?.length
      ? product.images
      : ['/placeholder.jpg'];

  const affiliateUrl = selectedVariant?.affiliateUrl || product.affiliateUrl || '';
  const isProductSaved = isSaved(product.id);

  const handleSaveToList = async () => {
    setIsSaving(true);
    
    if (isProductSaved) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
    
    trackSaveAction(!isProductSaved, {
      productId: product.id,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
    
    setTimeout(() => setIsSaving(false), 800);
  };

  const handleBuyNow = () => {
    trackUserAction('buy_click', {
      productId: product.id,
      color: selectedVariant?.color,
      affiliateUrl,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
    
    // Redirect to affiliate URL
    window.open(affiliateUrl, '_blank', 'noopener,noreferrer');
  };

  const handleVariantSelect = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    trackUserAction('variant_select', {
      productId: product.id,
      color: variant.color,
      emotionTags: product.emotionTags,
      themeTags: product.themeTags,
      compatibilityTags: product.compatibilityTags,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Gallery - Will update when variant changes */}
        <div>
          <ProductGallery images={gallery} productName={product.title} />
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-slate-800 dark:text-white">
              {product.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              by {product.brand}
            </p>
          </div>

          {/* Pricing */}
          <div className="border-b border-slate-200 dark:border-slate-700 pb-4">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-bold text-slate-800 dark:text-white">
                ${variantPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-lg line-through text-slate-500 dark:text-slate-400">
                  ${variantOriginalPrice.toFixed(2)}
                </span>
              )}
              {hasDiscount && (
                <span className="text-sm font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                  Save ${(variantOriginalPrice - variantPrice).toFixed(2)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
              In Stock • Free Shipping over $50
            </div>
          </div>

          <div>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              {product.productDescription}
            </p>
            {product.longDescription && (
              <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm">
                {product.longDescription}
              </p>
            )}
          </div>

          {/* Tags Section */}
          <div className="space-y-3">
            {/* Theme Tags */}
            {product.themeTags && product.themeTags.length > 0 && (
              <div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Theme: </span>
                {product.themeTags.map(tag => (
                  <span key={tag} className="text-sm bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full mr-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            {/* Emotion Tags */}
            {product.emotionTags && product.emotionTags.length > 0 && (
              <div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Feel: </span>
                {product.emotionTags.map(tag => (
                  <span key={tag} className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full mr-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            {/* Compatibility Tags */}
            {product.compatibilityTags && product.compatibilityTags.length > 0 && (
              <div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Compatible With: </span>
                {product.compatibilityTags.map(tag => (
                  <span key={tag} className="text-sm bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-full mr-1">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            
            {/* Minifig Tags */}
            {product.minifigTags?.includes('includes-minifigs') && (
              <div>
                <span className="text-sm px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                  Includes Minifigs
                </span>
              </div>
            )}
          </div>

          {/* Color Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div>
              <label className="block font-medium mb-3 text-slate-800 dark:text-white">
                Color: <span className="font-normal text-slate-600 dark:text-slate-400">
                  {selectedVariant?.color}
                </span>
              </label>
              <div className="flex gap-2 flex-wrap">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant?.color === variant.color;
                  const variantHasDiscount = variant.originalPrice && variant.originalPrice > (variant.price || product.salePrice);
                  
                  return (
                    <button
                      key={variant.color}
                      onClick={() => handleVariantSelect(variant)}
                      className={`flex flex-col items-center p-2 rounded-lg border-2 transition-all ${
                        isSelected 
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-slate-200 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500'
                      }`}
                    >
                      {/* Color thumbnail */}
                      <div className="relative mb-1">
                        <img
                          src={variant.images?.[0] ?? '/placeholder.jpg'}
                          alt={variant.color}
                          className="w-16 h-20 object-cover rounded"
                        />
                        {variantHasDiscount && (
                          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                            %
                          </div>
                        )}
                      </div>
                      
                      {/* Color name */}
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {variant.color}
                      </span>
                      
                      {/* Price difference if applicable */}
                      {variant.price && variant.price !== product.salePrice && (
                        <div className="text-xs mt-1">
                          {variant.price > product.salePrice ? (
                            <span className="text-red-600">+${(variant.price - product.salePrice).toFixed(2)}</span>
                          ) : (
                            <span className="text-green-600">-${(product.salePrice - variant.price).toFixed(2)}</span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            {/* Save to List Button */}
            <button
              onClick={handleSaveToList}
              disabled={isSaving}
              className={`w-full px-8 py-4 rounded-lg text-lg font-semibold transition-all ${
                isProductSaved
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600'
              }`}
            >
              {isSaving ? '...' : isProductSaved ? '✓ Saved to List' : 'Save to List'}
            </button>

            {/* Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="w-full px-8 py-4 rounded-lg text-lg font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
            >
              Buy Now on {product.brand}
            </button>

            <p className="text-sm text-slate-500 text-center">
              {"You'll be redirected to {product.brand}'s website to complete your purchase"}
            </p>
          </div>

          {/* Trust Signals */}
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Secure checkout on {product.brand}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Customer support
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Fast shipping
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                Return policy
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-slate-200 dark:border-slate-700 pt-8">
          <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard 
                key={relatedProduct.id} 
                product={relatedProduct}
                showTags={true}
              />
            ))}
          </div>
          
          {/* Optional: Show why these products were recommended */}
          <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            <p>Recommended based on shared characteristics:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(product.themeTags || []).map(tag => (
                <span key={tag} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded-full text-xs">
                  {tag}
                </span>
              ))}
              {(product.emotionTags || []).map(tag => (
                <span key={tag} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-xs">
                  {tag}
                </span>
              ))}
              {(product.compatibilityTags || []).map(tag => (
                <span key={tag} className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}