import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the LearnMate AI shell and welcome heading', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          statusCode: 200,
          success: true,
          message: 'Server is healthy',
          data: { status: 'ok', environment: 'test', timestamp: '2026-12-10T00:00:00.000Z' },
        }),
      }),
    );

    render(<App />);

    expect(screen.getByText('LearnMate AI')).toBeInTheDocument();
    expect(screen.getByText('Welcome to LearnMate AI')).toBeInTheDocument();
  });
});
