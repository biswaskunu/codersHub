import type { Roadmap, Snippet } from '../types';

export function filterSnippets(items: Snippet[], query: string, lang: string): Snippet[] {
  const q = query.trim().toLowerCase();
  return items.filter((snip) => {
    const matchesQuery =
      !q ||
      snip.title.toLowerCase().includes(q) ||
      snip.description.toLowerCase().includes(q) ||
      snip.language.toLowerCase().includes(q);
    const matchesLang = lang === 'All' || snip.language === lang;
    return matchesQuery && matchesLang;
  });
}

export function filterRoadmaps(items: Roadmap[], query: string): Roadmap[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (path) => path.title.toLowerCase().includes(q) || path.desc.toLowerCase().includes(q),
  );
}
