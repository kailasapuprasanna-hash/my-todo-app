import React, { useState } from 'react';
import { useTasks } from '../../context/TaskContext';

// A small expandable checklist stored inside its parent task.
export default function SubtaskList({ task }) {
  const { updateTask } = useTasks();
  const [expanded, setExpanded] = useState(false);
  const [newStep, setNewStep] = useState('');
  const steps = task.subtasks || [];
  const finished = steps.filter(step => step.completed).length;

  const addStep = (event) => {
    event.preventDefault();
    if (!newStep.trim()) return;
    updateTask(task.id, { subtasks: [...steps, { id: `${Date.now()}_${Math.random()}`, title: newStep.trim(), completed: false }] });
    setNewStep('');
  };
  const updateStep = (id, changes) => updateTask(task.id, { subtasks: steps.map(step => step.id === id ? { ...step, ...changes } : step) });
  const deleteStep = (id) => updateTask(task.id, { subtasks: steps.filter(step => step.id !== id) });

  return <div className="subtask-widget">
    <button className="subtask-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
      <span>{expanded ? '▾' : '▸'} Checklist</span><span>{finished}/{steps.length}</span>
    </button>
    {steps.length > 0 && <div className="subtask-progress"><span style={{ width: `${finished / steps.length * 100}%` }} /></div>}
    {expanded && <div className="subtask-panel">
      {steps.map(step => <div className="subtask-row" key={step.id}>
        <button className={`subtask-check ${step.completed ? 'done' : ''}`} onClick={() => updateStep(step.id, { completed: !step.completed })} aria-label={step.completed ? 'Mark step incomplete' : 'Complete step'}>{step.completed ? '✓' : ''}</button>
        <span className={step.completed ? 'subtask-done' : ''}>{step.title}</span>
        <button className="subtask-delete" onClick={() => deleteStep(step.id)} aria-label={`Delete ${step.title}`}>×</button>
      </div>)}
      <form className="subtask-form" onSubmit={addStep}><input value={newStep} onChange={event => setNewStep(event.target.value)} placeholder="Add a step..." aria-label="New checklist step" /><button type="submit">Add</button></form>
    </div>}
  </div>;
}
