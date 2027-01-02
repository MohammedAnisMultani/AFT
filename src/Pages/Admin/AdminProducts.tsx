import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

type Item = {
  id: number; name: string; price: number; stock: number; is_active: boolean;
  description: string; image_url: string | null;
};

function Row({ item }: { item: Item }) {
  const [form, setForm] = useState(item);
  const [message, setMessage] = useState('');

  const save = async () => {
    const { price, stock, is_active, description, image_url } = form;
    const { error } = await supabase.from('products')
      .update({ price, stock, is_active, description, image_url })
      .eq('id', item.id).select().single();
    setMessage(error ? error.message : 'Saved');
  };

  const upload = async (file?: File) => {
    if (!file) return;
    setMessage('Uploading...');
    const path = `${item.id}-${Date.now()}.${file.name.split('.').pop()}`;
    const bucket = supabase.storage.from('product-images');
    const { error } = await bucket.upload(path, file);
    if (error) return setMessage(error.message);
    setForm((f) => ({ ...f, image_url: bucket.getPublicUrl(path).data.publicUrl }));
    setMessage('Uploaded. Now click Save.');
  };

  return (
    <div className="admin__row admin__card">
      <strong>{item.name}</strong>
      <label>Price <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} /></label>
      <label>Stock <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} /></label>
      <label><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Visible</label>
      <textarea placeholder="Description" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      {form.image_url && <img src={form.image_url} alt="" width={60} />}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => upload(e.target.files?.[0])} />
      <button type="button" onClick={save}>Save</button>
      <span role="status">{message}</span>
    </div>
  );
}

export default function AdminProducts() {
  const [items, setItems] = useState<Item[]>([]);
  const [error, setError] = useState('');

  const load = async () => {
    const { data, error } = await supabase.from('products')
    .select('id, name, price, stock, is_active, description, image_url').eq('is_deal', false).order('id');
    if (error) setError(error.message);
    else setItems(data);
  };

  useEffect(() => { load(); }, []);

  const add = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const { error } = await supabase.from('products').insert({
      ...values, price: Number(values.price), stock: Number(values.stock),
    });
    setError(error ? error.message : '');
    if (!error) { form.reset(); load(); }
  };

  return (
    <>
      <form className="admin__row admin__card" onSubmit={add}>
        <input name="name" placeholder="Product name" required />
        <select name="category">
          {['Power Tools', 'Hand Tools', 'Measuring', 'Safety Gear', 'Garden', 'Storage'].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select name="art">
          {['drill', 'saw', 'hammer', 'spanner'].map((a) => <option key={a}>{a}</option>)}
        </select>
        <input name="price" type="number" min="1" placeholder="Price" required />
        <input name="stock" type="number" min="0" placeholder="Stock" required />
        <button type="submit">Add product</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {items.map((item) => <Row key={item.id} item={item} />)}
    </>
  );
}