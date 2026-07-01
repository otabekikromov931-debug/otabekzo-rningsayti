export interface ProductColor {
  name: string;
  hex: string;
  bgClass: string;
  imageUrl?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductOption {
  name: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'phone' | 'headphones';
  tagline: string;
  description: string;
  basePrice: number; // in USD or converted equivalent
  colors: ProductColor[];
  specs: ProductSpec[];
  features: string[];
  rating: number;
  reviewCount: number;
  options: ProductOption[]; // e.g., "128GB", "256GB" for phones, or "Sleeves Included" for headphones
  isNew?: boolean;
}

export interface CartItem {
  cartId: string; // unique combination of id + color + option
  product: Product;
  selectedColor: ProductColor;
  selectedOption: ProductOption;
  quantity: number;
  unitPrice: number;
}

export interface OrderDetails {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: 'card' | 'cash';
  items: CartItem[];
  totalPrice: number;
  discount: number;
  status: 'processing' | 'packing' | 'shipping' | 'delivered';
  createdAt: string;
}
