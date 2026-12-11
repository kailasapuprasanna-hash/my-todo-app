import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import TaskForm from '../components/tasks/TaskForm';
import TaskList from '../components/tasks/TaskList';
import ReminderToast from '../components/reminders/ReminderToast';
import { useTasks } from '../context/TaskContext';
import ProfilePage from './ProfilePage';
import KanbanBoard from '../components/board/KanbanBoard';
import StreakWidget from '../components/analytics/StreakWidget';
export default function DashboardPage() {
  const [menuOpen, setMenuOpen] = useState(false); const [showProfile, setShowProfile] = useState(false); const [view, setView] = useState('list'); const { filter, tasks } = useTasks();
  const count = filter === 'Completed' ? tasks.filter(t => t.completed).length : tasks.filter(t => !t.completed).length;
  if (showProfile) return <ProfilePage onBack={() => setShowProfile(false)} />;
  return <div className="app-shell"><Navbar onMenu={() => setMenuOpen(true)} onProfile={() => setShowProfile(true)} /><div className="workspace"><Sidebar open={menuOpen} close={() => setMenuOpen(false)} /><main className="main-content"><Header /><StreakWidget /><section className="tasks-section"><div className="section-heading"><div><h2>{view === 'board' ? 'Workflow board' : 'Your list'} <span className="task-count">{count}</span></h2><p>Keep your momentum going.</p></div><div className="view-switch" role="group" aria-label="Task view"><button className={view === 'list' ? 'selected' : ''} onClick={() => setView('list')}>☷ List</button><button className={view === 'board' ? 'selected' : ''} onClick={() => setView('board')}>▦ Board</button></div></div><TaskForm />{view === 'list' ? <TaskList /> : <KanbanBoard />}</section><footer className="dashboard-footer"><span>One thing at a time.</span><span>Made with <b>♥</b> for focused days</span></footer></main></div><ReminderToast /></div>;
}
