import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found - CODER'S HUB";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main className="notfound">
      <p className="notfound-code">404</p>
      <h1>Page not found</h1>
      <p className="notfound-text">
        {'// Error: this route does not exist. Only God knows where it went.'}
      </p>
      <div className="notfound-actions">
        <Link to="/" className="nf-btn">
          Home
        </Link>
        <Link to="/menu" className="nf-btn">
          Menu
        </Link>
      </div>
    </main>
  );
}
