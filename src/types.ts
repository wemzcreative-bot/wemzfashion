export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  color: string;
  description: string;
  sizes: string[];
  specs: string[];
  tag?: 'New Drop' | 'Limited Edition' | null;
}

export interface CartItem {
  id: string; // combination of productId and selectedSize
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface UGCPost {
  id: string;
  username: string;
  location: string;
  image: string;
  likes: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  date: string;
  fullName: string;
  email: string;
  address: string;
}
