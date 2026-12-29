import { motion } from 'framer-motion';
import { Check, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductArt from '../ProductCard/ProductArt';
import './DealOfWeek.css';
import { useCountdown } from './useCountdown';

export default function DealOfWeek({ onAdd }: { onAdd: () => void }) {
  const timeLeft = useCountdown();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    onAdd();
    setAdded(true);
  };

  return (
    <motion.section
      className="deal"
      id="deals"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h2>Deal of the week</h2>
        <h3>Circular Saw 1400W</h3>
        <p className="deal__price">
          <strong>₹4,999</strong> <del>₹6,499</del>
        </p>

        <div className="deal__timer">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="deal__box">
              <motion.strong
                key={value}
                initial={{ y: -12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {String(value).padStart(2, '0')}
              </motion.strong>
              <small>{label}</small>
            </div>
          ))}
        </div>

        <motion.button type="button" className="deal__button" onClick={handleAdd} whileTap={{ scale: 0.95 }}>
          {added ? <Check size={18} /> : <ShoppingCart size={18} />}
          {added ? 'Added' : 'Add to cart'}
        </motion.button>
      </div>

      <motion.div
        className="deal__art"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ProductArt type="saw" />
      </motion.div>
    </motion.section>
  );
}