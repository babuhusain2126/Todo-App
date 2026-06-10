/**
 * FilterBar.jsx
 * All / Active / Completed filter toggle buttons.
 */
import React from 'react';

const FILTERS = ['All', 'Active', 'Completed'];

function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTERS.map((option) => (
        <button
          key={option}
          className={`filter-btn${filter === option ? ' active' : ''}`}
          onClick={() => setFilter(option)}
          aria-pressed={filter === option}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
