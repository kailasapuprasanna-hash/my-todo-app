export const dateKey = (date = new Date()) => {
  const d = new Date(date); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const isToday = (date) => Boolean(date) && dateKey(date) === dateKey();
export const isOverdue = (task) => !task.completed && task.dueDate && task.dueDate < dateKey();
export const prettyDate = (date) => date ? new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
export const formatToday = () => new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
