import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { NewItem } from '../CartDrawer/useCart';
import ProductArt from '../ProductCard/ProductArt';
import { useCountdown } from './useCountdown';
import './DealOfWeek.css';

export default function DealOfWeek({ onAdd }: { onAdd: (item: NewItem) => void }) {
  const timeLeft = useCountdown();
  const [deal, setDeal] = useState<NewItem | null>(null);

  // Get the deal product from Supabase
  useEffect(() => {
    supabase
      .from('products')
      .select('id, name, price, art')
      .eq('is_deal', true)
      .eq('is_active', true)
      .limit(1)
      .then(({ data }) => setDeal((data?.[0] as NewItem) ?? null));
  }, []);

  if (!deal) return null; // no deal, so show nothing

  return (
    <section className="deal" id="deals">
      <div>
        <h2>Deal of the week</h2>
        <h3>{deal.name}</h3>
        <p className="deal__price">
          <strong>₹{deal.price.toLocaleString('en-IN')}</strong>
        </p>

        <div className="deal__timer">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="deal__box">
              <strong>{String(value).padStart(2, '0')}</strong>
              <small>{label}</small>
            </div>
          ))}
        </div>

        <motion.button type="button" className="deal__button" onClick={() => onAdd(deal)} whileTap={{ scale: 0.95 }}>
          <ShoppingCart size={18} /> Add to cart
        </motion.button>
      </div>

      <div className="deal__art">
        <ProductArt type={deal.art} />
      </div>
    </section>
  );
}