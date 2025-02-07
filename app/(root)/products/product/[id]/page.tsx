import RelatedProducts from "./(components)/RelatedProducts";
import ProductImages from "./(components)/ProductImages";
import InfoTabs from "./(components)/InfoTabs";
import ProductDetailsAndCheckoutOptions from "./(components)/ProductDetailsAndCheckoutOptions";
import { client } from "@/sanity/lib/client";
import { GET_PRODUCT_DETAILS_BY_ID } from "@/sanity/lib/query";
import { Product } from "@/sanity/types";

const ProductDetails = async ({
  params,
}: {
  params: Promise<{ [id: string]: string | undefined }>;
}) => {
  const productId = (await params).id;
  const ProductDetails: Product = await client.fetch(
    GET_PRODUCT_DETAILS_BY_ID,
    {
      id: productId,
    }
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="container mx-auto mt-8 px-4">
        <div className="flex flex-col md:flex-row items-center gap-2">
          {/* Product Images */}
          <ProductImages images={ProductDetails.images as any} />

          {/* Product Details */}
          <ProductDetailsAndCheckoutOptions
            title={ProductDetails.title as string}
            subtitle={ProductDetails.subtitle as string}
            price={ProductDetails.price as number}
            salePrice={ProductDetails.salePrice as number}
          />
        </div>

        {/* Tabs */}
        <InfoTabs
          description={ProductDetails.description as string}
          specifications={ProductDetails.specifications as string}
          ratings={ProductDetails.ratings as any}
        />

        {/* Related Products */}
        <RelatedProducts />
      </main>

      {/* Footer */}
    </div>
  );
};
export default ProductDetails;
