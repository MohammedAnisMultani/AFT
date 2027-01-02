import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useProducts } from '../../Component/BestSellers/useProducts';
import type { NewItem } from '../../Component/CartDrawer/useCart';
import ProductCard from '../../Component/ProductCard/ProductCard';
import './Shop.css';

export default function Shop({ onAdd }: { onAdd: (item: NewItem) => void }) {
  const { products, loading, error } = useProducts();
  const [params, setParams] = useSearchParams();
  const search = params.get('q') ?? ''; // the word in the address bar
  const [category, setCategory] = useState(params.get('category') ?? 'All'); // from the address bar
  const [sort, setSort] = useState('default');

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  const visible = products
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return 0;
    });

  return (
    <section className="shop">
      <h1>Shop all tools</h1>

      <div className="shop__filters">
        <input
          type="search"
          placeholder="Search tools..."
          aria-label="Search tools"
          value={search}
          onChange={(e) => setParams({ q: e.target.value }, { replace: true })}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by">
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>No tools match your search.</p>}

      <div className="shop__grid">
        {visible.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} onAdd={() => onAdd(product)} />
        ))}
      </div>
    </section>
  );
}