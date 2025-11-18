import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser, clearAuth } from '../utils/auth';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = getUser();
  const navigate = useNavigate();

  const logout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div>
          <Link to="/" className="nav-brand">FarmConnect</Link>
        </div>
        <button
          className="nav-toggle hide-desktop"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(o => !o)}
        >
          ☰
        </button>

        <div className={`nav-links ${open ? 'show' : ''}`} onClick={() => setOpen(false)}>
          {!user && (
            <>
              <Link to="/jobs">Jobs</Link>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

          {user && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/jobs">Jobs</Link>
              {user.role === 'farmer' ? <Link to="/my-jobs">My Jobs</Link> : <Link to="/my-applications">My Applications</Link>}
              <span style={{ marginLeft: 12 }} className="small">Hi, {user.name}</span>
              <button onClick={logout} className="btn btn-ghost" style={{ marginLeft: 8 }}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
