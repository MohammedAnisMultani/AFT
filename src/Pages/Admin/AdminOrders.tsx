import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

type Order = {
  id: number; full_name: string; phone: string; address: string; city: string;
  pincode: string; total: number; status: string;
  order_items: { id: number; name: string; qty: number }[];
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState('');

  const load = async () => {
    const { data, error } = await supabase.from('orders')
      .select('*, order_items(id, name, qty)').order('id', { ascending: false });
    if (error) setError(error.message);
    else setOrders(data);
  };

  useEffect(() => { load(); }, []);

  const setStatus = async (id: number, status: string) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    setError(error ? error.message : '');
    load();
  };

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {orders.map((o) => (
        <div key={o.id} className="admin__card">
          <strong>#{o.id} · {o.full_name} · ₹{o.total.toLocaleString('en-IN')}</strong>
          <p>{o.phone}, {o.address}, {o.city} {o.pincode}</p>
          <p>{o.order_items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</p>
          <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} aria-label="Order status">
            {['placed', 'shipped', 'delivered', 'cancelled'].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </>
  );
}