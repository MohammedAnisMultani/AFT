import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Scrolls to the #section, or to the top of a new page
export default function ScrollManager() {
  const { hash, key } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [hash, key]);

  return null;
}