/**
 * Particles.jsx
 * Animated floating particles + CSS grid overlay background
 */
import React from 'react';

const PARTICLE_COUNT = 25;

function Particles() {
  return (
    <div className="bg-canvas">
      {/* Subtle perspective grid */}
      <div className="grid-lines" />

      {/* Floating dots */}
      {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${6 + Math.random() * 14}s`,
            animationDelay: `${Math.random() * 8}s`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            background: i % 3 === 0 ? 'var(--purple2)' : 'var(--cyan)',
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

export default Particles;
