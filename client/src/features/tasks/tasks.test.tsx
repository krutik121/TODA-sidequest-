import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider } from '@/components/ui/toast';
import { tasksService, type Task } from '@/services/tasksService';
import { TasksPage } from './TasksPage';
import { isTaskDueToday, isTaskOverdue } from './utils';
import { taskFormSchema } from './validation';

function renderTasksPage() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <ToastProvider>
        <TasksPage />
      </ToastProvider>
    </QueryClientProvider>,
  );
}

const sampleTasks: Task[] = [
  {
    _id: '1',
    title: 'Finish React tests',
    description: 'Write unit tests for TasksPage',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-12-01T23:59:59.000Z',
    category: 'frontend',
    tags: [],
    goalId: null,
    completedAt: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    _id: '2',
    title: 'Completed task',
    description: '',
    status: 'completed',
    priority: 'low',
    dueDate: '2026-12-01T23:59:59.000Z',
    category: 'general',
    tags: [],
    goalId: null,
    completedAt: '2026-12-02T10:00:00.000Z',
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-02T10:00:00.000Z',
  },
];

describe('tasks utils & validation', () => {
  it('detects overdue tasks only when not completed and due before today', () => {
    const now = new Date(2026, 11, 11, 12, 0, 0);
    expect(
      isTaskOverdue(
        { dueDate: new Date(2026, 11, 10, 23, 59, 59).toISOString(), status: 'todo' },
        now,
      ),
    ).toBe(true);
    expect(
      isTaskOverdue(
        { dueDate: new Date(2026, 11, 10, 23, 59, 59).toISOString(), status: 'completed' },
        now,
      ),
    ).toBe(false);
    expect(
      isTaskOverdue(
        { dueDate: new Date(2026, 11, 11, 23, 59, 59).toISOString(), status: 'todo' },
        now,
      ),
    ).toBe(false);
  });

  it('detects tasks due today', () => {
    const now = new Date(2026, 11, 11, 12, 0, 0);
    expect(
      isTaskDueToday(
        { dueDate: new Date(2026, 11, 11, 23, 59, 59).toISOString() },
        now,
      ),
    ).toBe(true);
    expect(
      isTaskDueToday(
        { dueDate: new Date(2026, 11, 12, 23, 59, 59).toISOString() },
        now,
      ),
    ).toBe(false);
  });

  it('validates taskFormSchema title requirement', () => {
    const invalid = taskFormSchema.safeParse({ title: '   ' });
    expect(invalid.success).toBe(false);

    const valid = taskFormSchema.safeParse({ title: 'Read docs', priority: 'high' });
    expect(valid.success).toBe(true);
  });
});

describe('TasksPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders tasks with overdue and high-priority badges', async () => {
    vi.spyOn(tasksService, 'list').mockResolvedValue({
      items: sampleTasks,
      pagination: { page: 1, limit: 20, total: 2, totalPages: 1 },
    });

    renderTasksPage();

    await waitFor(() => {
      expect(screen.getByText('Finish React tests')).toBeInTheDocument();
    });

    expect(screen.getByText('Overdue')).toBeInTheDocument();
    expect(screen.getAllByText('High Priority').length).toBeGreaterThan(0);
    expect(screen.getByText('Completed task')).toBeInTheDocument();
  });

  it('validates required title in New Task dialog', async () => {
    vi.spyOn(tasksService, 'list').mockResolvedValue({
      items: [],
      pagination: { page: 1, limit: 20, total: 0, totalPages: 1 },
    });

    renderTasksPage();

    await waitFor(() => {
      expect(screen.getByText('No tasks yet')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /new task/i }));
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /create task/i }));

    await waitFor(() => {
      expect(screen.getByText('Title is required')).toBeInTheDocument();
    });
  });
});
