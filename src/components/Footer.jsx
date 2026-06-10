/**
 * Footer.jsx
 * Professional footer with task count summary.
 */
import React from 'react';

function Footer({ count }) {
  return (
    <footer className="footer">
      <span>FutureTask OS v2.0</span>
      {' '}·{' '}
      {count} task{count !== 1 ? 's' : ''} in the system
      {' '}·{' '}
      Built with <span>⚡</span>
    </footer>
  );
}

export default Footer;
