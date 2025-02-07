import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Clock, CreditCard, Shield, Star, Truck } from "lucide-react";
import React from "react";
interface props {
  title: string;
  subtitle: string;
  price: number;
  salePrice: number;
}
const ProductDetailsAndCheckoutOptions = ({
  title,
  subtitle,
  price,
  salePrice,
}: props) => {
  return (
    <div className="max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
      </div>

      <div className="flex items-center space-x-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
        ))}
        <span className="text-sm text-gray-600">4.7 (20,871 reviews)</span>
      </div>

      <Separator />

      <div className="flex items-center justify-between">
        <div>
          <span className="text-3xl font-bold text-blue-600">${salePrice}</span>
          <span className="text-lg text-gray-500 line-through ml-2">
            {price}
          </span>
        </div>
        <Badge variant="destructive" className="text-lg py-1">
          15% OFF
        </Badge>
      </div>

      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-medium">Color</span>
          <Select defaultValue="space-gray">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Select color" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="space-gray">Space Gray</SelectItem>
              <SelectItem value="silver">Silver</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium">Storage</span>
          <Select defaultValue="256gb">
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Select storage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="256gb">256GB</SelectItem>
              <SelectItem value="512gb">512GB</SelectItem>
              <SelectItem value="1tb">1TB</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <Button variant="outline" size="icon">
          -
        </Button>
        <Input type="number" value="1" className="w-20 text-center" />
        <Button variant="outline" size="icon">
          +
        </Button>
      </div>

      <div className="flex space-x-4">
        <Button className="flex-1 h-12">Add to Cart</Button>
        <Button variant="secondary" className="flex-1 h-12">
          Buy Now
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <Truck className="w-5 h-5 text-blue-600" />
          <span>Free Shipping</span>
        </div>
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-blue-600" />
          <span>2 Year Warranty</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-blue-600" />
          <span>30-Day Return</span>
        </div>
        <div className="flex items-center space-x-2">
          <CreditCard className="w-5 h-5 text-blue-600" />
          <span>Secure Payment</span>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsAndCheckoutOptions;
