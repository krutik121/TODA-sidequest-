import mongoose from 'mongoose';
import { z } from 'zod';
import {
  DEFAULT_TASK_LIMIT,
  DEFAULT_TASK_PAGE,
  MAX_TASK_LIMIT,
  SORT_ORDERS,
  TASK_PRIORITIES,
  TASK_SORT_FIELDS,
  TASK_STATUSES,
} from './constants.js';

const objectIdSchema = z
  .string()
  .refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: 'Invalid ID format',
  });

const isoDateStringSchema = z
  .string()
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: 'Invalid ISO 8601 date string',
  });

export const taskIdParamSchema = z.object({
  id: objectIdSchema,
});

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200),
  description: z.string().trim().max(2000).optional().default(''),
  status: z.enum(TASK_STATUSES).optional().default('todo'),
  priority: z.enum(TASK_PRIORITIES).optional().default('medium'),
  dueDate: isoDateStringSchema.nullable().optional().default(null),
  category: z.string().trim().min(1).max(50).optional().default('general'),
  tags: z.array(z.string().trim().min(1).max(30)).max(20).optional().default([]),
  goalId: objectIdSchema.nullable().optional().default(null),
});

export const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1, 'Title cannot be empty').max(200).optional(),
    description: z.string().trim().max(2000).optional(),
    status: z.enum(TASK_STATUSES).optional(),
    priority: z.enum(TASK_PRIORITIES).optional(),
    dueDate: isoDateStringSchema.nullable().optional(),
    category: z.string().trim().min(1).max(50).optional(),
    tags: z.array(z.string().trim().min(1).max(30)).max(20).optional(),
    goalId: objectIdSchema.nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided for update',
  });

export const listTasksQuerySchema = z.object({
  search: z.string().trim().optional(),
  status: z.enum(TASK_STATUSES).optional(),
  priority: z.enum(TASK_PRIORITIES).optional(),
  category: z.string().trim().optional(),
  tag: z.string().trim().optional(),
  goalId: objectIdSchema.optional(),
  dueBefore: isoDateStringSchema.optional(),
  dueAfter: isoDateStringSchema.optional(),
  sortBy: z.enum(TASK_SORT_FIELDS).optional().default('createdAt'),
  sortOrder: z.enum(SORT_ORDERS).optional().default('desc'),
  page: z.coerce.number().int().min(1).optional().default(DEFAULT_TASK_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(MAX_TASK_LIMIT)
    .optional()
    .default(DEFAULT_TASK_LIMIT),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ListTasksQuery = z.infer<typeof listTasksQuerySchema>;
