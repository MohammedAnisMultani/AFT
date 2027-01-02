import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Product } from './productData';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from('products')
        .select('id, name, category, price, rating, tag, art, image_url')
        .eq('is_deal', false)
        .eq('is_active', true)
        .order('id');

      if (error) {
        console.error(error);
        setError('Could not load products. Please refresh the page.');
      } else {
        setProducts(data as Product[]);
      }
      setLoading(false);
    }

    load();
  }, []);

  return { products, loading, error };
}