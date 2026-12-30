import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Navbar.css';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/#categories' },
  { label: 'Deals', to: '/#deals' },
  { label: 'Contact', to: '#contact' },
];

export default function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const isActive = (to: string) => (to.startsWith('#') ? hash === to : pathname + hash === to);
  // Contact scrolls to the footer of the current page
  const getPath = (to: string) => (to.startsWith('#') ? pathname + to : to);

  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <strong>AFT</strong>
          <span>Ali Forging Tools</span>
        </Link>

        <nav className="navbar__links">
          {links.map(({ label, to }) => (
            <Link key={label} to={getPath(to)} className={isActive(to) ? 'is-active' : ''}>
              {label}
              {isActive(to) && <motion.i layoutId="underline" />}
            </Link>
          ))}
        </nav>

        <label className="navbar__search">
          <Search size={17} />
          <input type="search" placeholder="Search tools..." />
        </label>

        <div className="navbar__actions">
          <ThemeToggle />
          <Link to="/account" className="navbar__icon" aria-label="My account">
          <User size={20} />
          </Link>
          
          <button type="button" className="navbar__icon navbar__wishlist" aria-label="Wishlist">
            <Heart size={20} />
          </button>

          <button
            type="button"
            className="navbar__icon"
            onClick={onCartClick}
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingCart size={20} />
            <motion.span
              key={cartCount}
              className="navbar__badge"
              initial={{ scale: 1.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 12 }}
            >
              {cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            className="navbar__icon navbar__burger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar__mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <label className="navbar__mobile-search">
              <Search size={17} />
              <input type="search" placeholder="Search tools..." />
            </label>
            {links.map(({ label, to }) => (
              <Link
                key={label}
                to={getPath(to)}
                className={isActive(to) ? 'is-active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}