export type CategorySlug = "sunglasses" | "power-glasses" | "contact-lenses";

export interface ProductVariant {
  id: string;
  label: string; // e.g. "Matte Black / Wide"
  color: string;
  colorHex: string;
  size?: string;
  power?: string;
  stock: number;
  priceOverride?: number;
}

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: string;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: "BDT";
  images: ProductImage[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  tags: string[];
  frameShape?: string;
  material?: string;
  uvProtection?: boolean;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productName: string;
  variantLabel: string;
  quantity: number;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  paymentMethod: "sslcommerz" | "bkash" | "nagad" | "cod";
  placedAt: string;
  address: Address;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
}
