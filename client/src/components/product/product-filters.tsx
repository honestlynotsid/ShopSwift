import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterOptions } from "@/lib/types";
import { Grid, List } from "lucide-react";

interface ProductFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  productCount: number;
}

export default function ProductFilters({
  filters,
  onFiltersChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  productCount,
}: ProductFiltersProps) {
  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  return (
    <section className="py-4 border-b bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={filters.category}
              onValueChange={(value) => handleFilterChange("category", value)}
            >
              <SelectTrigger className="w-auto min-w-[150px]" data-testid="select-category-filter">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Categories">All Categories</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Fashion">Fashion</SelectItem>
                <SelectItem value="Home">Home & Garden</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.priceRange}
              onValueChange={(value) => handleFilterChange("priceRange", value)}
            >
              <SelectTrigger className="w-auto min-w-[130px]" data-testid="select-price-filter">
                <SelectValue placeholder="All Prices" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Prices">All Prices</SelectItem>
                <SelectItem value="Under $25">Under $25</SelectItem>
                <SelectItem value="$25 - $100">$25 - $100</SelectItem>
                <SelectItem value="Over $100">Over $100</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.rating}
              onValueChange={(value) => handleFilterChange("rating", value)}
            >
              <SelectTrigger className="w-auto min-w-[130px]" data-testid="select-rating-filter">
                <SelectValue placeholder="All Ratings" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Ratings">All Ratings</SelectItem>
                <SelectItem value="4+ Stars">4+ Stars</SelectItem>
                <SelectItem value="3+ Stars">3+ Stars</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results Count & View Controls */}
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-sm text-ecommerce-muted" data-testid="text-product-count">
              Showing {productCount} products
            </span>
            
            <div className="flex items-center gap-3">
              {/* View Mode Toggle */}
              <div className="flex border rounded-md overflow-hidden">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onViewModeChange("grid")}
                  className="rounded-none"
                  data-testid="button-grid-view"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onViewModeChange("list")}
                  className="rounded-none"
                  data-testid="button-list-view"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={onSortChange}>
                <SelectTrigger className="w-auto min-w-[160px]" data-testid="select-sort">
                  <SelectValue placeholder="Sort by: Popular" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Popular">Sort by: Popular</SelectItem>
                  <SelectItem value="Price: Low to High">Price: Low to High</SelectItem>
                  <SelectItem value="Price: High to Low">Price: High to Low</SelectItem>
                  <SelectItem value="Newest First">Newest First</SelectItem>
                  <SelectItem value="Customer Rating">Customer Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
