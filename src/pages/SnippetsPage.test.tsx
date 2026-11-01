import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import SnippetsPage from './SnippetsPage';

function renderAt(url: string) {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <SnippetsPage />
    </MemoryRouter>,
  );
}

describe('SnippetsPage', () => {
  it('restores search and language filter from the URL', () => {
    renderAt('/snippets?lang=Python&q=fib');
    expect(screen.getByRole('heading', { name: 'Fibonacci Sequence' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Binary Search' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('Search snippets')).toHaveValue('fib');
  });

  it('falls back to "All" for an unknown language param', () => {
    renderAt('/snippets?lang=Cobol');
    expect(screen.getByRole('button', { name: 'All' })).toHaveClass('active');
  });

  it('filters when a chip is clicked and when typing', () => {
    renderAt('/snippets');
    fireEvent.click(screen.getByRole('button', { name: 'Java' }));
    expect(screen.getByRole('heading', { name: 'Binary Search' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Fibonacci Sequence' })).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Search snippets'), { target: { value: 'zzzz' } });
    expect(screen.getByText('No snippets match your search.')).toBeInTheDocument();
  });
});
