import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-ecommerce-secondary text-white py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h5 className="text-ecommerce-primary text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-shopping-bag"></i>
              ShopFlow
            </h5>
            <p className="text-gray-300 mb-4" data-testid="text-footer-description">
              Your premier destination for quality products and exceptional shopping experience. 
              We bring you the best deals on the latest trends.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="text-gray-300 hover:text-ecommerce-primary transition-colors" data-testid="link-social-facebook">
                <i className="fab fa-facebook-f text-lg"></i>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-ecommerce-primary transition-colors" data-testid="link-social-twitter">
                <i className="fab fa-twitter text-lg"></i>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-ecommerce-primary transition-colors" data-testid="link-social-instagram">
                <i className="fab fa-instagram text-lg"></i>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-ecommerce-primary transition-colors" data-testid="link-social-linkedin">
                <i className="fab fa-linkedin-in text-lg"></i>
              </Link>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h6 className="text-ecommerce-primary font-semibold mb-4">Shop</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/?category=Electronics" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-electronics">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/?category=Fashion" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-fashion">
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/?category=Home" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-home">
                  Home & Garden
                </Link>
              </li>
              <li>
                <Link href="/?category=Sports" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-sports">
                  Sports
                </Link>
              </li>
              <li>
                <Link href="/books" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-books">
                  Books
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h6 className="text-ecommerce-primary font-semibold mb-4">Support</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-help">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-track">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-returns">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-gray-300 hover:text-white transition-colors" data-testid="link-footer-shipping">
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h6 className="text-ecommerce-primary font-semibold mb-4">Newsletter</h6>
            <p className="text-gray-300 mb-4" data-testid="text-newsletter-description">
              Subscribe to get updates on new products and exclusive deals.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                required
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                className="bg-ecommerce-primary hover:bg-blue-600 text-white"
                data-testid="button-newsletter-subscribe"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0" data-testid="text-copyright">
            &copy; 2024 ShopFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <i className="fab fa-cc-visa text-2xl text-gray-400"></i>
            <i className="fab fa-cc-mastercard text-2xl text-gray-400"></i>
            <i className="fab fa-cc-amex text-2xl text-gray-400"></i>
            <i className="fab fa-cc-paypal text-2xl text-gray-400"></i>
          </div>
        </div>
      </div>
    </footer>
  );
}
