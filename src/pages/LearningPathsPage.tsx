import { useMemo } from "react";
import { Link } from "react-router-dom";
import { roadmaps } from "../data/roadmaps";
import PathCard, { RoadmapModal } from "../components/learning/PathCard";
import Footer from "../components/layout/Footer";
import { filterRoadmaps } from "../utils/filters";
import { useQueryParam } from "../hooks/useQueryParam";
import "../styles/learning-paths.css";

export default function LearningPathsPage() {
  const [query, setQuery] = useQueryParam("q");
  const [activeId, setActiveId] = useQueryParam("path");
  const filtered = useMemo(() => filterRoadmaps(roadmaps, query), [query]);
  const activeRoadmap = useMemo(
    () => roadmaps.find((item) => item.id === activeId) ?? null,
    [activeId],
  );

  return (
    <div className="learning-page">
      <header className="subpage-nav">
        <Link to="/" className="site-brand">
          <span className="brand-mark">C.</span> CODER&apos;S HUB
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/roadmaps" aria-current="page">
            Roadmaps
          </Link>
          <Link to="/playground">Playground</Link>
        </nav>
        <Link to="/" className="nav-back">
          Home ↗
        </Link>
      </header>
      <main className="roadmaps-main">
        <section className="roadmaps-heading">
          <p className="eyebrow">
            <span /> STRUCTURE YOUR NEXT STEP
          </p>
          <h1>
            Choose a path.
            <br />
            <em>Build your foundation.</em>
          </h1>
          <p>
            Curated learning roadmaps to help you move from concepts to
            practical skills. Search for a topic and open a path to explore its
            steps.
          </p>
          <label className="roadmap-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search roadmaps, tools or topics"
              aria-label="Search roadmaps"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <kbd>/</kbd>
          </label>
        </section>
        <section className="roadmaps-results" aria-label="Roadmaps">
          <div className="roadmaps-results-head">
            <span>THE ROADMAP LIBRARY</span>
            <span>{filtered.length.toString().padStart(2, "0")} PATHS</span>
          </div>
          <div className="path-cards">
            {filtered.map((path) => (
              <PathCard key={path.id} path={path} onView={setActiveId} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="no-results">No roadmaps match your search.</p>
          )}
        </section>
      </main>
      <RoadmapModal roadmap={activeRoadmap} onClose={() => setActiveId("")} />
      <Footer />
    </div>
  );
}
