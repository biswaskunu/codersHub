import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { roadmaps } from '../data/roadmaps';
import PathCard, { RoadmapModal } from '../components/learning/PathCard';
import Footer from '../components/layout/Footer';
import { filterRoadmaps } from '../utils/filters';
import { useQueryParam } from '../hooks/useQueryParam';
import '../styles/learning-paths.css';

export default function LearningPathsPage() {
  const navigate = useNavigate();
  // ?q=<search>&path=<roadmap id> keep the view shareable and refresh-safe.
  const [query, setQuery] = useQueryParam('q');
  const [activeId, setActiveId] = useQueryParam('path');

  const filtered = useMemo(() => filterRoadmaps(roadmaps, query), [query]);

  const activeRoadmap = useMemo(
    () => roadmaps.find((item) => item.id === activeId) ?? null,
    [activeId],
  );

  return (
    <div className="learning-page">
      <header className="site-header">
        <Link to="/" className="logo-link">
          <h1 className="logo">CODER&apos;S HUB</h1>
        </Link>

        <div className="search" role="search">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <input
            type="search"
            className="search-bar"
            placeholder="Search"
            aria-label="Search learning paths"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <button type="button" className="back" onClick={() => navigate(-1)}>
          Back
        </button>
      </header>

      <main>
        <section className="page-header">
          <div className="container">
            <h2>Explore Learning Paths</h2>
            <p>Choose your journey and follow a structured roadmap to master a new skill.</p>
          </div>
        </section>

        <section className="learning-paths-section container" aria-label="Learning paths">
          <div className="path-cards">
            {filtered.map((path) => (
              <PathCard key={path.id} path={path} onView={setActiveId} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="no-results">No learning paths match your search.</p>
          )}
        </section>
      </main>

      <RoadmapModal roadmap={activeRoadmap} onClose={() => setActiveId('')} />

      <Footer />
    </div>
  );
}
