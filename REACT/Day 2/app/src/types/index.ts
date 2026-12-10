export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface category {
  id: number;
  name: string;
}