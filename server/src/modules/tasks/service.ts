import mongoose, { type FilterQuery, type SortOrder as MongooseSortOrder } from 'mongoose';
import { ERROR_CODES } from '../../config/constants.js';
import { ApiError } from '../../utils/ApiError.js';
import { TaskModel, type ITask } from './model.js';
import type {
  CreateTaskInput,
  ListTasksQuery,
  UpdateTaskInput,
} from './validation.js';

export interface TaskListResult {
  items: ITask[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Creates a new task.
 */
export async function createTask(input: CreateTaskInput): Promise<ITask> {
  const isCompleted = input.status === 'completed';

  return TaskModel.create({
    title: input.title,
    description: input.description,
    status: input.status,
    priority: input.priority,
    dueDate: input.dueDate ? new Date(input.dueDate) : null,
    category: input.category,
    tags: input.tags,
    goalId: input.goalId ? new mongoose.Types.ObjectId(input.goalId) : null,
    completedAt: isCompleted ? new Date() : null,
  });
}

/**
 * Lists tasks with search, filters, sorting, and pagination.
 */
export async function listTasks(query: ListTasksQuery): Promise<TaskListResult> {
  const filter: FilterQuery<ITask> = {};

  if (query.status) {
    filter.status = query.status;
  }
  if (query.priority) {
    filter.priority = query.priority;
  }
  if (query.category) {
    filter.category = query.category;
  }
  if (query.tag) {
    filter.tags = query.tag;
  }
  if (query.goalId) {
    filter.goalId = new mongoose.Types.ObjectId(query.goalId);
  }
  if (query.dueAfter || query.dueBefore) {
    filter.dueDate = {};
    if (query.dueAfter) {
      filter.dueDate.$gte = new Date(query.dueAfter);
    }
    if (query.dueBefore) {
      filter.dueDate.$lte = new Date(query.dueBefore);
    }
  }
  if (query.search) {
    const regex = new RegExp(escapeRegex(query.search), 'i');
    filter.$or = [
      { title: regex },
      { description: regex },
      { category: regex },
      { tags: regex },
    ];
  }

  const sortDirection: MongooseSortOrder = query.sortOrder === 'asc' ? 1 : -1;
  const sort: Record<string, MongooseSortOrder> = {
    [query.sortBy]: sortDirection,
  };

  const skip = (query.page - 1) * query.limit;

  const [items, total] = await Promise.all([
    TaskModel.find(filter).sort(sort).skip(skip).limit(query.limit).exec(),
    TaskModel.countDocuments(filter).exec(),
  ]);

  return {
    items,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit) || 1,
    },
  };
}

/**
 * Retrieves a single task by ID.
 */
export async function getTaskById(id: string): Promise<ITask> {
  const task = await TaskModel.findById(id).exec();
  if (!task) {
    throw new ApiError(404, ERROR_CODES.NOT_FOUND, 'Task not found');
  }
  return task;
}

/**
 * Updates an existing task by ID.
 */
export async function updateTask(
  id: string,
  input: UpdateTaskInput,
): Promise<ITask> {
  const updatePayload: Record<string, unknown> = {};

  if (input.title !== undefined) updatePayload.title = input.title;
  if (input.description !== undefined) updatePayload.description = input.description;
  if (input.priority !== undefined) updatePayload.priority = input.priority;
  if (input.category !== undefined) updatePayload.category = input.category;
  if (input.tags !== undefined) updatePayload.tags = input.tags;
  if (input.dueDate !== undefined) {
    updatePayload.dueDate = input.dueDate ? new Date(input.dueDate) : null;
  }
  if (input.goalId !== undefined) {
    updatePayload.goalId = input.goalId
      ? new mongoose.Types.ObjectId(input.goalId)
      : null;
  }
  if (input.status !== undefined) {
    updatePayload.status = input.status;
    updatePayload.completedAt = input.status === 'completed' ? new Date() : null;
  }

  const task = await TaskModel.findByIdAndUpdate(id, updatePayload, {
    new: true,
    runValidators: true,
  }).exec();

  if (!task) {
    throw new ApiError(404, ERROR_CODES.NOT_FOUND, 'Task not found');
  }

  return task;
}

/**
 * Toggles a task between completed and todo.
 */
export async function toggleTaskStatus(id: string): Promise<ITask> {
  const existing = await TaskModel.findById(id).exec();
  if (!existing) {
    throw new ApiError(404, ERROR_CODES.NOT_FOUND, 'Task not found');
  }

  const nextStatus = existing.status === 'completed' ? 'todo' : 'completed';
  existing.status = nextStatus;
  existing.completedAt = nextStatus === 'completed' ? new Date() : null;

  return existing.save();
}

/**
 * Deletes a task by ID.
 */
export async function deleteTask(id: string): Promise<ITask> {
  const task = await TaskModel.findByIdAndDelete(id).exec();
  if (!task) {
    throw new ApiError(404, ERROR_CODES.NOT_FOUND, 'Task not found');
  }
  return task;
}
