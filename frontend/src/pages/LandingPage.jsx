import React from 'react';
import './LandingPage.css';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../utils/auth';

export default function LandingPage() {
  const nav = useNavigate();
  const user = getUser();

  if (user) {
    return (
      <div className="container">
        <div className="card mb-8">
          <h2>Welcome back, {user.name}</h2>
          <p className="text-muted">Go to your dashboard to manage jobs or find work.</p>
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" onClick={() => nav('/dashboard')}>Go to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card mb-8">
        <h1>FarmConnect</h1>
        <p className="text-muted">Connect farmers with local field workers for seasonal tasks.</p>

        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <button className="btn btn-primary" onClick={() => nav('/register', { state: { role: 'farmer' } })}>
            I am a Farmer
          </button>
          <button className="btn btn-primary" onClick={() => nav('/register', { state: { role: 'worker' } })}>
            I am a Worker
          </button>
        </div>
        <div style={{ marginTop: 14 }}>
          <small className="text-muted">Already have an account? <button className="btn btn-ghost" onClick={() => nav('/login')}>Login</button></small>
        </div>
      </div>

      <div className="card">
        <h3>How it works</h3>
        <ol>
          <li>Farmers create seasonal jobs with dates, location and wages</li>
          <li>Workers browse open jobs, filter by location and wage</li>
          <li>Worker applies to jobs; both can message about the job</li>
        </ol>
      </div>
    </div>
  );
}
