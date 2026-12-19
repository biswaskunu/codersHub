import { Link } from "react-router-dom";
import "../styles/playground.css";

const matchRules = [
  {
    number: "01",
    title: "Join a room",
    detail: "Enter a private room code or create a room with friends.",
  },
  {
    number: "02",
    title: "Think under pressure",
    detail:
      "Answer advanced computer science questions before the clock runs out.",
  },
  {
    number: "03",
    title: "Climb the leaderboard",
    detail:
      "Earn points for correct answers and speed. Review the results after each round.",
  },
];

export default function PlaygroundPage() {
  return (
    <div className="playground-page">
      <header className="subpage-nav">
        <Link to="/" className="site-brand">
          <span className="brand-mark">C.</span> CODER&apos;S HUB
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/roadmaps">Roadmaps</Link>
          <Link to="/playground" aria-current="page">
            Playground
          </Link>
        </nav>
        <Link to="/" className="nav-back">
          Home ↗
        </Link>
      </header>

      <main className="playground-main">
        <section className="playground-hero">
          <p className="eyebrow">
            <span /> THE COMPETITIVE SIDE OF LEARNING
          </p>
          <div className="playground-heading-row">
            <div>
              <p className="playground-index">PLAYGROUND / 001</p>
              <h1>
                Knowledge is better
                <br />
                <em>under pressure.</em>
              </h1>
            </div>
            <div className="playground-status">
              <span className="status-dot" /> IN DEVELOPMENT
            </div>
          </div>
          <p className="playground-lede">
            A real-time multiplayer Q&amp;A arena for developers. Challenge your
            friends, test your fundamentals, and see where you stand.
          </p>
          <div className="playground-hero-meta">
            <span>01 — 10 PLAYERS</span>
            <span>10 QUESTIONS</span>
            <span>30 SECONDS / QUESTION</span>
          </div>
        </section>

        <section className="playground-preview" aria-label="Match preview">
          <div className="preview-topline">
            <span>LIVE MATCH / PREVIEW</span>
            <span>ROUND 01 OF 10</span>
          </div>
          <div className="preview-question">
            <span className="question-label">SAMPLE QUESTION</span>
            <h2>
              Which data structure is commonly used to implement a priority
              queue?
            </h2>
          </div>
          <div className="preview-options">
            <div>
              <span>A</span> Stack
            </div>
            <div>
              <span>B</span> Heap
            </div>
            <div>
              <span>C</span> Queue
            </div>
            <div>
              <span>D</span> Linked list
            </div>
          </div>
          <div className="preview-bottom">
            <span>30:00</span>
            <span>
              Illustrative interface · Match functionality is not live yet
            </span>
          </div>
        </section>

        <section className="playground-how" aria-labelledby="how-title">
          <div className="section-intro">
            <p className="eyebrow">HOW A MATCH WORKS</p>
            <h2 id="how-title">
              Quick rounds.
              <br />
              <em>Real competition.</em>
            </h2>
          </div>
          <div className="match-rules">
            {matchRules.map((rule) => (
              <article className="match-rule" key={rule.number}>
                <span>{rule.number}</span>
                <div>
                  <h3>{rule.title}</h3>
                  <p>{rule.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="playground-footnote">
          <span>BUILT FOR CURIOUS MINDS.</span>
          <Link to="/roadmaps">Explore roadmaps first ↗</Link>
        </div>
      </main>
    </div>
  );
}
