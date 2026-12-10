import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the LearnMate AI shell, navigation links, and welcome heading', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          statusCode: 200,
          success: true,
          message: 'Server is healthy',
          data: {
            status: 'ok',
            environment: 'test',
            timestamp: '2026-12-10T00:00:00.000Z',
          },
        }),
      }),
    );

    render(<App />);

    expect(screen.getAllByText('LearnMate AI').length).toBeGreaterThan(0);
    expect(screen.getByText('Welcome to LearnMate AI')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tasks' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Goals' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Roadmaps' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'AI Mentor' })).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('API Online (test)')).toBeInTheDocument();
    });
  });
});
