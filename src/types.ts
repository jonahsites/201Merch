/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'streetwear' | 'sports' | 'legacy' | 'accessories';
  collection: 'Core' | 'Built on Family' | 'All Black' | 'Carolina' | 'Code Pink' | 'Legacy';
  price: number;
  description: string;
  details: string[];
  image: string;
  images?: string[];
  modelInfo?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  isCustomizable?: boolean;
}

export interface CartItem {
  id: string; // Unique combination of product.id + size + color + custom options
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  customName?: string; // For customized items
  customNumber?: string; // For customized items
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

export interface BrandPillar {
  title: string;
  description: string;
  icon: string;
  bgQuote: string;
}
