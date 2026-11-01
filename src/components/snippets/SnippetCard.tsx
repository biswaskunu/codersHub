import { useEffect, useMemo, useRef, useState } from 'react';
import type { Snippet } from '../../types';
import { highlightCode } from '../../utils/highlight';

async function copyText(text: string) {
  // Preferred: async clipboard API (requires secure context + permissions).
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for older browsers / non-secure contexts.
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'absolute';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

export default function SnippetCard({ snippet }: { snippet: Snippet }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const highlighted = useMemo(
    () => highlightCode(snippet.code, snippet.language),
    [snippet.code, snippet.language],
  );

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await copyText(snippet.code);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="snippet-card">
      <div className="card-header">
        <h3>{snippet.title}</h3>
        <span>{snippet.language}</span>
      </div>
      <p className="card-description">{snippet.description}</p>
      <div className="code-block">
        <button
          type="button"
          className={`copy-btn${copied ? ' copied' : ''}`}
          onClick={handleCopy}
          aria-live="polite"
        >
          <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'} aria-hidden="true" />
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <pre>
          {/* highlight.js escapes the source, so the generated markup is safe. */}
          <code className="hljs" dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>
      </div>
    </div>
  );
}

interface FilterChipsProps {
  languages: string[];
  active: string;
  onChange: (lang: string) => void;
}

export function FilterChips({ languages, active, onChange }: FilterChipsProps) {
  return (
    <div className="filter-chips">
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          className={`chip${active === lang ? ' active' : ''}`}
          data-lang={lang}
          onClick={() => onChange(lang)}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
