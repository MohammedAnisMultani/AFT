import { useEffect, useState } from 'react';
import type { ArtType } from '../ProductCard/ProductArt';

export type NewItem = { id: number; name: string; price: number; art: ArtType };
export type CartItem = NewItem & { qty: number };

function loadCart(): CartItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem('cart') ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(items));
    } catch {
      // storage can be blocked
    }
  }, [items]);

  const addItem = ({ id, name, price, art }: NewItem) =>
    setItems((list) =>
      list.some((item) => item.id === id)
        ? list.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
        : [...list, { id, name, price, art, qty: 1 }]
    );

  const setQty = (id: number, qty: number) =>
    setItems((list) =>
      list.map((item) => (item.id === id ? { ...item, qty } : item)).filter((item) => item.qty > 0)
    );

  const clearCart = () => setItems([]);

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return { items, count, total, addItem, setQty, clearCart };
}