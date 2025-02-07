"use client";

import Image from "next/image";
import React, { useState } from "react";

interface props {
  images: {
    _key: string;
    imageUrl: string;
  }[];
}

const ProductImages = ({ images }: props) => {
  const [mainImage, setMainImage] = useState(images[0].imageUrl);

  return (
    <div className="flex-1">
      {/* Fixed aspect ratio container for main image */}
      <div className="relative aspect-[3/2] w-full max-w-2xl mx-auto mb-4">
        <Image
          src={mainImage}
          alt="Product image"
          fill
          sizes="(max-width: 768px) 100vw, 42rem"
          priority
          className="object-contain rounded-lg"
        />
      </div>

      {/* Fixed width container with proper scroll handling */}
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2 snap-x">
          {images.map(({ _key, imageUrl: img }, i) => (
            <div
              key={_key}
              className="relative flex-shrink-0 w-[100px] aspect-square snap-start"
            >
              <Image
                src={img}
                alt={`Thumbnail ${i + 1}`}
                fill
                sizes="100px"
                className={`rounded-lg cursor-pointer object-cover hover:ring-2 hover:ring-primary transition-all
                  ${mainImage === img ? "ring-2 ring-primary" : ""}`}
                onClick={() => setMainImage(img)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductImages;
