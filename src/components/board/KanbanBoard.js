import React from 'react';
import { useTasks } from '../../context/TaskContext';
import TaskItem from '../tasks/TaskItem';
import { isToday, dateKey } from '../../utils/dateHelpers';

const columns = [
  { id: 'todo', title: 'To Do', icon: '○' },
  { id: 'inProgress', title: 'In Progress', icon: '◷' },
  { id: 'done', title: 'Done', icon: '✓' },
];

// The select on each card moves it between workflow columns.
export default function KanbanBoard() {
  const { tasks, search, filter, setTaskStatus } = useTasks();
  const visibleTasks = tasks.filter(task => {
    if (!task.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'Today') return isToday(task.dueDate) && !task.completed;
    if (filter === 'Upcoming') return task.dueDate && task.dueDate >= dateKey() && !task.completed;
    if (filter === 'Important') return task.priority === 'High' && !task.completed;
    if (filter === 'Completed') return task.completed;
    // The board keeps completed cards visible so the Done column stays useful.
    if (filter === 'All tasks') return true;
    return task.category === filter;
  });
  return <div className="kanban-board">{columns.map(column => {
    const cards = visibleTasks.filter(task => (task.status || (task.completed ? 'done' : 'todo')) === column.id);
    return <section className={`kanban-column kanban-${column.id}`} key={column.id}>
      <header className="kanban-heading"><h3><span>{column.icon}</span>{column.title}</h3><b>{cards.length}</b></header>
      <div className="kanban-cards">{cards.map((task, index) => <div className="kanban-card" key={task.id}>
        <TaskItem task={task} hue={(index * 137.508 + (column.id === 'inProgress' ? 120 : column.id === 'done' ? 220 : 0)) % 360} />
        <label className="kanban-move">Move to <select value={column.id} onChange={event => setTaskStatus(task.id, event.target.value)}><option value="todo">To Do</option><option value="inProgress">In Progress</option><option value="done">Done</option></select></label>
      </div>)}{!cards.length && <p className="kanban-empty">Drop a task here by changing its status.</p>}</div>
    </section>;
  })}</div>;
}
