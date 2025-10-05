// src/personalization/interactionTracker.ts

interface InteractionContext {
  productId?: string;
  color?: string;
  emotionTags?: string[];
  fabricTags?: string[];
  sleeveTags?: string[];
  affiliateUrl?: string;
  duration?: number;

  emotion?: string;
  fabric?: string;
  sleeve?: string;
  brand?: string;
  category?: string;
  price?: number;
  salePrice?: number;
  themeTags?: string[];           // ✅ add this
  compatibilityTags?: string[];  // ✅ add this
  // Add other product properties as needed
}

export function trackHoverTime(context: InteractionContext) {
  console.log('Hover time tracked:', context);
  // Future: send to analytics endpoint
}

export function trackUserAction(action: string, context: InteractionContext) {
  console.log(`User action: ${action}`, context);
  // Future: send to analytics endpoint
}

export function trackSaveAction(saved: boolean, context: InteractionContext) {
  console.log(`Save action: ${saved ? 'added' : 'removed'}`, context);
  // Future: send to analytics endpoint
}

export function trackInteraction(action: string, context: InteractionContext) {
  console.log(`Interaction: ${action}`, context);
  // Future: send to analytics endpoint
}

// Specific filter tracking functions
export function trackFilterSelection(filters: {
  emotion?: string;
  fabric?: string;
  sleeve?: string;
  brand?: string;
  category?: string;
  gender?: string;
  priceRange?: string;
  // Add other filter types as needed
}) {
  trackInteraction('filter_selected', filters);
  console.log('Filter selection:', filters);
}

// Enhanced product tracking with full context
export function trackProductInteraction(action: string, product: {
  id: string;
  emotionTags?: string[];
  fabricTags?: string[];
  sleeveTags?: string[];
  brand: string;
  category: string;
  gender: string;
  salePrice: number;
  originalPrice: number;
}, additionalContext?: {
  color?: string;
  affiliateUrl?: string;
  duration?: number;
}) {
  trackUserAction(action, {
    productId: product.id,
    emotionTags: product.emotionTags,
    fabricTags: product.fabricTags,
    sleeveTags: product.sleeveTags,
    brand: product.brand,
    category: product.category,
    price: product.salePrice,
    salePrice: product.salePrice,
    // originalPrice: product.originalPrice,
    ...additionalContext
  });
}