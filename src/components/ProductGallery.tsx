// src/components/ProductGallery.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (images.length === 0) {
    return (
      <div className="relative h-[500px] w-full bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-gray-500">No image available</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image - Tall rectangle */}
      <div className="relative h-[500px] w-full rounded-lg overflow-hidden">
        <Image
          src={images[selectedImage]}
          alt={`${productName} - Image ${selectedImage + 1}`}
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Thumbnail Gallery - Match the aspect ratio of the main image */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto py-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 relative h-24 w-16 rounded-md overflow-hidden border-2 transition-all ${
                selectedImage === index
                  ? 'border-blue-500 shadow-md'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Image
                src={image}
                alt={`${productName} - Thumbnail ${index + 1}`}
                fill
                className="object-contain" /* Changed to contain to show full image */
                sizes="64px" /* Optimize for performance */ 
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;