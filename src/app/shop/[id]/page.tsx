// src/app/shop/[id]/page.tsx
import { products } from '@/data/products';
import ProductDetailClient from '@/components/ProductDetailClient';

export default async function ShopPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) return <div>Product not found</div>;

  return <ProductDetailClient product={product} products={products} />;
}

// ✅ Static site generation still works fine
export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}
