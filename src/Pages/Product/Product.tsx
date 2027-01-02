import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import type { NewItem } from '../../Component/CartDrawer/useCart';
import ProductArt, { type ArtType } from '../../Component/ProductCard/ProductArt';
import { supabase } from '../../lib/supabase';
import './Product.css';

type Details = NewItem & { art: ArtType; description: string; image_url: string | null; stock: number };

export default function Product({ onAdd }: { onAdd: (item: NewItem) => void }) {
  const { id } = useParams();
  const [product, setProduct] = useState<Details | null>(null);
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    setProduct(null);
    setMessage('Loading...');
    supabase.from('products')
      .select('id, name, price, art, description, image_url, stock')
      .eq('id', Number(id)).eq('is_active', true).eq('is_deal', false)
      .maybeSingle()
      .then(({ data }) => {
        setProduct(data as Details | null);
        setMessage(data ? '' : 'Product not found.');
      });
  }, [id]);

  if (!product) return <section className="detail">{message}</section>;

  return (
    <section className="detail">
      <div className="detail__image">
        {product.image_url ? <img src={product.image_url} alt={product.name} /> : <ProductArt type={product.art} />}
      </div>
      <div>
        <h1>{product.name}</h1>
        <h2>₹{product.price.toLocaleString('en-IN')}</h2>
        <p>{product.description}</p>
        <button type="button" disabled={product.stock === 0} onClick={() => onAdd(product)}>
          {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
        </button>
      </div>
    </section>
  );
}