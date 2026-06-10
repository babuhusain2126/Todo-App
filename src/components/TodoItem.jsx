/**
 * TodoItem.jsx
 * A single task card with:
 *  - completion toggle
 *  - inline editing (Enter to save, Escape to cancel)
 *  - delete with confirmation modal
 */
import React, { useState } from 'react';
import { fmtDate } from '../utils';

/* ── Inline SVG icons (no external dependency) ── */
const EditIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

/* ── Delete Confirmation Modal ── */
function DeleteModal({ taskTitle, onConfirm, onCancel }) {
  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div className="modal">
        <h3 id="modal-title">Remove Task?</h3>
        <p>
          This will permanently delete <strong>"{taskTitle}"</strong>.
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button className="btn-danger" onClick={onConfirm} autoFocus>Delete</button>
        </div>
      </div>
    </div>
  );
}

/* ── TodoItem ── */
function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing]   = useState(false);
  const [editValue, setEditValue]   = useState(todo.title);
  const [showConfirm, setShowConfirm] = useState(false);

  const saveEdit = () => {
    const trimmed = editValue.trim();
    if (trimmed && trimmed !== todo.title) onEdit(todo.id, trimmed);
    setIsEditing(false);
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') setIsEditing(false);
  };

  const startEdit = () => {
    setEditValue(todo.title);
    setIsEditing(true);
  };

  return (
    <>
      <article className={`todo-item${todo.completed ? ' completed' : ''}`}>
        {/* Complete / undo button */}
        <button
          className="check-btn"
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? 'Mark as active' : 'Mark as complete'}
          title={todo.completed ? 'Mark active' : 'Mark complete'}
        >
          {todo.completed && '✓'}
        </button>

        {/* Content */}
        <div className="todo-content">
          {isEditing ? (
            <input
              className="edit-input"
              value={editValue}
              autoFocus
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleEditKeyDown}
              onBlur={saveEdit}
              aria-label="Edit task"
            />
          ) : (
            <p className="todo-title" title={todo.title}>{todo.title}</p>
          )}

          <div className="todo-meta">
            <span className="todo-date">Created {fmtDate(todo.createdAt)}</span>
            <span className={`status-badge ${todo.completed ? 'badge-done' : 'badge-active'}`}>
              {todo.completed ? 'Done' : 'Active'}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="todo-actions">
          <button
            className="action-btn edit"
            onClick={startEdit}
            title="Edit task"
            aria-label="Edit task"
          >
            <EditIcon />
          </button>
          <button
            className="action-btn delete"
            onClick={() => setShowConfirm(true)}
            title="Delete task"
            aria-label="Delete task"
          >
            <TrashIcon />
          </button>
        </div>
      </article>

      {/* Delete confirmation modal */}
      {showConfirm && (
        <DeleteModal
          taskTitle={todo.title}
          onConfirm={() => { onDelete(todo.id); setShowConfirm(false); }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}

export default TodoItem;
