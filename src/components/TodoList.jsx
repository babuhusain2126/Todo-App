/**
 * TodoList.jsx
 * Renders the filtered + searched list of tasks,
 * or an empty-state illustration when there's nothing to show.
 */
import React from 'react';
import TodoItem from './TodoItem';

function EmptyState({ filter, search }) {
  let message = 'Your task list is empty. Add your first task above!';
  if (search)         message = 'No tasks match your search.';
  else if (filter === 'Active')    message = 'No active tasks right now. Great work!';
  else if (filter === 'Completed') message = 'No completed tasks yet. Keep going!';

  return (
    <div className="empty-state" role="status">
      <div className="empty-orb" aria-hidden="true">🚀</div>
      <h3>{message}</h3>
    </div>
  );
}

function TodoList({ todos, filter, search, onToggle, onEdit, onDelete }) {
  const filtered = todos
    .filter((t) => {
      if (filter === 'Active')    return !t.completed;
      if (filter === 'Completed') return  t.completed;
      return true;
    })
    .filter((t) =>
      !search || t.title.toLowerCase().includes(search.toLowerCase())
    );

  if (!filtered.length) {
    return <EmptyState filter={filter} search={search} />;
  }

  return (
    <ul className="todo-list" aria-label="Task list" style={{ listStyle: 'none', padding: 0 }}>
      {filtered.map((todo) => (
        <li key={todo.id}>
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
