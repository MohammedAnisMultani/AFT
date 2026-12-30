import ProductCard from '../ProductCard/ProductCard';
import type { Product } from './productData';
import { useProducts } from './useProducts';
import './BestSellers.css';

export default function BestSellers({ onAdd }: { onAdd: (product: Product) => void }) {
  const { products, loading, error } = useProducts();

  return (
    <section className="best" id="shop">
      <h2>Best sellers</h2>

      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products yet.</p>}

      <div className="best__grid">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} onAdd={() => onAdd(product)} />
        ))}
      </div>
    </section>
  );
}