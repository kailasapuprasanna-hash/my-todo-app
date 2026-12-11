import { dateKey } from './dateHelpers';

// Return the next calendar date for a recurring task, without UTC date shifts.
export function nextDueDate(date, recurrence) {
  const next = date ? new Date(`${date}T12:00:00`) : new Date();
  if (recurrence === 'Daily') next.setDate(next.getDate() + 1);
  if (recurrence === 'Weekly') next.setDate(next.getDate() + 7);
  if (recurrence === 'Monthly') {
    const dayOfMonth = next.getDate();
    next.setDate(1);
    next.setMonth(next.getMonth() + 1);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(dayOfMonth, lastDay));
  }
  return dateKey(next);
}

// Put pinned tasks first while keeping the existing order of other tasks.
export function togglePinnedTask(tasks, id) {
  const changed = tasks.map(task => task.id === id ? { ...task, pinned: !task.pinned, pinnedAt: task.pinned ? '' : new Date().toISOString() } : task);
  return changed.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || (b.pinnedAt || b.createdAt || '').localeCompare(a.pinnedAt || a.createdAt || ''));
}

// Move one task one place up or down in the current saved order.
export function moveTask(tasks, id, direction) {
  const from = tasks.findIndex(task => task.id === id);
  const to = Math.max(0, Math.min(tasks.length - 1, from + direction));
  if (from < 0 || from === to) return tasks;
  const reordered = [...tasks];
  [reordered[from], reordered[to]] = [reordered[to], reordered[from]];
  return reordered;
}
