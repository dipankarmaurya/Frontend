
import type { Product,category } from "../types/index";

 const products: Product[] = [
  // Electronics
  {
    id: 1,
    title: "Wireless Headphones",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    inStock: true,
    rating: 4.5
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 3499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    inStock: true,
    rating: 4.2
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 1799,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    inStock: true,
    rating: 4.0
  },
  {
    id: 4,
    title: "Digital Camera",
    price: 15999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    inStock: false,
    rating: 4.8
  },

  // Clothing
  {
    id: 5,
    title: "Casual T-Shirt",
    price: 799,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    inStock: true,
    rating: 4.1
  },
  {
    id: 6,
    title: "Denim Jacket",
    price: 2199,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500",
    inStock: true,
    rating: 4.4
  },
  {
    id: 7,
    title: "Running Shoes",
    price: 2999,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    inStock: true,
    rating: 4.6
  },
  {
    id: 8,
    title: "Hoodie",
    price: 1499,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    inStock: false,
    rating: 4.3
  },

  // Accessories
  {
    id: 9,
    title: "Leather Backpack",
    price: 1899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    inStock: true,
    rating: 4.5
  },
  {
    id: 10,
    title: "Classic Sunglasses",
    price: 999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    inStock: true,
    rating: 4.0
  },
  {
    id: 11,
    title: "Leather Wallet",
    price: 699,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
    inStock: true,
    rating: 4.2
  },
  {
    id: 12,
    title: "Sports Cap",
    price: 499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500",
    inStock: true,
    rating: 3.9
  }
];

 const categories:category[] = [
  { id: 0, name: "All" },
  { id: 1, name: "Electronics" },
  { id: 2, name: "Clothing" },
  { id: 3, name: "Accessories" }
];  

export { products, categories };
