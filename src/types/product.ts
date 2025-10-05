// src/types/product.ts
export interface ProductVariant {
  color: string;
  affiliateUrl: string;
  images: string[];
  price?: number;
  originalPrice?: number;
}

export interface Product {
  id: string;
  title: string;
  productDescription?: string;
  longDescription?: string;
  originalPrice: number;
  salePrice: number;
  affiliateUrl: string;
  brand: string;
  category: string;
  tags?: string[];
  themeTags?: string[];
  emotionTags?: string[];
  compatibilityTags?: string[];
  minifigTags?: string[];
  priceTier?: 'budget' | 'midrange' | 'premium';
  images: string[];
  shipFrom?: string[];
  rating?: number;
  reviewsCount?: number;
  productHighlights?: string[];

  // ✅ Add this line
  variants?: ProductVariant[];
}
