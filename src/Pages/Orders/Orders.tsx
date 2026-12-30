import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../../Context/AuthContext';
import { supabase } from '../../lib/supabase';
import './Orders.css';

type Order = {
  id: number;
  total: number;
  status: string;
  created_at: string;
  order_items: { id: number; name: string; price: number; qty: number }[];
};

const rupees = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export default function Orders() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState('');
  const userId = user?.id;

  useEffect(() => {
    setOrders(null);
    setError('');
    if (!userId) return;

    supabase
      .from('orders')
      .select('id, total, status, created_at, order_items(id, name, price, qty)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError('Could not load your orders. Please refresh.');
        else setOrders(data as Order[]);
      });
  }, [userId]);

  return (
    <section className="orders">
      <h1>My orders</h1>

      {loading && <p>Loading...</p>}
      {!loading && !user && <p><Link to="/account">Log in</Link> to see your orders.</p>}
      {user && !orders && !error && <p>Loading your orders...</p>}
      {error && <p role="alert">{error}</p>}
      {orders?.length === 0 && <p>No orders yet. <Link to="/shop">Start shopping</Link></p>}

      {orders?.map((order) => (
        <article key={order.id} className="orders__card">
          <div className="orders__row">
            <strong>Order #{order.id}</strong>
            <span className="orders__status">{order.status}</span>
          </div>
          <small>{new Date(order.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</small>

          {order.order_items.map((item) => (
            <div key={item.id} className="orders__row">
              <span>{item.name} × {item.qty}</span>
              <span>{rupees(item.price * item.qty)}</span>
            </div>
          ))}

          <div className="orders__row">
            <strong>Total</strong>
            <strong>{rupees(order.total)}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}