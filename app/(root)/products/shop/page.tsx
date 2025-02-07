import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/Shared/ProductCard";
import ShopPageSideBar from "./(components)/ShopPageSideBar";
import { featureProducts } from "@/constant";
import Pagination from "./(components)/Pagination";
import { client } from "@/sanity/lib/client";
import { GET_ALL_PRODUCT } from "@/sanity/lib/query";
interface props {
  searchParams: Promise<{ [page: string]: number | undefined }>;
}

export default async function ProductListing({ searchParams }: props) {
  const pageNum = Number((await searchParams).page) || 1;
  const rowsPerPage = 8;
  const totalPages = Math.ceil(featureProducts.length / rowsPerPage);

  const indexOfLastProduct = pageNum * rowsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - rowsPerPage;

  const paginatedProducts = featureProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const products = await client.fetch(GET_ALL_PRODUCT);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <ShopPageSideBar />
        {/* Main Content */}
        <div className="w-full md:w-5/6">
          <div className="flex justify-between items-center mb-4">
            <Select defaultValue="popular">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {products.map((product: any, index: any) => (
              <ProductCard
                image={product.images[0].imageUrl}
                name={product.title}
                key={index}
                price={product.salePrice}
                rating={product.rating || 0}
                id={product._id}
              />
            ))}
          </div>
          <Pagination totalPages={totalPages} currentPage={pageNum} />
        </div>
      </div>
    </div>
  );
}
