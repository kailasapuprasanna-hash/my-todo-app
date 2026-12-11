import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import Navbar from '../components/layout/Navbar';
import { formatToday } from '../utils/dateHelpers';

export default function ProfilePage({ onBack }) {
  const { user, logout } = useAuth();
  const { tasks, categories } = useTasks();
  const completed = tasks.filter(task => task.completed).length;

  return <div className="profile-page">
    <Navbar onProfile={onBack} />
    <main className="profile-content">
      <button className="back-link" onClick={onBack}>← Back to your tasks</button>
      <div className="profile-title"><div><div className="eyebrow">YOUR ACCOUNT</div><h1>Profile</h1><p>Manage your account details and see your Taskflow activity.</p></div></div>
      <section className="profile-card">
        <div className="profile-identity"><div className="profile-avatar">{user?.name?.[0]?.toUpperCase() || 'A'}</div><div><h2>{user?.name}</h2><p>{user?.email}</p></div></div>
        <div className="profile-details">
          <div><span>Full name</span><b>{user?.name || '—'}</b></div>
          <div><span>Email address</span><b>{user?.email || '—'}</b></div>
          <div><span>Account ID</span><b className="account-id">{user?.id || '—'}</b></div>
          <div><span>Viewing profile</span><b>{formatToday()}</b></div>
        </div>
      </section>
      <section className="profile-activity"><h2>Your activity</h2><div className="activity-grid"><div><strong>{tasks.length}</strong><span>Total tasks</span></div><div><strong>{completed}</strong><span>Tasks completed</span></div><div><strong>{categories.length}</strong><span>Categories</span></div></div></section>
      <button className="profile-logout" onClick={logout}>↪ &nbsp; Log out</button>
    </main>
  </div>;
}
