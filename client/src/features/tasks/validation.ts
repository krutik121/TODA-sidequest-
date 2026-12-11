import { z } from 'zod';

export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .max(200, 'Title must be 200 characters or less'),
  description: z
    .string()
    .trim()
    .max(2000, 'Description must be 2000 characters or less')
    .optional()
    .default(''),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  status: z.enum(['todo', 'in_progress', 'completed']).default('todo'),
  dueDate: z.string().optional().default(''),
  category: z
    .string()
    .trim()
    .max(50, 'Category must be 50 characters or less')
    .optional()
    .default('general'),
});

export type TaskFormValues = z.infer<typeof taskFormSchema>;
