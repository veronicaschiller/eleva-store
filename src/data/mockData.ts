import type { Product, Category, Benefit } from '../types/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Cashmere Blend Sweater',
    price: 189.00,
    oldPrice: 249.00,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop',
    badges: ['NEW', 'Best Seller'],
    discount: 24,
  },
  {
    id: '2',
    name: 'Tailored Wool Blazer',
    price: 329.00,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop',
    badges: ['Best Seller'],
  },
  {
    id: '3',
    name: 'Silk Slip Dress',
    price: 269.00,
    oldPrice: 349.00,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop',
    badges: ['NEW'],
    discount: 23,
  },
  {
    id: '4',
    name: 'Premium Leather Jacket',
    price: 589.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=800&fit=crop',
    badges: ['Limited'],
  },
  {
    id: '5',
    name: 'Merino Wool Turtleneck',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=800&fit=crop',
    badges: ['NEW'],
  },
  {
    id: '6',
    name: 'Pleated Midi Skirt',
    price: 149.00,
    oldPrice: 199.00,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=800&fit=crop',
    discount: 25,
  },
  {
    id: '7',
    name: 'Oversized Trench Coat',
    price: 459.00,
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&h=800&fit=crop',
    badges: ['Best Seller'],
  },
  {
    id: '8',
    name: 'Linen Blend Shirt',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop',
    badges: ['NEW'],
  },
];

export const categories: Category[] = [
  {
    id: '1',
    name: 'Outerwear',
    itemCount: 48,
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800&h=600&fit=crop',
  },
  {
    id: '2',
    name: 'Accessories',
    itemCount: 127,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=600&fit=crop',
  },
  {
    id: '3',
    name: 'Footwear',
    itemCount: 89,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=600&fit=crop',
  },
];

export const benefits: Benefit[] = [
  {
    id: '1',
    icon: '🚚',
    title: 'Free Shipping',
    description: 'On all orders over $100',
  },
  {
    id: '2',
    icon: '🔒',
    title: 'Secure Payment',
    description: '256-bit SSL encryption',
  },
  {
    id: '3',
    icon: '↩️',
    title: 'Easy Returns',
    description: '30-day return policy',
  },
  {
    id: '4',
    icon: '✓',
    title: 'Quality Guarantee',
    description: 'Premium materials only',
  },
];
