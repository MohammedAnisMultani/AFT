import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import './ThemeToggle.css';
import { useTheme } from '../../Context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <motion.span
        className="theme-toggle__knob"
        initial={false}
        animate={{ x: isDark ? 35 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
      />
      <Sun size={17} className={isDark ? '' : 'is-active'} />
      <Moon size={17} className={isDark ? 'is-active' : ''} />
    </button>
  );
}