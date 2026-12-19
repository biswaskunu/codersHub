import type { Roadmap } from "../types";

export function filterRoadmaps(items: Roadmap[], query: string): Roadmap[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (path) =>
      path.title.toLowerCase().includes(q) ||
      path.desc.toLowerCase().includes(q),
  );
}
