import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTasks } from '../../context/TaskContext';
import { getTheme, saveTheme } from '../../utils/storage';
import ReminderDropdown from '../reminders/ReminderDropdown';
export default function Navbar({ onMenu, onProfile }) {
  const { user } = useAuth(); const { setSearch } = useTasks(); const [theme, setTheme] = useState(getTheme); const [open, setOpen] = useState(false);
  const changeTheme = () => { const next = theme === 'light' ? 'dark' : 'light'; setTheme(next); saveTheme(next); document.documentElement.dataset.theme = next; };
  return <nav className="navbar"><button className="mobile-menu" onClick={onMenu}>☰</button><a className="brand" href="#home"><span className="brand-mark">✓</span><span>task<span className="brand-light">flow</span></span></a><label className="search"><span>⌕</span><input onChange={(e) => setSearch(e.target.value)} placeholder="Search your tasks..." /><kbd>⌘ K</kbd></label><div className="nav-actions"><button className="icon-button" title="Toggle theme" onClick={changeTheme}>{theme === 'light' ? '☾' : '☀'}</button><div className="reminder-anchor"><button className="icon-button bell" onClick={() => setOpen(!open)} title="Reminders">♧<i /></button>{open && <ReminderDropdown onClose={() => setOpen(false)} />}</div><button className="profile-trigger" onClick={onProfile} title="Open your profile"><span className="avatar">{user?.name?.[0]?.toUpperCase() || 'A'}</span><span className="nav-name">{user?.name?.split(' ')[0]}</span></button></div></nav>;
}
