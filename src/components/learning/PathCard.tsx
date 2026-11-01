import { useEffect } from 'react';
import type { Roadmap } from '../../types';
import { stepResource } from '../../data/resources';

const BRAND_ICONS = new Set(['fa-angular', 'fa-python']);
// Older Font Awesome alias names -> canonical names.
const ICON_ALIASES: Record<string, string> = {
  'fa-coffee': 'fa-mug-saucer',
  'fa-project-diagram': 'fa-diagram-project',
};

function iconClass(icon: string): string {
  const name = ICON_ALIASES[icon] ?? icon;
  return `${BRAND_ICONS.has(name) ? 'fa-brands' : 'fa-solid'} ${name}`;
}

export default function PathCard({
  path,
  onView,
}: {
  path: Roadmap;
  onView: (id: string) => void;
}) {
  return (
    <article className="path-card">
      <i className={`path-icon ${iconClass(path.icon)}`} aria-hidden="true" />
      <h3>{path.title}</h3>
      <p>{path.desc}</p>
      <button type="button" className="path-btn" onClick={() => onView(path.id)}>
        View Roadmap
      </button>
    </article>
  );
}

export function RoadmapModal({
  roadmap,
  onClose,
}: {
  roadmap: Roadmap | null;
  onClose: () => void;
}) {
  const isOpen = roadmap !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!roadmap) return null;

  return (
    <div
      className="roadmap-modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <button type="button" className="close-modal" onClick={onClose} aria-label="Close roadmap">
          &times;
        </button>
        <h2 id="modalTitle">{roadmap.title}</h2>
        <ol className="roadmap-steps">
          {roadmap.steps.map((step, index) => {
            const resource = stepResource(step);
            return (
              <li key={`${roadmap.id}-${index}`}>
                <span className="step-num">{index + 1}</span>
                <span className="step-text">{step}</span>
                <a
                  className="step-link"
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${resource.curated ? 'Open docs for' : 'Search resources for'} ${step}`}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                  {resource.curated ? 'Docs' : 'Search'}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
