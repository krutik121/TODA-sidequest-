import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import type { Task } from '@/services/tasksService';
import { dateInputToIso, isoToDateInput } from './utils';
import { taskFormSchema, type TaskFormValues } from './validation';

interface TaskFormDialogProps {
  open: boolean;
  task?: Task | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (values: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    status: 'todo' | 'in_progress' | 'completed';
    dueDate: string | null;
    category: string;
  }) => void;
}

export function TaskFormDialog({
  open,
  task,
  isSubmitting,
  onClose,
  onSubmit,
}: TaskFormDialogProps) {
  const isEditing = Boolean(task);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      status: 'todo',
      dueDate: '',
      category: 'general',
    },
  });

  React.useEffect(() => {
    if (!open) return;
    if (task) {
      reset({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        status: task.status,
        dueDate: isoToDateInput(task.dueDate),
        category: task.category || 'general',
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'medium',
        status: 'todo',
        dueDate: '',
        category: 'general',
      });
    }
  }, [open, task, reset]);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isSubmitting, onClose]);

  if (!open) return null;

  const handleFormSubmit = (values: TaskFormValues) => {
    onSubmit({
      title: values.title.trim(),
      description: (values.description || '').trim(),
      priority: values.priority,
      status: values.status,
      dueDate: dateInputToIso(values.dueDate || ''),
      category: (values.category || '').trim() || 'general',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-dialog-title"
    >
      <div className="w-full max-w-lg rounded-xl border border-border bg-card shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="task-dialog-title" className="text-lg font-semibold text-foreground">
            {isEditing ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 p-5" noValidate>
          <div className="space-y-1.5">
            <label htmlFor="task-title" className="block text-sm font-medium text-foreground">
              Title <span className="text-rose-600">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              placeholder="e.g., Practice TypeScript generics"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              {...register('title')}
            />
            {errors.title && (
              <p className="text-xs text-rose-600" role="alert">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="task-description" className="block text-sm font-medium text-foreground">
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              placeholder="Optional notes or details..."
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
              {...register('description')}
            />
            {errors.description && (
              <p className="text-xs text-rose-600" role="alert">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="task-priority" className="block text-sm font-medium text-foreground">
                Priority
              </label>
              <select
                id="task-priority"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                {...register('priority')}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-status" className="block text-sm font-medium text-foreground">
                Status
              </label>
              <select
                id="task-status"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                {...register('status')}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="task-due-date" className="block text-sm font-medium text-foreground">
                Due Date
              </label>
              <input
                id="task-due-date"
                type="date"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                {...register('dueDate')}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="task-category" className="block text-sm font-medium text-foreground">
                Category
              </label>
              <input
                id="task-category"
                type="text"
                placeholder="general"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                {...register('category')}
              />
              {errors.category && (
                <p className="text-xs text-rose-600" role="alert">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Task'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
