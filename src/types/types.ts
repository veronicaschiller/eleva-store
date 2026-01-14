export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  badges?: ('NEW' | 'Best Seller' | 'Limited')[];
  discount?: number;
}

export interface Category {
  id: string;
  name: string;
  itemCount: number;
  image: string;
}

export interface Benefit {
  id: string;
  icon: string;
  title: string;
  description: string;
}
