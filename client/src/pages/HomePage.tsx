import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CheckCircle2,
  CheckSquare,
  Clock,
  ListTodo,
  Map,
  Target,
} from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { LoadingState } from '@/components/shared/LoadingState';
import { PageHeader } from '@/components/shared/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useTasksQuery, useToggleTaskMutation } from '@/features/tasks/hooks';
import { isTaskDueToday, isTaskOverdue } from '@/features/tasks/utils';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const MODULES = [
  {
    title: 'Tasks',
    description: 'Manage daily tasks, priorities, due dates, and completion status.',
    to: ROUTES.TASKS,
    icon: CheckSquare,
    status: 'Ready',
    variant: 'success' as const,
  },
  {
    title: 'Learning Goals',
    description: 'Define target skills, weekly study hours, and target dates.',
    to: ROUTES.GOALS,
    icon: Target,
    status: 'Awaiting API',
    variant: 'secondary' as const,
  },
  {
    title: 'AI Roadmaps',
    description: 'Generate structured learning phases and convert subtasks into tasks.',
    to: ROUTES.ROADMAPS,
    icon: Map,
    status: 'Awaiting API',
    variant: 'secondary' as const,
  },
  {
    title: 'AI Mentor',
    description: 'Ask your local Gemma 3 mentor for explanations and next steps.',
    to: ROUTES.MENTOR,
    icon: Bot,
    status: 'Awaiting API',
    variant: 'secondary' as const,
  },
] as const;

export function HomePage() {
  const { data, isLoading, isError, error, refetch } = useTasksQuery({
    limit: 100,
    sortBy: 'dueDate',
    sortOrder: 'asc',
  });
  const toggleMutation = useToggleTaskMutation();

  const tasks = data?.items ?? [];
  const totalCount = data?.pagination?.total ?? tasks.length;
  const doneCount = tasks.filter((t) => t.status === 'completed').length;
  const pendingCount = tasks.filter((t) => t.status !== 'completed').length;
  const overdueCount = tasks.filter((t) => isTaskOverdue(t)).length;
  const todaysTasks = tasks.filter((t) => isTaskDueToday(t));

  const stats = [
    {
      label: 'Total Tasks',
      value: totalCount,
      icon: ListTodo,
      tone: 'text-primary bg-primary/10',
    },
    {
      label: 'Done',
      value: doneCount,
      icon: CheckCircle2,
      tone: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Pending',
      value: pendingCount,
      icon: Clock,
      tone: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Overdue',
      value: overdueCount,
      icon: AlertCircle,
      tone: 'text-rose-600 bg-rose-50',
    },
  ];

  return (
    <section className="space-y-6">
      <PageHeader
        title="Welcome to LearnMate AI"
        description="Set learning goals, generate AI roadmaps, manage tasks, and track your progress locally."
        actions={
          <Link to={ROUTES.TASKS}>
            <Button type="button" size="sm">
              Open Tasks
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      {/* Task Counts */}
      {isLoading ? (
        <LoadingState message="Loading task summary..." />
      ) : isError ? (
        <ErrorState
          title="Could not load task summary"
          message={error instanceof Error ? error.message : 'Please try again.'}
          onRetry={() => void refetch()}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ label, value, icon: Icon, tone }) => (
              <Card key={label}>
                <CardContent className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{label}</p>
                    <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
                  </div>
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-lg',
                      tone,
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Today's Tasks */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Today&apos;s Tasks</CardTitle>
                <CardDescription>Tasks due today</CardDescription>
              </div>
              <Link
                to={ROUTES.TASKS}
                className="text-xs font-medium text-primary hover:underline"
              >
                View all
              </Link>
            </CardHeader>
            <CardContent>
              {todaysTasks.length === 0 ? (
                <EmptyState
                  title="No tasks due today"
                  description="Tasks with today's due date will appear here."
                  className="p-6"
                />
              ) : (
                <ul className="divide-y divide-border">
                  {todaysTasks.map((task) => {
                    const isCompleted = task.status === 'completed';
                    return (
                      <li
                        key={task._id}
                        className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            disabled={
                              toggleMutation.isPending &&
                              toggleMutation.variables === task._id
                            }
                            onChange={() => toggleMutation.mutate(task._id)}
                            aria-label={`Toggle "${task.title}"`}
                            className="h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-primary"
                          />
                          <span
                            className={cn(
                              'truncate text-sm font-medium text-foreground',
                              isCompleted && 'line-through text-muted-foreground',
                            )}
                          >
                            {task.title}
                          </span>
                        </div>
                        {task.priority === 'high' && (
                          <Badge variant="destructive">High</Badge>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Module Overview */}
      <div className="grid gap-4 sm:grid-cols-2">
        {MODULES.map(({ title, description, to, icon: Icon, status, variant }) => (
          <Link key={to} to={to} className="group block">
            <Card className="h-full transition-colors group-hover:border-primary/50">
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </div>
                <Badge variant={variant}>{status}</Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>{description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
