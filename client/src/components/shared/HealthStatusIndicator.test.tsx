import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HealthStatusIndicator } from './HealthStatusIndicator';

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>,
  );
}

describe('HealthStatusIndicator', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows online status when health endpoint succeeds', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          statusCode: 200,
          success: true,
          data: { status: 'ok', environment: 'development', timestamp: '' },
        }),
      }),
    );

    renderWithQuery(<HealthStatusIndicator />);

    expect(screen.getByText('API: Checking...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('API Online (development)')).toBeInTheDocument();
    });
  });

  it('shows offline status when health endpoint fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Network error')),
    );

    renderWithQuery(<HealthStatusIndicator />);

    await waitFor(() => {
      expect(screen.getByText('API Offline')).toBeInTheDocument();
    });
  });
});
