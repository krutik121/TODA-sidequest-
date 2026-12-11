import type { Task } from '@/services/tasksService';

/**
 * Returns YYYY-MM-DD in the user's local timezone for a Date or ISO string.
 */
export function getLocalDateKey(input: Date | string): string {
  const date = typeof input === 'string' ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Converts a YYYY-MM-DD date input string to a local end-of-day ISO timestamp.
 */
export function dateInputToIso(dateInput: string): string | null {
  if (!dateInput) return null;
  const parts = dateInput.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  return new Date(year, month - 1, day, 23, 59, 59, 999).toISOString();
}

/**
 * Converts an ISO timestamp to YYYY-MM-DD for <input type="date">.
 */
export function isoToDateInput(isoDate: string | null): string {
  if (!isoDate) return '';
  return getLocalDateKey(isoDate);
}

/**
 * Returns true if the task has a due date strictly before today and is not completed.
 */
export function isTaskOverdue(task: Pick<Task, 'dueDate' | 'status'>, now = new Date()): boolean {
  if (!task.dueDate || task.status === 'completed') {
    return false;
  }
  const dueKey = getLocalDateKey(task.dueDate);
  const todayKey = getLocalDateKey(now);
  return Boolean(dueKey) && dueKey < todayKey;
}

/**
 * Returns true if the task's due date is today (in local time).
 */
export function isTaskDueToday(task: Pick<Task, 'dueDate'>, now = new Date()): boolean {
  if (!task.dueDate) {
    return false;
  }
  return getLocalDateKey(task.dueDate) === getLocalDateKey(now);
}

/**
 * Formats a due date ISO string into a short readable label.
 */
export function formatDueDate(isoDate: string | null): string {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
