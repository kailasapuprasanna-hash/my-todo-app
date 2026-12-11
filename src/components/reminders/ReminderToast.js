import React, { useEffect, useRef, useState } from 'react';
import { useTasks } from '../../context/TaskContext';
import { dateKey } from '../../utils/dateHelpers';
export default function ReminderToast() {
  const { tasks } = useTasks(); const [message, setMessage] = useState(''); const shown = useRef(new Set());
  useEffect(() => { const check = () => { const now = new Date(); const minute = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`; const match = tasks.find(t => !t.completed && t.dueDate === dateKey(now) && t.reminderTime === minute && !shown.current.has(t.id)); if (match) { shown.current.add(match.id); setMessage(match.title); } }; check(); const id = setInterval(check, 15000); return () => clearInterval(id); }, [tasks]);
  useEffect(() => { if (!message) return; const id = setTimeout(() => setMessage(''), 6000); return () => clearTimeout(id); }, [message]);
  return message ? <div className="toast"><span>⏰</span><div><b>Task reminder</b><small>{message}</small></div><button onClick={() => setMessage('')}>×</button></div> : null;
}
