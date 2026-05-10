export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured: boolean;
  rating: number;
  reviews: number;
  inStock: boolean;
}

export const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Sports",
  "Books",
] as const;

export type Category = (typeof categories)[number];

export const products: Product[] = [
  {
    id: "1",
    slug: "wireless-noise-cancelling-headphones",
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Features Bluetooth 5.2, comfortable memory foam ear cups, and a foldable design for easy portability.",
    price: 249.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    featured: true,
    rating: 4.8,
    reviews: 342,
    inStock: true,
  },
  {
    id: "2",
    slug: "organic-cotton-t-shirt",
    name: "Organic Cotton T-Shirt",
    description:
      "Soft and sustainable organic cotton t-shirt, available in multiple colors. Features a relaxed fit, reinforced stitching, and pre-shrunk fabric for lasting comfort.",
    price: 34.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.5,
    reviews: 128,
    inStock: true,
  },
  {
    id: "3",
    slug: "smart-home-speaker",
    name: "Smart Home Speaker",
    description:
      "Voice-controlled smart speaker with rich, room-filling sound. Compatible with all major smart home ecosystems, featuring built-in voice assistant, multi-room audio support, and sleek modern design.",
    price: 129.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=600&h=600&fit=crop",
    featured: true,
    rating: 4.6,
    reviews: 215,
    inStock: true,
  },
  {
    id: "4",
    slug: "ceramic-plant-pot-set",
    name: "Ceramic Plant Pot Set",
    description:
      "Set of 3 handcrafted ceramic plant pots in varying sizes. Features drainage holes, matching saucers, and a beautiful matte glaze finish. Perfect for indoor plants and succulents.",
    price: 44.99,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.7,
    reviews: 89,
    inStock: true,
  },
  {
    id: "5",
    slug: "running-shoes-ultralight",
    name: "Ultralight Running Shoes",
    description:
      "High-performance running shoes with responsive cushioning and breathable mesh upper. Features a lightweight design at only 220g, durable rubber outsole, and reflective accents for visibility.",
    price: 159.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    featured: true,
    rating: 4.9,
    reviews: 467,
    inStock: true,
  },
  {
    id: "6",
    slug: "mechanical-keyboard",
    name: "Mechanical Keyboard",
    description:
      "Full-size mechanical keyboard with cherry switches, per-key RGB lighting, and aircraft-grade aluminum frame. Features programmable macros, USB-C connectivity, and detachable wrist rest.",
    price: 179.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.7,
    reviews: 198,
    inStock: true,
  },
  {
    id: "7",
    slug: "denim-jacket-classic",
    name: "Classic Denim Jacket",
    description:
      "Timeless denim jacket made from premium heavyweight denim. Features button-front closure, chest pockets, adjustable waist tabs, and a comfortable relaxed fit that looks great layered.",
    price: 89.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.4,
    reviews: 76,
    inStock: true,
  },
  {
    id: "8",
    slug: "yoga-mat-premium",
    name: "Premium Yoga Mat",
    description:
      "Extra-thick 6mm yoga mat with non-slip texture on both sides. Made from eco-friendly TPE material, features alignment lines, carrying strap included, and easy to clean.",
    price: 49.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.6,
    reviews: 154,
    inStock: true,
  },
  {
    id: "9",
    slug: "minimalist-desk-lamp",
    name: "Minimalist Desk Lamp",
    description:
      "Modern LED desk lamp with adjustable brightness and color temperature. Features touch controls, USB charging port, flexible gooseneck design, and memory function.",
    price: 64.99,
    category: "Home & Garden",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&h=600&fit=crop",
    featured: true,
    rating: 4.5,
    reviews: 112,
    inStock: true,
  },
  {
    id: "10",
    slug: "bestselling-fiction-novel",
    name: "The Silent Echo — Bestselling Novel",
    description:
      "A gripping psychological thriller that has captivated millions of readers worldwide. Follow detective Maya Chen as she unravels a mystery that hits dangerously close to home. 384 pages, hardcover.",
    price: 24.99,
    category: "Books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.8,
    reviews: 521,
    inStock: true,
  },
  {
    id: "11",
    slug: "stainless-steel-water-bottle",
    name: "Stainless Steel Water Bottle",
    description:
      "Double-walled vacuum insulated water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, leak-proof lid, and available in 5 colors. 750ml capacity.",
    price: 29.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.6,
    reviews: 203,
    inStock: true,
  },
  {
    id: "12",
    slug: "wireless-charging-pad",
    name: "Wireless Charging Pad",
    description:
      "Fast wireless charger compatible with all Qi-enabled devices. Features 15W fast charging, LED indicator, anti-slip surface, and ultra-slim profile. Includes USB-C cable.",
    price: 39.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600&h=600&fit=crop",
    featured: false,
    rating: 4.3,
    reviews: 167,
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
