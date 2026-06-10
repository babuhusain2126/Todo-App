/**
 * Navbar.jsx
 * Top navigation bar with logo, app name, and current date.
 */
import React from 'react';
import { todayStr } from '../utils';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="nav-logo" aria-hidden="true">FT</div>
        <span className="nav-title">FutureTask</span>
      </div>
      <div className="nav-date" aria-label="Today's date">{todayStr()}</div>
    </nav>
  );
}

export default Navbar;
