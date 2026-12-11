import React, { useEffect, useState } from 'react';

// A simple 25 minute focus timer followed by a 5 minute break.
export default function PomodoroModal({ taskTitle, onClose }) {
  const [phase, setPhase] = useState('work');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(true);
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setSecondsLeft(seconds => {
      if (seconds <= 1) {
        setPhase(current => current === 'work' ? 'break' : 'work');
        return phase === 'work' ? 5 * 60 : 25 * 60;
      }
      return seconds - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [running, phase]);
  const reset = () => { setRunning(false); setPhase('work'); setSecondsLeft(25 * 60); };
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return <div className="pomodoro-backdrop" role="presentation" onMouseDown={event => event.target === event.currentTarget && onClose()}>
    <section className="pomodoro-modal" role="dialog" aria-modal="true" aria-labelledby="pomodoro-title">
      <button className="pomodoro-close" onClick={onClose} aria-label="Close timer">×</button>
      <span className="pomodoro-icon">◷</span>
      <div className="eyebrow">FOCUS SESSION</div>
      <h2 id="pomodoro-title">{phase === 'work' ? 'Time to focus' : 'Take a short break'}</h2>
      <p className="pomodoro-task">{taskTitle}</p>
      <div className={`pomodoro-clock ${phase}`}>{minutes}:{seconds}</div>
      <div className="pomodoro-mode">{phase === 'work' ? '25 MINUTES WORK' : '5 MINUTES BREAK'}</div>
      <div className="pomodoro-controls"><button className="pomodoro-primary" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Resume'}</button><button className="pomodoro-reset" onClick={reset}>Restart</button></div>
    </section>
  </div>;
}
