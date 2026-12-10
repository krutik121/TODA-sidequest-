import * as React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Bot,
  CheckSquare,
  LayoutDashboard,
  Map,
  Menu,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { HealthStatusIndicator } from '@/components/shared/HealthStatusIndicator';
import { APP_NAME, APP_TAGLINE, ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: ROUTES.TASKS, label: 'Tasks', icon: CheckSquare, end: false },
  { to: ROUTES.GOALS, label: 'Goals', icon: Target, end: false },
  { to: ROUTES.ROADMAPS, label: 'Roadmaps', icon: Map, end: false },
  { to: ROUTES.MENTOR, label: 'AI Mentor', icon: Bot, end: false },
] as const;

/**
 * Top-level responsive application shell with sidebar navigation and health status.
 */
export function RootLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-tight text-foreground">
                {APP_NAME}
              </span>
              <span className="block text-[11px] text-muted-foreground">
                {APP_TAGLINE}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-4 border-t border-border">
        <HealthStatusIndicator />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground lg:flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-border lg:bg-card">
        {navContent}
      </aside>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card shadow-xl">
            {navContent}
          </aside>
        </div>
      )}

      <div className="flex min-h-screen flex-1 flex-col lg:pl-64">
        {/* Mobile/tablet top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-border bg-card px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-base font-bold tracking-tight text-foreground">
              {APP_NAME}
            </span>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {APP_TAGLINE}
          </span>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
