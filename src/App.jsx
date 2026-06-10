/**
 * App.jsx
 * Root component — composes all sections and manages global todo state.
 *
 * State:
 *   todos   — array of { id, title, completed, createdAt }
 *   filter  — 'All' | 'Active' | 'Completed'
 *   search  — string
 *
 * All state persists to localStorage via utils.js helpers.
 */
import React, { useState, useEffect } from 'react';
import './App.css';

import { uid, loadTodos, saveTodos } from './utils';
import { ToastProvider, useToast } from './context/ToastContext';

import Particles  from './components/Particles';
import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import Stats      from './components/Stats';
import TodoForm   from './components/TodoForm';
import FilterBar  from './components/FilterBar';
import TodoList   from './components/TodoList';
import Footer     from './components/Footer';

/* ── Inner app (needs toast context) ── */
function FutureTaskApp() {
  const toast = useToast();

  const [todos,  setTodos]  = useState(loadTodos);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  // Persist todos on every change
  useEffect(() => { saveTodos(todos); }, [todos]);

  /* ── CRUD handlers ── */
  const addTodo = (title) => {
    setTodos((prev) => [
      { id: uid(), title, completed: false, createdAt: Date.now() },
      ...prev,
    ]);
    toast('Task added to your list ✦', 'success');
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    const target = todos.find((t) => t.id === id);
    if (target) {
      toast(
        target.completed ? 'Task marked as active' : 'Task completed! 🎉',
        'success'
      );
    }
  };

  const editTodo = (id, title) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t))
    );
    toast('Task updated', 'success');
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    toast('Task removed', 'danger');
  };

  return (
    <>
      <Particles />

      <div className="app">
        <Navbar />

        <Hero />

        <Stats todos={todos} />

        <main className="main">
          {/* Add new task */}
          <TodoForm onAdd={addTodo} />

          {/* Search */}
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              aria-label="Search tasks"
            />
          </div>

          {/* Filter toggle */}
          <FilterBar filter={filter} setFilter={setFilter} />

          {/* Task list */}
          <TodoList
            todos={todos}
            filter={filter}
            search={search}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={deleteTodo}
          />
        </main>

        <Footer count={todos.length} />
      </div>
    </>
  );
}

/* ── Root export — wraps with providers ── */
export default function App() {
  return (
    <ToastProvider>
      <FutureTaskApp />
    </ToastProvider>
  );
}
