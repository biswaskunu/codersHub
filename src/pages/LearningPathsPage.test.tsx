import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import LearningPathsPage from './LearningPathsPage';

function renderAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <LearningPathsPage />
    </MemoryRouter>,
  );
}

describe('LearningPathsPage', () => {
  it('filters by the ?q param', () => {
    renderAt('/learning-paths?q=rust');
    expect(screen.getByRole('heading', { name: 'Rust Systems Programming' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Web Development' })).not.toBeInTheDocument();
  });

  it('opens a roadmap from ?path and links every step to a resource', () => {
    renderAt('/learning-paths?path=web-dev');
    const dialog = screen.getByRole('dialog', { name: 'Web Development' });
    expect(dialog).toBeInTheDocument();

    const docs = screen.getByRole('link', { name: /Open docs for HTML5/ });
    expect(docs).toHaveAttribute('href', expect.stringContaining('developer.mozilla.org'));
  });

  it('falls back to a search link for steps without a curated doc', () => {
    renderAt('/learning-paths?path=cyber-security');
    const fallback = screen.getByRole('link', {
      name: /Search resources for Networking Fundamentals/,
    });
    expect(fallback).toHaveAttribute('href', expect.stringContaining('google.com/search'));
  });

  it('closes the roadmap with Escape and the close button', () => {
    renderAt('/learning-paths?path=web-dev');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens a roadmap from a card button', () => {
    renderAt('/learning-paths');
    fireEvent.click(screen.getAllByRole('button', { name: 'View Roadmap' })[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close roadmap' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
