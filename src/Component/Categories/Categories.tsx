import { motion } from 'framer-motion';
import './Categories.css';
import { categories } from './categoryData';

export default function Categories() {
  return (
    <section className="categories" id="categories">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Shop by category
      </motion.h2>

      <div className="categories__grid">
        {categories.map(({ name, count, icon: Icon }, index) => (
          <motion.a
            key={name}
            href="#shop"
            className="categories__card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            whileTap={{ scale: 0.96 }}
            transition={{ delay: index * 0.08 }}
          >
            <span className="categories__icon">
              <Icon size={26} />
            </span>
            <strong>{name}</strong>
            <small>{count} items</small>
          </motion.a>
        ))}
      </div>
    </section>
  );
}