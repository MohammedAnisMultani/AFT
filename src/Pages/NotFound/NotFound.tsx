import { Link } from 'react-router';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>This page doesn't exist or has moved.</p>
      <Link to="/">Go to home page</Link>
    </section>
  );
}