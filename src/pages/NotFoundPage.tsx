import { useEffect } from "react";
import { Link } from "react-router-dom";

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
        That route doesn&apos;t exist. Let&apos;s get you back on track.
      </p>
      <div className="notfound-actions">
        <Link to="/" className="nf-btn">
          Home
        </Link>
        <Link to="/roadmaps" className="nf-btn">
          Roadmaps
        </Link>
        <Link to="/playground" className="nf-btn">
          Playground
        </Link>
      </div>
    </main>
  );
}
