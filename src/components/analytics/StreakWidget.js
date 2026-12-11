import React, { useMemo } from 'react';
import { useTasks } from '../../context/TaskContext';
import { dateKey } from '../../utils/dateHelpers';

// Summarize recent completion dates and task categories for the dashboard.
export default function StreakWidget() {
  const { tasks, categories } = useTasks();
  const completedTasks = tasks.filter(task => task.completed && task.completedAt);
  const stats = useMemo(() => {
    const days = new Set(completedTasks.map(task => dateKey(task.completedAt)));
    let streak = 0;
    const cursor = new Date();
    if (!days.has(dateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (days.has(dateKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
    const week = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(); date.setDate(date.getDate() - (6 - index)); const key = dateKey(date);
      return { key, label: date.toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 1), count: completedTasks.filter(task => dateKey(task.completedAt) === key).length };
    });
    return { streak, week, weekTotal: week.reduce((sum, day) => sum + day.count, 0) };
  }, [completedTasks]);
  const maxCount = Math.max(1, ...stats.week.map(day => day.count));
  const categoryCounts = categories.map(name => ({ name, count: tasks.filter(task => task.category === name).length })).filter(item => item.count).slice(0, 4);

  return <section className="streak-widget" aria-label="Productivity analytics">
    <div className="streak-summary"><span className="streak-flame">♨</span><div><strong>{stats.streak}</strong><small>day streak</small></div><span className="streak-caption">{stats.streak ? 'Keep the momentum going' : 'Complete a task to start a streak'}</span></div>
    <div className="week-summary"><h3>This week <span>{stats.weekTotal} completed</span></h3><div className="week-bars">{stats.week.map(day => <div className="week-day" key={day.key} title={`${day.count} completed`}><div className="week-bar-track"><i style={{ height: `${Math.max(day.count ? 18 : 4, day.count / maxCount * 100)}%` }} /></div><small>{day.label}</small></div>)}</div></div>
    <div className="category-summary"><h3>By category</h3>{categoryCounts.length ? categoryCounts.map((item, index) => <div className="category-stat" key={item.name}><span className={`category-dot dot-${index % 4}`} /><span>{item.name}</span><b>{item.count}</b></div>) : <p>No categories to show yet.</p>}</div>
  </section>;
}
