import { describe, expect, it } from 'vitest';
import type { Roadmap, Snippet } from '../types';
import { filterRoadmaps, filterSnippets } from './filters';

const snippets: Snippet[] = [
  { title: 'Binary Search', language: 'Java', description: 'Search a sorted array.', code: '' },
  { title: 'FizzBuzz', language: 'Python', description: 'Classic warm-up.', code: '' },
  { title: 'Quick Sort', language: 'C++', description: 'Recursive sort.', code: '' },
];

const roadmaps: Roadmap[] = [
  { id: 'a', title: 'Web Development', desc: 'HTML and CSS.', icon: 'fa-code', steps: [] },
  { id: 'b', title: 'Go Backend', desc: 'Concurrent servers.', icon: 'fa-server', steps: [] },
];

describe('filterSnippets', () => {
  it('returns everything for an empty query and "All"', () => {
    expect(filterSnippets(snippets, '', 'All')).toHaveLength(3);
  });

  it('matches title, description and language case-insensitively', () => {
    expect(filterSnippets(snippets, 'FIZZ', 'All').map((s) => s.title)).toEqual(['FizzBuzz']);
    expect(filterSnippets(snippets, 'sorted', 'All').map((s) => s.title)).toEqual([
      'Binary Search',
    ]);
    expect(filterSnippets(snippets, 'c++', 'All').map((s) => s.title)).toEqual(['Quick Sort']);
  });

  it('combines the language chip with the query', () => {
    expect(filterSnippets(snippets, 'sort', 'Java').map((s) => s.title)).toEqual(['Binary Search']);
    expect(filterSnippets(snippets, 'sort', 'Python')).toHaveLength(0);
  });

  it('ignores surrounding whitespace in the query', () => {
    expect(filterSnippets(snippets, '  fizz  ', 'All')).toHaveLength(1);
  });
});

describe('filterRoadmaps', () => {
  it('returns all roadmaps for an empty query', () => {
    expect(filterRoadmaps(roadmaps, '   ')).toHaveLength(2);
  });

  it('matches title or description', () => {
    expect(filterRoadmaps(roadmaps, 'css').map((r) => r.id)).toEqual(['a']);
    expect(filterRoadmaps(roadmaps, 'go').map((r) => r.id)).toEqual(['b']);
  });
});
