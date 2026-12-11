import { apiRequest } from '@/services/apiClient';

export type TaskStatus = 'todo' | 'in_progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskSortField =
  | 'createdAt'
  | 'updatedAt'
  | 'dueDate'
  | 'priority'
  | 'title';
export type SortOrder = 'asc' | 'desc';

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  category: string;
  tags: string[];
  goalId: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TasksPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedTasksData {
  items: Task[];
  pagination: TasksPagination;
}

export interface ListTasksParams {
  search?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  sortBy?: TaskSortField;
  sortOrder?: SortOrder;
  page?: number;
  limit?: number;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string | null;
  category?: string;
}

export type UpdateTaskPayload = Partial<CreateTaskPayload>;

function buildQueryString(params: ListTasksParams = {}): string {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  return qs ? `?${qs}` : '';
}

export const tasksService = {
  list: async (params: ListTasksParams = {}): Promise<PaginatedTasksData> => {
    const res = await apiRequest<PaginatedTasksData>(
      `/tasks${buildQueryString(params)}`,
    );
    return res.data;
  },

  getById: async (id: string): Promise<Task> => {
    const res = await apiRequest<Task>(`/tasks/${id}`);
    return res.data;
  },

  create: async (payload: CreateTaskPayload): Promise<Task> => {
    const res = await apiRequest<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  update: async (id: string, payload: UpdateTaskPayload): Promise<Task> => {
    const res = await apiRequest<Task>(`/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    return res.data;
  },

  toggle: async (id: string): Promise<Task> => {
    const res = await apiRequest<Task>(`/tasks/${id}/toggle`, {
      method: 'PATCH',
    });
    return res.data;
  },

  remove: async (id: string): Promise<Task> => {
    const res = await apiRequest<Task>(`/tasks/${id}`, {
      method: 'DELETE',
    });
    return res.data;
  },
};
