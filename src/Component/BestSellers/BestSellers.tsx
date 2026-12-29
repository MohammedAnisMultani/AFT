import ProductCard from '../ProductCard/ProductCard';
import { products, type Product } from './productData';
import './BestSellers.css';

export default function BestSellers({ onAdd }: { onAdd: (product: Product) => void }) {
  return (
    <section className="best" id="shop">
      <h2>Best sellers</h2>
      <div className="best__grid">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} onAdd={() => onAdd(product)} />
        ))}
      </div>
    </section>
  );
}