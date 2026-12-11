import { Calendar, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Task, TaskPriority } from '@/services/tasksService';
import { formatDueDate, isTaskOverdue } from './utils';

interface TaskItemProps {
  task: Task;
  isToggling?: boolean;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const PRIORITY_BADGE_MAP: Record<
  TaskPriority,
  { label: string; variant: 'destructive' | 'warning' | 'secondary' }
> = {
  high: { label: 'High Priority', variant: 'destructive' },
  medium: { label: 'Medium', variant: 'warning' },
  low: { label: 'Low', variant: 'secondary' },
};

export function TaskItem({
  task,
  isToggling = false,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const isCompleted = task.status === 'completed';
  const overdue = isTaskOverdue(task);
  const priorityInfo = PRIORITY_BADGE_MAP[task.priority];

  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-xs transition-colors sm:flex-row sm:items-start sm:justify-between',
        isCompleted && 'bg-slate-50/70',
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <input
          type="checkbox"
          checked={isCompleted}
          disabled={isToggling}
          onChange={() => onToggle(task)}
          aria-label={
            isCompleted
              ? `Mark "${task.title}" as to do`
              : `Mark "${task.title}" as completed`
          }
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-border text-primary accent-primary focus:ring-2 focus:ring-ring"
        />

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={cn(
                'text-sm font-semibold text-foreground',
                isCompleted && 'line-through text-muted-foreground',
              )}
            >
              {task.title}
            </h3>

            {overdue && <Badge variant="destructive">Overdue</Badge>}

            <Badge variant={priorityInfo.variant}>{priorityInfo.label}</Badge>

            {task.status === 'in_progress' && (
              <Badge variant="default">In Progress</Badge>
            )}
          </div>

          {task.description && (
            <p
              className={cn(
                'text-xs text-muted-foreground',
                isCompleted && 'line-through',
              )}
            >
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {task.dueDate && (
              <span
                className={cn(
                  'inline-flex items-center gap-1',
                  overdue && 'font-medium text-rose-600',
                )}
              >
                <Calendar className="h-3.5 w-3.5" />
                Due {formatDueDate(task.dueDate)}
              </span>
            )}
            {task.category && task.category !== 'general' && (
              <span className="rounded-md bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                {task.category}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-end gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
        >
          <Pencil className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only">Edit</span>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onDelete(task)}
          aria-label={`Delete "${task.title}"`}
          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only">Delete</span>
        </Button>
      </div>
    </div>
  );
}
