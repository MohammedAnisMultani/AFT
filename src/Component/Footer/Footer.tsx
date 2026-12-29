import { motion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { categories } from '../Categories/categoryData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__grid">
        <div>
          <strong className="footer__logo">AFT</strong>
          <p>Ali Forging Tools. Tools for builders, makers and weekend fixers.</p>
        </div>

        <div>
          <h3>Shop</h3>
          {categories.map(({ name }) => (
            <a key={name} href="#categories">{name}</a>
          ))}
        </div>

        <div>
          <h3>Contact us</h3>
          <p><MapPin size={16} /> Your shop address</p>
          <a href="tel:+910000000000"><Phone size={16} /> +91 00000 00000</a>
          <a href="mailto:sales@example.com"><Mail size={16} /> sales@example.com</a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Ali Forging Tools</span>
        <motion.a href="#home" aria-label="Back to top" whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }}>
          <ArrowUp size={18} />
        </motion.a>
      </div>
    </footer>
  );
}