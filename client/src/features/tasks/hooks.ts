import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/ui/toast';
import {
  tasksService,
  type CreateTaskPayload,
  type ListTasksParams,
  type UpdateTaskPayload,
} from '@/services/tasksService';

export const TASKS_QUERY_KEY = ['tasks'] as const;

export function useTasksQuery(params: ListTasksParams = {}) {
  return useQuery({
    queryKey: [...TASKS_QUERY_KEY, params],
    queryFn: () => tasksService.list(params),
  });
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (payload: CreateTaskPayload) => tasksService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
      toast({
        title: 'Task created',
        description: 'Your task has been saved.',
        variant: 'success',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Could not create task',
        description: error.message,
        variant: 'error',
      });
    },
  });
}

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateTaskPayload }) =>
      tasksService.update(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
      toast({
        title: 'Task updated',
        description: 'Your changes have been saved.',
        variant: 'success',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Could not update task',
        description: error.message,
        variant: 'error',
      });
    },
  });
}

export function useToggleTaskMutation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => tasksService.toggle(id),
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
      toast({
        title:
          updated.status === 'completed'
            ? 'Task completed'
            : 'Task reopened',
        description: updated.title,
        variant: 'success',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Could not update task status',
        description: error.message,
        variant: 'error',
      });
    },
  });
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => tasksService.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: TASKS_QUERY_KEY });
      toast({
        title: 'Task deleted',
        variant: 'info',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Could not delete task',
        description: error.message,
        variant: 'error',
      });
    },
  });
}
