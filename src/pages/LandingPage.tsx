import { Link } from "react-router-dom";
import "../styles/landing.css";

const destinations = [
  {
    number: "01",
    title: "Roadmaps",
    description:
      "Follow a clear path through the topics, tools and skills that shape a developer.",
    href: "/roadmaps",
    action: "Explore roadmaps",
    tag: "STRUCTURED LEARNING",
  },
  {
    number: "02",
    title: "Playground",
    description:
      "Challenge friends in fast-paced, real-time computer science Q&A matches.",
    href: "/playground",
    action: "Discover the playground",
    tag: "MULTIPLAYER Q&A",
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-brand" aria-label="Coder's Hub home">
            <span className="brand-mark" aria-hidden="true">
              C.
            </span>
            <span>CODER&apos;S HUB</span>
          </Link>
          <nav className="landing-nav-links" aria-label="Main navigation">
            <Link to="/roadmaps">Roadmaps</Link>
            <Link to="/playground">Playground</Link>
          </nav>
          <span className="landing-signin">LEARN / COMPETE / GROW</span>
        </div>
      </header>
      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> A SPACE FOR CURIOUS DEVELOPERS
            </p>
            <h1>
              Make room for
              <br />
              <span>better</span> thinking.
            </h1>
            <p className="landing-intro">
              Find direction for what you want to learn. Put your knowledge to
              the test. Keep getting better at building.
            </p>
            <div className="landing-actions">
              <Link
                to="/playground"
                className="landing-button landing-button-primary"
              >
                Enter the playground <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/roadmaps" className="landing-text-link">
                Explore roadmaps <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <aside
            className="landing-hero-art"
            aria-label="Learn, compete, and grow"
          >
            <div className="hero-art-topline">
              <span>INDEPENDENTLY CURIOUS</span>
              <span>EST. FOR BUILDERS</span>
            </div>
            <div className="hero-art-monogram" aria-hidden="true">
              C<span>H</span>
            </div>
            <div className="hero-art-caption">
              <span className="caption-index">[ 001 — 002 ]</span>
              <div>
                <p>LEARN / COMPETE / GROW</p>
                <span>A better way to find your next step.</span>
              </div>
            </div>
            <span className="hero-art-orbit" aria-hidden="true" />
          </aside>
          <div className="landing-hero-footnote">
            <span>FOR THE PROCESS, NOT JUST THE PRODUCT.</span>
            <span>
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </span>
          </div>
        </section>
        <section className="landing-discover" aria-labelledby="discover-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TWO WAYS TO MOVE FORWARD</p>
              <h2 id="discover-title">
                Learn with intent.
                <br />
                Compete with <em>purpose.</em>
              </h2>
            </div>
            <p className="section-heading-note">
              A focused space to build your foundations and challenge what you
              know. No noise, just useful ways to grow.
            </p>
          </div>
          <div className="destination-grid">
            {destinations.map((destination) => (
              <article className="destination-card" key={destination.number}>
                <div className="destination-card-top">
                  <span className="destination-number">
                    {destination.number}
                  </span>
                  <span className="destination-tag">{destination.tag}</span>
                </div>
                <div className="destination-card-body">
                  <h3>{destination.title}</h3>
                  <p>{destination.description}</p>
                </div>
                <Link to={destination.href} className="destination-link">
                  {destination.action} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="landing-footer">
        <Link to="/" className="landing-brand">
          <span className="brand-mark" aria-hidden="true">
            C.
          </span>
          <span>CODER&apos;S HUB</span>
        </Link>
        <p>Made for the ones who keep figuring things out.</p>
        <div className="footer-explore">
          <Link to="/roadmaps">Roadmaps</Link>
          <span>·</span>
          <Link to="/playground">Playground</Link>
        </div>
      </footer>
    </div>
  );
}
