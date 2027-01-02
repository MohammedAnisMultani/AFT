import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { Route, Routes } from 'react-router';
import { useCart } from './Component/CartDrawer/useCart';
import Footer from './Component/Footer/Footer';
import Navbar from './Component/Navbar/Navbar';
import ScrollManager from './Component/ScrollManager/ScrollManager';
import NotFound from './Pages/NotFound/NotFound';
import Home from './Pages/Home';
import Shop from './Pages/Shop/Shop';
import Account from './Pages/Account/Account';
import Checkout from './Pages/Checkout/Checkout';
import CartDrawer from './Component/CartDrawer/CartDrawer';
import Orders from './Pages/Orders/Orders';
import Admin from './Pages/Admin/Admin';
import Product from './Pages/Product/Product';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const { items, count, total, addItem, setQty, clearCart } = useCart();

  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <Navbar cartCount={count} onCartClick={() => setCartOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<Home onAdd={addItem} />} />
          <Route path="/shop" element={<Shop onAdd={addItem} />} />
          <Route path='/account' element={<Account/>}/>
          <Route path='/checkout' element={<Checkout items={items} total={total} onPlaced={clearCart}/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/admin' element={<Admin/>}/>
          <Route path='/product/:id' element={<Product onAdd={addItem}/>}/>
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