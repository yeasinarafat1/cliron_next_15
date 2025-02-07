import ProductCard from "@/components/Shared/ProductCard";

import { featureProducts } from "@/constant";

import React from "react";

const RelatedProducts = () => {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Related Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-5 gap-1">
        {featureProducts.slice(1, 6).map((item, index) => {
          return (
            <ProductCard
              key={index}
              name={item.name}
              image={item.image}
              price={item.price}
              rating={item.rating}
              id="1344354556"
            />
          );
        })}
      </div>
    </div>
  );
};

export default RelatedProducts;
