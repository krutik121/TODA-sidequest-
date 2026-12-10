import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/services/apiClient';

interface HealthData {
  status: string;
  environment: string;
  timestamp: string;
}

export function HomePage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['health'],
    queryFn: () => apiRequest<HealthData>('/health'),
    retry: false,
  });

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome to LearnMate AI
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Set learning goals, generate AI roadmaps, manage tasks, and track your
          progress.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium">
          <span className="text-slate-500">API Status:</span>
          {isLoading && <span className="text-amber-600">Checking...</span>}
          {isError && (
            <span className="text-rose-600">Offline (start server on :5000)</span>
          )}
          {data && (
            <span className="text-emerald-600">
              {data.data.status.toUpperCase()} ({data.data.environment})
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
