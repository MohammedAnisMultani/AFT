import type { ArtType } from '../ProductCard/ProductArt';

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  tag: string;
  art: ArtType;
  image_url? : string | null 
};

export const products: Product[] = [
  { id: 1, name: 'Cordless Drill 18V', category: 'Power Tools', price: 4999, rating: 4.8, tag: '-20%', art: 'drill' },
  { id: 2, name: 'Circular Saw 1400W', category: 'Power Tools', price: 6499, rating: 4.7, tag: 'NEW', art: 'saw' },
  { id: 3, name: 'Claw Hammer Pro', category: 'Hand Tools', price: 449, rating: 4.9, tag: 'HOT', art: 'hammer' },
  { id: 4, name: 'Combination Spanner', category: 'Hand Tools', price: 299, rating: 4.6, tag: '-10%', art: 'spanner' },
];