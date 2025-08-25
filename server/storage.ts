import { type User, type InsertUser, type Product, type InsertProduct, type Category, type InsertCategory, type CartItem, type InsertCartItem, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
  
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData: InsertCategory[] = [
      { name: "Electronics", icon: "fas fa-laptop" },
      { name: "Fashion", icon: "fas fa-tshirt" },
      { name: "Home", icon: "fas fa-home" },
      { name: "Sports", icon: "fas fa-dumbbell" },
    ];

    categoriesData.forEach(category => {
      this.createCategory(category);
    });

    // Seed products
    const productsData: InsertProduct[] = [
      {
        name: "Wireless Noise-Canceling Headphones",
        description: "Premium wireless headphones with active noise cancellation. Experience crystal-clear audio quality and all-day comfort.",
        price: "79.99",
        originalPrice: "99.99",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Electronics",
        rating: "4.0",
        reviewCount: 127,
        discount: 20,
        badge: "-20%",
        inStock: true,
      },
      {
        name: "Latest Smartphone Pro",
        description: "Latest smartphone with cutting-edge technology and premium design. Features advanced camera system and all-day battery life.",
        price: "699.99",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Electronics",
        rating: "5.0",
        reviewCount: 89,
        isNew: true,
        badge: "New",
        inStock: true,
      },
      {
        name: "Premium Cotton T-Shirt",
        description: "Soft and comfortable premium cotton t-shirt. Available in multiple colors and sizes. Perfect for casual wear.",
        price: "24.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Fashion",
        rating: "4.0",
        reviewCount: 203,
        inStock: true,
      },
      {
        name: "Ultra-Thin Laptop 15\"",
        description: "Powerful and portable laptop with stunning display and long battery life. Perfect for work and entertainment.",
        price: "1299.99",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Electronics",
        rating: "5.0",
        reviewCount: 456,
        badge: "Best Seller",
        inStock: true,
      },
      {
        name: "Athletic Running Shoes",
        description: "Comfortable and durable running shoes designed for performance. Features advanced cushioning and breathable materials.",
        price: "89.99",
        originalPrice: "139.99",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Sports",
        rating: "4.0",
        reviewCount: 91,
        discount: 35,
        badge: "-35%",
        inStock: true,
      },
      {
        name: "Professional DSLR Camera",
        description: "Professional-grade DSLR camera with advanced features. Capture stunning photos and videos with exceptional quality.",
        price: "899.99",
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Electronics",
        rating: "5.0",
        reviewCount: 234,
        inStock: true,
      },
      {
        name: "Smart Fitness Watch",
        description: "Advanced fitness tracking watch with heart rate monitoring, GPS, and smart notifications. Perfect for active lifestyle.",
        price: "249.99",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Electronics",
        rating: "4.0",
        reviewCount: 167,
        badge: "Trending",
        inStock: true,
      },
      {
        name: "Travel Backpack Pro",
        description: "Durable and spacious travel backpack with multiple compartments. Perfect for travel, work, and outdoor adventures.",
        price: "59.99",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        category: "Home",
        rating: "5.0",
        reviewCount: 312,
        inStock: true,
      },
    ];

    productsData.forEach(product => {
      this.createProduct(product);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      (product) => product.category === category,
    );
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery),
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id,
      originalPrice: insertProduct.originalPrice || null,
      rating: insertProduct.rating || "4.0",
      reviewCount: insertProduct.reviewCount || 0,
      isNew: insertProduct.isNew || false,
      discount: insertProduct.discount || null,
      badge: insertProduct.badge || null,
      inStock: insertProduct.inStock !== false
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values()).filter(
      (item) => item.sessionId === sessionId,
    );
    
    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) {
        throw new Error(`Product not found: ${item.productId}`);
      }
      return { ...item, product };
    });
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      (item) => 
        item.productId === insertCartItem.productId && 
        item.sessionId === insertCartItem.sessionId,
    );

    if (existingItem) {
      // Update quantity
      existingItem.quantity += insertCartItem.quantity || 1;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }

    const id = randomUUID();
    const cartItem: CartItem = { 
      ...insertCartItem, 
      id,
      quantity: insertCartItem.quantity || 1
    };
    this.cartItems.set(id, cartItem);
    return cartItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    if (quantity <= 0) {
      this.cartItems.delete(id);
      return undefined;
    }

    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const itemsToRemove = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => item.sessionId === sessionId,
    );

    itemsToRemove.forEach(([id]) => {
      this.cartItems.delete(id);
    });

    return true;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      status: insertOrder.status || "pending",
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}

export const storage = new MemStorage();
