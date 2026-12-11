// Small localStorage helpers keep browser storage access in one place.
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
export const getUsers = () => read('taskflow_users', []);
export const saveUsers = (users) => localStorage.setItem('taskflow_users', JSON.stringify(users));
export const getSession = () => read('taskflow_session', null);
export const saveSession = (user) => user ? localStorage.setItem('taskflow_session', JSON.stringify(user)) : localStorage.removeItem('taskflow_session');
export const getTasks = (userId) => read(`taskflow_tasks_${userId}`, []);
export const saveTasks = (userId, tasks) => localStorage.setItem(`taskflow_tasks_${userId}`, JSON.stringify(tasks));
export const getCategories = (userId) => read(`taskflow_categories_${userId}`, []);
export const saveCategories = (userId, categories) => localStorage.setItem(`taskflow_categories_${userId}`, JSON.stringify(categories));
export const getTheme = () => read('taskflow_theme', 'light');
export const saveTheme = (theme) => localStorage.setItem('taskflow_theme', JSON.stringify(theme));
