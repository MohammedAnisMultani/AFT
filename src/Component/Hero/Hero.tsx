import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Star, Truck, Zap } from 'lucide-react';
import DrillArt from './DrillArt';
import './Hero.css';

const list: Variants = {
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// Endless up and down movement
const float = (duration: number) => ({
  animate: { y: [0, -14, 0] },
  transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
});

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div className="hero__content" variants={list} initial="hidden" animate="show">
        <motion.span className="hero__pill" variants={item}>
          <Zap size={14} /> New season · Up to 40% off
        </motion.span>

        <motion.h1 variants={item}>
          Power up your next <span>big build.</span>
        </motion.h1>

        <motion.p variants={item}>
          Professional grade tools for builders, makers and weekend fixers. Delivered to your door.
        </motion.p>

        <motion.div className="hero__buttons" variants={item}>
          <motion.a href="#shop" className="hero__button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            Shop now <ArrowRight size={17} />
          </motion.a>
          <motion.a href="#deals" className="hero__button hero__button--ghost" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            View deals
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, x: 80, rotate: 8 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 60, damping: 14, delay: 0.3 }}
      >
        <motion.div className="hero__drill" {...float(4)}>
          <DrillArt />
        </motion.div>
        <motion.div className="hero__badge hero__badge--top" {...float(3)}>
          <Star size={16} /> 4.9 rated
        </motion.div>
        <motion.div className="hero__badge hero__badge--bottom" {...float(3.6)}>
          <Truck size={16} /> Free delivery
        </motion.div>
      </motion.div>
    </section>
  );
}