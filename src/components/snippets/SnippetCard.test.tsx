import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SnippetCard from './SnippetCard';

const snippet = {
  title: 'Hello',
  language: 'Python',
  description: 'Prints a greeting.',
  code: 'print("Hello, World!")',
};

describe('SnippetCard', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders the title, language and highlighted code', () => {
    const { container } = render(<SnippetCard snippet={snippet} />);
    expect(screen.getByRole('heading', { name: 'Hello' })).toBeInTheDocument();
    expect(screen.getByText('Python')).toBeInTheDocument();
    expect(container.querySelector('code.hljs')?.textContent).toBe(snippet.code);
    expect(container.querySelector('.hljs-string')).not.toBeNull();
  });

  it('copies the raw code and shows confirmation', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });

    render(<SnippetCard snippet={snippet} />);
    fireEvent.click(screen.getByRole('button', { name: /copy/i }));

    expect(await screen.findByRole('button', { name: /copied!/i })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(snippet.code);
  });
});
