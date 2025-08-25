import { useState } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProductCard from "@/components/product/product-card";
import ProductFilters from "@/components/product/product-filters";
import CartSidebar from "@/components/cart/cart-sidebar";
import QuickViewModal from "@/components/modals/quick-view-modal";
import CheckoutModal from "@/components/modals/checkout-modal";
import { useQuery } from "@tanstack/react-query";
import { Product, Category } from "@shared/schema";
import { FilterOptions } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: "All Categories",
    priceRange: "All Prices",
    rating: "All Ratings",
    search: "",
  });
  const [sortBy, setSortBy] = useState("Popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products", filters.category !== "All Categories" ? filters.category : "", filters.search],
  });

  const filteredAndSortedProducts = products
    .filter((product) => {
      // Price filter
      if (filters.priceRange !== "All Prices") {
        const price = parseFloat(product.price);
        switch (filters.priceRange) {
          case "Under $25":
            if (price >= 25) return false;
            break;
          case "$25 - $100":
            if (price < 25 || price > 100) return false;
            break;
          case "Over $100":
            if (price <= 100) return false;
            break;
        }
      }

      // Rating filter
      if (filters.rating !== "All Ratings") {
        const rating = parseFloat(product.rating);
        switch (filters.rating) {
          case "4+ Stars":
            if (rating < 4) return false;
            break;
          case "3+ Stars":
            if (rating < 3) return false;
            break;
        }
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "Price: Low to High":
          return parseFloat(a.price) - parseFloat(b.price);
        case "Price: High to Low":
          return parseFloat(b.price) - parseFloat(a.price);
        case "Newest First":
          return a.isNew ? -1 : b.isNew ? 1 : 0;
        case "Customer Rating":
          return parseFloat(b.rating) - parseFloat(a.rating);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onCartToggle={() => setIsCartOpen(!isCartOpen)} />
      
      {/* Hero Section */}
      <section className="hero-gradient text-white py-12 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="text-4xl lg:text-6xl font-bold mb-4" data-testid="hero-title">
                Summer Sale Collection
              </h1>
              <p className="text-xl mb-6" data-testid="hero-description">
                Discover amazing deals on premium products. Up to 70% off on selected items.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button size="lg" className="btn-ecommerce-accent text-ecommerce-secondary" data-testid="button-shop-now">
                  Shop Now
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ecommerce-primary" data-testid="button-view-catalog">
                  View Catalog
                </Button>
              </div>
            </div>
            <div className="lg:w-1/2 text-center">
              <img 
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500" 
                alt="Summer Sale Banner" 
                className="w-full max-w-md mx-auto rounded-lg shadow-2xl"
                data-testid="img-hero-banner"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Access */}
      <section className="py-8 mb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categoriesLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <Skeleton className="h-12 w-12 mx-auto mb-3 rounded-full" />
                    <Skeleton className="h-4 w-20 mx-auto" />
                  </CardContent>
                </Card>
              ))
            ) : (
              categories.map((category) => (
                <Card key={category.id} className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer" data-testid={`card-category-${category.id}`}>
                  <CardContent className="p-6 text-center">
                    <i className={`${category.icon} text-4xl text-ecommerce-primary mb-3 block`}></i>
                    <h6 className="font-semibold text-ecommerce-secondary" data-testid={`text-category-${category.id}`}>
                      {category.name}
                    </h6>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Product Filters */}
      <ProductFilters
        filters={filters}
        onFiltersChange={setFilters}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        productCount={filteredAndSortedProducts.length}
      />

      {/* Product Catalog */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {productsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="border-0 shadow-sm">
                  <Skeleton className="h-48 w-full rounded-t-lg" />
                  <CardContent className="p-4">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-2" />
                    <Skeleton className="h-6 w-1/3 mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === "grid" 
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                : "grid-cols-1"
            }`}>
              {filteredAndSortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                  onQuickView={() => setQuickViewProduct(product)}
                />
              ))}
            </div>
          )}

          {!productsLoading && filteredAndSortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-ecommerce-muted mb-4" data-testid="text-no-products">
                No products found matching your criteria.
              </p>
              <Button 
                onClick={() => setFilters({
                  category: "All Categories",
                  priceRange: "All Prices", 
                  rating: "All Ratings",
                  search: "",
                })}
                data-testid="button-clear-filters"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />
      
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
