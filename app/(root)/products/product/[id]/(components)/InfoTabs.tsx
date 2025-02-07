import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star } from "lucide-react";
import React from "react";
import markdownit from "markdown-it";

const md = markdownit({
  html: true,
  linkify: true,
  typographer: true,
});

interface props {
  description: string;
  specifications: string;
  ratings: {
    rating: number;
    reviewer: string;
    _key: string;
  }[];
}

const InfoTabs = ({ description, specifications, ratings }: props) => {
  const parsedContent = md.render(specifications || "");

  return (
    <div className="mt-12">
      <Tabs defaultValue="description">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="specification">Specification</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Product Description</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {description}
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="specification" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">
                Technical Specifications
              </h2>
              {parsedContent ? (
                <div
                  className="prose dark:prose-invert prose-slate max-w-none
                    prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-gray-100
                    prose-p:text-gray-700 dark:prose-p:text-gray-300
                    prose-li:text-gray-700 dark:prose-li:text-gray-300
                    prose-strong:text-gray-900 dark:prose-strong:text-gray-100
                    prose-code:text-gray-900 dark:prose-code:text-gray-100
                    prose-code:bg-gray-100 dark:prose-code:bg-gray-800
                    prose-code:rounded prose-code:px-1 prose-code:py-0.5
                    prose-a:text-primary hover:prose-a:text-primary/80
                    prose-img:rounded-lg"
                  dangerouslySetInnerHTML={{ __html: parsedContent }}
                />
              ) : (
                <p className="text-gray-700 dark:text-gray-300">
                  No details provided
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {ratings ? (
                  ratings.map((review) => (
                    <div
                      key={review._key}
                      className="border-b border-gray-200 dark:border-gray-800 pb-4"
                    >
                      <div className="flex items-center mb-2">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className="w-4 h-4 text-yellow-400 fill-current"
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                          {review.reviewer}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">
                        Great product! Exactly what I was looking for.
                      </p>
                    </div>
                  ))
                ) : (
                  <div>No review found</div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InfoTabs;
