import { Outlet } from 'react-router-dom';
import { APP_NAME } from '@/lib/constants';

/**
 * Top-level responsive application shell.
 */
export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            {APP_NAME}
          </span>
          <span className="text-xs font-medium text-slate-500">
            Local AI Productivity
          </span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
