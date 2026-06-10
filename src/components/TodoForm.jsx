/**
 * TodoForm.jsx
 * Input field + button to add a new task.
 * Supports Enter key shortcut.
 */
import React, { useState } from 'react';

function TodoForm({ onAdd }) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="add-form">
      <div className="input-wrap">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task… (Enter to submit)"
          aria-label="New task input"
        />
      </div>
      <button className="btn-add" onClick={handleSubmit} aria-label="Add task">
        + Add Task
      </button>
    </div>
  );
}

export default TodoForm;
