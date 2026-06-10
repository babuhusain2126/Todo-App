/**
 * utils.js
 * Shared utility functions for FutureTask
 */

/** Generate a short unique ID */
export const uid = () => Math.random().toString(36).slice(2, 9);

/** Format a timestamp into a readable date string */
export const fmtDate = (timestamp) =>
  new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

/** Return today's full date string for the navbar */
export const todayStr = () =>
  new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

/** Load todos from localStorage (with fallback) */
export const loadTodos = () => {
  try {
    return JSON.parse(localStorage.getItem('futuretask-todos') || '[]');
  } catch {
    return [];
  }
};

/** Save todos to localStorage */
export const saveTodos = (todos) => {
  localStorage.setItem('futuretask-todos', JSON.stringify(todos));
};
