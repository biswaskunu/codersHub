import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="site-brand">
        <span className="brand-mark">C.</span> CODER&apos;S HUB
      </Link>
      <p>Made for the ones who keep figuring things out.</p>
      <div>
        <Link to="/roadmaps">Roadmaps</Link>
        <span>·</span>
        <Link to="/playground">Playground</Link>
      </div>
    </footer>
  );
}
