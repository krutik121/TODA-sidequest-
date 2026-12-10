import type { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import * as taskService from './service.js';
import {
  createTaskSchema,
  listTasksQuerySchema,
  taskIdParamSchema,
  updateTaskSchema,
} from './validation.js';

export const createTaskHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const input = createTaskSchema.parse(req.body);
    const task = await taskService.createTask(input);
    res.status(201).json(new ApiResponse(task, 'Task created successfully'));
  },
);

export const listTasksHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const query = listTasksQuerySchema.parse(req.query);
    const result = await taskService.listTasks(query);
    res.status(200).json(new ApiResponse(result));
  },
);

export const getTaskHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = taskIdParamSchema.parse(req.params);
    const task = await taskService.getTaskById(id);
    res.status(200).json(new ApiResponse(task));
  },
);

export const updateTaskHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = taskIdParamSchema.parse(req.params);
    const input = updateTaskSchema.parse(req.body);
    const task = await taskService.updateTask(id, input);
    res.status(200).json(new ApiResponse(task, 'Task updated successfully'));
  },
);

export const toggleTaskHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = taskIdParamSchema.parse(req.params);
    const task = await taskService.toggleTaskStatus(id);
    res.status(200).json(new ApiResponse(task, 'Task status toggled'));
  },
);

export const deleteTaskHandler = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = taskIdParamSchema.parse(req.params);
    const task = await taskService.deleteTask(id);
    res.status(200).json(new ApiResponse(task, 'Task deleted successfully'));
  },
);
