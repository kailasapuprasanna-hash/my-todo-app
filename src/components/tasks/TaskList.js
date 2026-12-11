import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { isToday, isOverdue, dateKey } from '../../utils/dateHelpers';
import TaskItem from './TaskItem';
export default function TaskList() {
  const { tasks, filter, search } = useTasks();
  const filtered = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()); if (!matchesSearch) return false;
    if (filter === 'Today') return isToday(task.dueDate) && !task.completed;
    if (filter === 'Upcoming') return task.dueDate && task.dueDate >= dateKey() && !task.completed;
    if (filter === 'Important') return task.priority === 'High' && !task.completed;
    if (filter === 'Completed') return task.completed;
    if (['All tasks'].includes(filter)) return !task.completed;
    return task.category === filter;
  });
  const groups = [{ name: 'Overdue', items: filtered.filter(isOverdue) }, { name: 'Today & next', items: filtered.filter(t => !isOverdue(t)) }].filter(g => g.items.length);
  // A golden-angle hue step gives each visible task its own distinct soft tint.
  const taskHues = new Map(filtered.map((task, index) => [task.id, (index * 137.508) % 360]));
  if (!filtered.length) return <div className="empty-state"><div className="empty-art"><span>✓</span><i>✦</i></div><h3>{search ? 'No matching tasks' : 'Nothing on your list yet'}</h3><p>{search ? 'Try another search term.' : 'Enjoy the breathing room, or add a task to get started.'}</p></div>;
  return <div className="task-groups">{groups.map(group => <section key={group.name} className="task-group"><div className="group-title">{group.name}<span>{group.items.length}</span></div>{group.items.map(task => <TaskItem task={task} hue={taskHues.get(task.id)} key={task.id} />)}</section>)}</div>;
}
