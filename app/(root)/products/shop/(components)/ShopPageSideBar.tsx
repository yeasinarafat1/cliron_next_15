"use client";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { brands, categories } from "@/constant";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const ShopPageSideBar = () => {
  const [priceRange, setPriceRange] = useState([0, 1000]);

  return (
    <div className="w-full md:w-1/6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-2">CATEGORY</h2>
        <div className="space-y-2">
          {categories.map((category, index) => (
            <div key={index} className="flex items-center">
              <Checkbox id={`category-${index}`} />
              <label htmlFor={`category-${index}`} className="ml-2 text-sm">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-2">PRICE RANGE</h2>
        <Slider
          defaultValue={[0, 1000]}
          max={1000}
          step={1}
          onValueChange={setPriceRange}
        />
        <div className="flex justify-between mt-2">
          <Input type="number" value={priceRange[0]} className="w-20" />
          <Input type="number" value={priceRange[1]} className="w-20" />
        </div>
      </div>
      {/* <div>
        <h2 className="text-lg font-semibold mb-2">POPULAR BRANDS</h2>
        <div className="space-y-2">
          {brands.map((brand, index) => (
            <div key={index} className="flex items-center">
              <Checkbox id={`brand-${index}`} />
              <label htmlFor={`brand-${index}`} className="ml-2 text-sm">
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div> */}
      <Button className="w-full text-white bg-secondary hover:bg-orange-500">
        Filter
      </Button>
    </div>
  );
};

export default ShopPageSideBar;
