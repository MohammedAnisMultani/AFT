import { motion } from 'framer-motion';
import { Check, Heart, Plus, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductArt from './ProductArt';
import type { Product } from '../BestSellers/productData';
import './ProductCard.css';
import { Link } from 'react-router-dom';

type Props = { product: Product; index: number; onAdd: () => void };

export default function ProductCard({ product, index, onAdd }: Props) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  // Switch the button back to "Add" after a moment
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
    <motion.article
      className="product"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="product__image">
        <span className="product__tag">{product.tag}</span>
        <motion.button
          type="button"
          className={`product__like ${liked ? 'is-liked' : ''}`}
          onClick={() => setLiked(!liked)}
          whileTap={{ scale: 1.4 }}
          aria-label={`Add ${product.name} to wishlist`}
          aria-pressed={liked}
        >
          <Heart size={19} fill={liked ? 'currentColor' : 'none'} />
        </motion.button>
        <Link to={`/product/${product.id}`} aria-label={product.name}>
  {product.image_url ? <img src={product.image_url} alt="" /> : <ProductArt type={product.art} />}
</Link>
      </div>

      <small>{product.category}</small>
      <h3>{product.name}</h3>
      <div className="product__rating">
        <Star size={14} fill="currentColor" /> {product.rating}
      </div>

      <div className="product__bottom">
        <strong>₹{product.price.toLocaleString('en-IN')}</strong>
        <motion.button type="button" className="product__add" onClick={handleAdd} whileTap={{ scale: 0.9 }}>
          {added ? <Check size={16} /> : <Plus size={16} />}
          {added ? 'Added' : 'Add'}
        </motion.button>
      </div>
    </motion.article>
  );
}