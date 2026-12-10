import { useQuery } from '@tanstack/react-query';
import { Activity, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { HEALTH_POLL_INTERVAL_MS } from '@/lib/constants';
import { healthService } from '@/services/healthService';

export function HealthStatusIndicator() {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['health'],
    queryFn: () => healthService.getHealth(),
    refetchInterval: HEALTH_POLL_INTERVAL_MS,
    retry: false,
  });

  if (isLoading) {
    return (
      <Badge variant="warning" className="w-full justify-between py-1.5 px-3">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 animate-pulse" />
          API: Checking...
        </span>
      </Badge>
    );
  }

  if (isError || !data?.success) {
    return (
      <div className="flex items-center justify-between gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-500" />
          API Offline
        </span>
        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          aria-label="Retry API health check"
          className="rounded p-0.5 hover:bg-rose-100 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        API Online ({data.data.environment})
      </span>
      <button
        type="button"
        onClick={() => void refetch()}
        disabled={isFetching}
        aria-label="Refresh API health status"
        className="rounded p-0.5 hover:bg-emerald-100 disabled:opacity-50"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
}
