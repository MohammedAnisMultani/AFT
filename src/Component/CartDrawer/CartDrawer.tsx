import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import ProductArt from '../ProductCard/ProductArt';
import type { CartItem } from './useCart';
import './CartDrawer.css';

type Props = {
  open: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
  onQty: (id: number, qty: number) => void;
};

const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export default function CartDrawer({ open, items, total, onClose, onQty }: Props) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const checkout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cart__overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.aside
            className="cart"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <div className="cart__head">
              <h2>Your cart</h2>
              <button type="button" onClick={onClose} aria-label="Close cart">
                <X size={20} />
              </button>
            </div>

            <div className="cart__list">
              {items.length === 0 && <p>Your cart is empty. Add a tool to see it here.</p>}

              {items.map((item) => (
                <motion.div key={item.id} className="cart__item" layout>
                  <div className="cart__art">
                    <ProductArt type={item.art} />
                  </div>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{rupees(item.price)}</p>
                    <div className="cart__qty">
                      <button type="button" onClick={() => onQty(item.id, item.qty - 1)} aria-label="Decrease">
                        <Minus size={14} />
                      </button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => onQty(item.id, item.qty + 1)} aria-label="Increase">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button type="button" onClick={() => onQty(item.id, 0)} aria-label={`Remove ${item.name}`}>
                    <Trash2 size={17} />
                  </button>
                </motion.div>
              ))}
            </div>

            <div className="cart__footer">
              <div>
                <span>Total</span>
                <strong>{rupees(total)}</strong>
              </div>
              <button type="button" className="cart__checkout" disabled={items.length === 0} onClick={checkout}>
                Checkout
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}