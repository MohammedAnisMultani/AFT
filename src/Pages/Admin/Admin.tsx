import { useEffect, useState } from 'react';
import { useAuth } from '../../Context/AuthContext';
import { supabase } from '../../lib/supabase';
import AdminOrders from './AdminOrders';
import AdminProducts from './AdminProducts';
import './Admin.css';

export default function Admin() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<'products' | 'orders'>('products');

  useEffect(() => {
    setIsAdmin(false);
    if (user) supabase.rpc('is_admin').then(({ data }) => setIsAdmin(data === true));
  }, [user?.id]);

  if (!isAdmin) return <section className="admin">Admin access only. Log in with the admin account.</section>;

  return (
    <section className="admin">
      <h1>Admin panel</h1>
      <div className="admin__row">
        <button type="button" onClick={() => setTab('products')}>Products</button>
        <button type="button" onClick={() => setTab('orders')}>Orders</button>
      </div>
      {tab === 'products' ? <AdminProducts /> : <AdminOrders />}
    </section>
  );
}