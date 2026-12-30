import { useState } from 'react';
import { Link } from 'react-router';
import type { CartItem } from '../../Component/CartDrawer/useCart';
import { useAuth } from '../../Context/AuthContext';
import { supabase } from '../../lib/supabase';
import '../Account/Account.css';

type Props = { items: CartItem[]; total: number; onPlaced: () => void };

const fields = [
  { name: 'name', label: 'Full name', pattern: '.*\\S.*' },
  { name: 'phone', label: '10-digit mobile number', pattern: '[6-9][0-9]{9}' },
  { name: 'address', label: 'Address', pattern: '.*\\S.*' },
  { name: 'city', label: 'City', pattern: '.*\\S.*' },
  { name: 'pincode', label: 'PIN code', pattern: '[1-9][0-9]{5}' },
];

export default function Checkout({ items, total, onPlaced }: Props) {
  const { user, loading } = useAuth();
  const [form, setForm] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [order, setOrder] = useState<{ id: number; total: number } | null>(null);

  const placeOrder = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setBusy(true);
    setError('');

    const { data, error } = await supabase.rpc('place_order', {
      p_items: items.map(({ id, qty }) => ({ id, qty })),
      p_name: form.name,
      p_phone: form.phone,
      p_address: form.address,
      p_city: form.city,
      p_pincode: form.pincode,
    });

    if (error) setError(error.message);
    else {
      setOrder(data);
      onPlaced();
    }
    setBusy(false);
  };

  const message = (content: React.ReactNode) => (
    <section className="account">
      <div className="account__card">{content}</div>
    </section>
  );

  if (order) return message(<p>Order #{order.id} placed. Pay ₹{order.total.toLocaleString('en-IN')} on delivery.</p>);
  if (loading) return message(<p>Loading...</p>);
  if (!user) return message(<p><Link to="/account">Log in</Link> to place your order.</p>);
  if (items.length === 0) return message(<p>Your cart is empty. <Link to="/shop">Go to shop</Link></p>);

  return (
    <section className="account">
      <form className="account__card" onSubmit={placeOrder}>
        <h1>Checkout</h1>
        {items.map((item) => (
          <p key={item.id}>
            {item.name} × {item.qty}: ₹{(item.price * item.qty).toLocaleString('en-IN')}
          </p>
        ))}
        <strong>Total: ₹{total.toLocaleString('en-IN')}</strong>

        {fields.map(({ name, label, pattern }) => (
          <input
            key={name}
            placeholder={label}
            aria-label={label}
            pattern={pattern}
            required
            value={form[name] ?? ''}
            onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          />
        ))}

        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={busy}>
          {busy ? 'Placing order...' : 'Place order (Cash on delivery)'}
        </button>
      </form>
    </section>
  );
}