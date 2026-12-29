import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { Route, Routes } from 'react-router';
import CartDrawer from './Component/CartDrawer/CartDrawer';
import { useCart } from './Component/CartDrawer/useCart';
import Footer from './Component/Footer/Footer';
import Navbar from './Component/Navbar/Navbar';
import ScrollManager from './Component/ScrollManager/ScrollManager';
import NotFound from './Pages/NotFound/NotFound';
import Home from './Pages/Home';
import Shop from './Pages/Shop';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const { items, count, total, addItem, setQty } = useCart();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Navbar cartCount={count} onCartClick={() => setCartOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<Home onAdd={addItem} />} />
          <Route path="/shop" element={<Shop onAdd={addItem} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        items={items}
        total={total}
        onClose={() => setCartOpen(false)}
        onQty={setQty}
      />
    </MotionConfig>
  );
}