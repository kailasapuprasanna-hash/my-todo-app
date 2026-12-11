import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { formatToday } from '../../utils/dateHelpers';
export default function Header() {
  const { tasks, filter } = useTasks(); const completed = tasks.filter(t => t.completed).length; const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const titles = { 'All tasks': 'Your tasks', Today: 'Today\'s focus', Upcoming: 'Coming up', Important: 'Important tasks', Completed: 'Completed' };
  return <header className="page-header"><div><div className="eyebrow">{formatToday()}</div><h1>{titles[filter] || filter}</h1><p className="header-subtitle">A little progress each day adds up to big results.</p></div><div className="progress-card"><div className="progress-top"><span>Daily progress</span><b>{percent}%</b></div><div className="progress-track"><span style={{ width: `${percent}%` }} /></div><small>{completed} of {tasks.length} tasks complete</small></div></header>;
}
