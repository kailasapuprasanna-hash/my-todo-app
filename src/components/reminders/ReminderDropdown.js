import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { isOverdue, prettyDate } from '../../utils/dateHelpers';
export default function ReminderDropdown({ onClose }) {
  const { tasks } = useTasks(); const reminders = tasks.filter(t => !t.completed && t.dueDate).sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 5);
  return <div className="reminder-menu"><div className="reminder-head"><b>Reminders</b><button onClick={onClose}>×</button></div>{reminders.length ? reminders.map(t => <div className="reminder-row" key={t.id}><span className={isOverdue(t) ? 'reminder-dot overdue' : 'reminder-dot'} /><div><b>{t.title}</b><small>{isOverdue(t) ? 'Overdue' : 'Due'} · {prettyDate(t.dueDate)}{t.reminderTime ? ` at ${t.reminderTime}` : ''}</small></div></div>) : <p className="reminder-empty">You’re all caught up ✨</p>}</div>;
}
