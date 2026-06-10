/**
 * Stats.jsx
 * Dashboard stat cards with animated counters.
 */
import React, { useState, useEffect, useRef } from 'react';

/** Smoothly animates a number from its previous value to the new one */
function AnimatedCounter({ value, suffix = '' }) {
  const [displayed, setDisplayed] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const diff = value - start;
    const duration = 400;
    const t0 = Date.now();

    const tick = () => {
      const progress = Math.min((Date.now() - t0) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(tick);
      else prevRef.current = value;
    };

    requestAnimationFrame(tick);
  }, [value]);

  return (
    <>{displayed}{suffix}</>
  );
}

const STAT_CARDS = [
  { icon: '📋', key: 'total',   label: 'Total Tasks',  suffix: '' },
  { icon: '✅', key: 'done',    label: 'Completed',     suffix: '' },
  { icon: '⚡', key: 'pending', label: 'Pending',       suffix: '' },
  { icon: '🎯', key: 'pct',    label: '% Complete',    suffix: '%' },
];

function Stats({ todos }) {
  const total   = todos.length;
  const done    = todos.filter((t) => t.completed).length;
  const pending = total - done;
  const pct     = total ? Math.round((done / total) * 100) : 0;

  const values = { total, done, pending, pct };

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {STAT_CARDS.map((card) => (
        <div key={card.key} className="stat-card">
          <span className="stat-icon" aria-hidden="true">{card.icon}</span>
          <span className="stat-num">
            <AnimatedCounter value={values[card.key]} suffix={card.suffix} />
          </span>
          <span className="stat-label">{card.label}</span>
        </div>
      ))}
    </section>
  );
}

export default Stats;
