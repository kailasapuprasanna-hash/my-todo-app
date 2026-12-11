import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getTasks, saveTasks, getCategories, saveCategories } from '../utils/storage';
import { nextDueDate, togglePinnedTask, moveTask as reorderTask } from '../utils/recurrenceHelpers';
const TaskContext = createContext(null);
export const useTasks = () => useContext(TaskContext);
// Older saved records may not have every field, so fill safe defaults on load.
const cleanTask = (task) => ({
  ...task,
  id: task.id || `${Date.now()}_${Math.random()}`,
  title: typeof task.title === 'string' ? task.title : 'Untitled task',
  priority: ['High', 'Medium', 'Low'].includes(task.priority) ? task.priority : 'Medium',
  category: typeof task.category === 'string' && task.category ? task.category : 'Personal',
  completed: Boolean(task.completed || task.status === 'done'),
  status: (task.completed || task.status === 'done') ? 'done' : (['todo', 'inProgress'].includes(task.status) ? task.status : 'todo'),
  subtasks: Array.isArray(task.subtasks) ? task.subtasks : [],
  recurrence: ['Daily', 'Weekly', 'Monthly'].includes(task.recurrence) ? task.recurrence : '',
  pinned: Boolean(task.pinned),
  dueDate: task.dueDate || '',
  reminderTime: task.reminderTime || '',
});
function completeTask(tasks, id) {
  const selected = tasks.find(task => task.id === id);
  if (!selected || selected.completed) return tasks;
  const completedTask = { ...selected, completed: true, status: 'done', completedAt: new Date().toISOString() };
  const updated = tasks.map(task => task.id === id ? completedTask : task);
  if (!selected.recurrence) return updated;
  const nextTask = { ...selected, id: `${Date.now()}_${Math.random()}`, completed: false, status: 'todo', completedAt: '', dueDate: nextDueDate(selected.dueDate, selected.recurrence), subtasks: [], pinned: false, pinnedAt: '', createdAt: new Date().toISOString() };
  return [nextTask, ...updated];
}
export function TaskProvider({ children }) {
  const { user } = useAuth(); const [tasks, setTasks] = useState([]); const [categories, setCategories] = useState([]); const [loadedUserId, setLoadedUserId] = useState(null); const [filter, setFilter] = useState('All tasks'); const [search, setSearch] = useState('');
  useEffect(() => { const savedTasks = user ? getTasks(user.id).filter(task => task && typeof task === 'object').map(cleanTask) : []; setTasks(savedTasks); setCategories(user ? [...new Set([...getCategories(user.id), ...savedTasks.map(t => t.category).filter(Boolean)])] : []); setLoadedUserId(user?.id || null); }, [user]);
  // Do not save the previous account's tasks during the first render after an account switch.
  useEffect(() => { if (user && loadedUserId === user.id) saveTasks(user.id, tasks); }, [tasks, user, loadedUserId]);
  useEffect(() => { if (user && loadedUserId === user.id) saveCategories(user.id, categories); }, [categories, user, loadedUserId]);
  const addTask = (data) => setTasks((old) => [{ ...data, id: `${Date.now()}_${Math.random()}`, completed: false, status: 'todo', subtasks: [], pinned: false, createdAt: new Date().toISOString() }, ...old]);
  const updateTask = (id, changes) => setTasks((old) => old.map((task) => task.id === id ? { ...task, ...changes } : task));
  const deleteTask = (id) => setTasks((old) => old.filter((task) => task.id !== id));
  const toggleTask = (id) => setTasks((old) => {
    const selected = old.find(task => task.id === id);
    if (!selected) return old;
    if (selected.completed) return old.map(task => task.id === id ? { ...task, completed: false, status: 'todo', completedAt: '' } : task);
    return completeTask(old, id);
  });
  const setTaskStatus = (id, status) => setTasks(old => status === 'done' ? completeTask(old, id) : old.map(task => task.id === id ? { ...task, status, completed: false, completedAt: '' } : task));
  const togglePin = (id) => setTasks(old => togglePinnedTask(old, id));
  const moveTask = (id, direction) => setTasks(old => reorderTask(old, id, direction));
  const addCategory = (name) => { const clean = name.trim(); if (clean && !categories.some(item => item.toLowerCase() === clean.toLowerCase())) setCategories(old => [...old, clean]); };
  return <TaskContext.Provider value={{ tasks, filter, setFilter, search, setSearch, addTask, updateTask, deleteTask, toggleTask, setTaskStatus, togglePin, moveTask, categories, addCategory }}>{children}</TaskContext.Provider>;
}
