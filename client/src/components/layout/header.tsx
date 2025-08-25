import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useIsMobile } from "@/hooks/use-mobile";

interface HeaderProps {
  onCartToggle: () => void;
}

export default function Header({ onCartToggle }: HeaderProps) {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { summary } = useCart();
  const isMobile = useIsMobile();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Search query:", searchQuery);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 font-bold text-xl text-ecommerce-primary" data-testid="link-brand">
              <ShoppingCart className="w-6 h-6" />
              ShopFlow
            </div>
          </Link>

          {/* Desktop Search */}
          {!isMobile && (
            <div className="flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-4 pr-10"
                  data-testid="input-search"
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2"
                  data-testid="button-search"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </form>
            </div>
          )}

          {/* Desktop Navigation */}
          {!isMobile && (
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/" className={`px-4 py-2 rounded-md transition-colors ${location === "/" ? "bg-ecommerce-accent text-ecommerce-secondary" : "text-ecommerce-muted hover:text-ecommerce-primary"}`}>
                    Home
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-ecommerce-muted hover:text-ecommerce-primary" data-testid="trigger-categories">
                    Categories
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-48 gap-2 p-4">
                      <Link href="/?category=Electronics" className="block px-3 py-2 rounded-md hover:bg-ecommerce-accent">
                        Electronics
                      </Link>
                      <Link href="/?category=Fashion" className="block px-3 py-2 rounded-md hover:bg-ecommerce-accent">
                        Fashion
                      </Link>
                      <Link href="/?category=Home" className="block px-3 py-2 rounded-md hover:bg-ecommerce-accent">
                        Home & Garden
                      </Link>
                      <Link href="/?category=Sports" className="block px-3 py-2 rounded-md hover:bg-ecommerce-accent">
                        Sports
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/deals" className="px-4 py-2 rounded-md text-ecommerce-muted hover:text-ecommerce-primary transition-colors">
                    Deals
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/new-arrivals" className="px-4 py-2 rounded-md text-ecommerce-muted hover:text-ecommerce-primary transition-colors">
                    New Arrivals
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile Search Toggle */}
            {isMobile && (
              <Button variant="ghost" size="sm" data-testid="button-mobile-search">
                <Search className="w-5 h-5" />
              </Button>
            )}

            {/* Cart Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={onCartToggle}
              className="relative"
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {summary.itemCount > 0 && (
                <Badge 
                  className="absolute -top-2 -right-2 bg-ecommerce-accent text-ecommerce-secondary min-w-[1.25rem] h-5 flex items-center justify-center p-0 text-xs animate-pulse"
                  data-testid="badge-cart-count"
                >
                  {summary.itemCount}
                </Badge>
              )}
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" data-testid="button-user-menu">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem data-testid="menu-item-account">My Account</DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-orders">Orders</DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-item-wishlist">Wishlist</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem data-testid="menu-item-signout">Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Toggle */}
            {isMobile && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Search */}
        {isMobile && (
          <div className="pb-4">
            <form onSubmit={handleSearch} className="relative">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10"
                data-testid="input-mobile-search"
              />
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2"
                data-testid="button-mobile-search-submit"
              >
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Menu */}
        {isMobile && isMobileMenuOpen && (
          <div className="border-t border-gray-200 py-4">
            <div className="space-y-2">
              <Link href="/" className="block px-4 py-2 text-ecommerce-muted hover:text-ecommerce-primary">
                Home
              </Link>
              <div className="px-4 py-2">
                <div className="font-medium text-ecommerce-secondary mb-2">Categories</div>
                <div className="pl-4 space-y-1">
                  <Link href="/?category=Electronics" className="block py-1 text-ecommerce-muted hover:text-ecommerce-primary">
                    Electronics
                  </Link>
                  <Link href="/?category=Fashion" className="block py-1 text-ecommerce-muted hover:text-ecommerce-primary">
                    Fashion
                  </Link>
                  <Link href="/?category=Home" className="block py-1 text-ecommerce-muted hover:text-ecommerce-primary">
                    Home & Garden
                  </Link>
                  <Link href="/?category=Sports" className="block py-1 text-ecommerce-muted hover:text-ecommerce-primary">
                    Sports
                  </Link>
                </div>
              </div>
              <Link href="/deals" className="block px-4 py-2 text-ecommerce-muted hover:text-ecommerce-primary">
                Deals
              </Link>
              <Link href="/new-arrivals" className="block px-4 py-2 text-ecommerce-muted hover:text-ecommerce-primary">
                New Arrivals
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
