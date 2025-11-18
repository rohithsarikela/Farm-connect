import React, { useState, useEffect } from 'react';
import './RegisterPage.css';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api';
import { saveAuth } from '../utils/auth';




export default function RegisterPage() {
  const loc = useLocation();
  const preRole = loc.state?.role || 'worker';
  const [form, setForm] = useState({ name: '', email: '', password: '', role: preRole, location: '', phone: '' });
  const [error, setError] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    setForm((f) => ({ ...f, role: preRole }));
  }, [preRole]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', form);
      saveAuth(res.data.token, res.data.user);
      nav('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container">
      <div className="register-panel" style={{ maxWidth: 920, margin: '0 auto', display: 'flex', gap: 0 }}>
        <div className="register-hero" />
        <div className="card register-card" style={{ flex: 1 }}>
          <h2>Create account</h2>
          <form onSubmit={submit}>
            <div className="form-row"><label>Name</label><input name="name" value={form.name} onChange={onChange} /></div>
            <div className="form-row"><label>Email</label><input name="email" type="email" value={form.email} onChange={onChange} /></div>
            <div className="form-row"><label>Password</label><input name="password" type="password" value={form.password} onChange={onChange} /></div>
            <div className="form-row"><label>Role</label>
              <select name="role" value={form.role} onChange={onChange}>
                <option value="farmer">Farmer</option>
                <option value="worker">Worker</option>
              </select>
            </div>
            <div className="form-row"><label>Location (optional)</label><input name="location" value={form.location} onChange={onChange} /></div>
            <div className="form-row"><label>Phone (optional)</label><input name="phone" value={form.phone} onChange={onChange} /></div>

            {error && <div style={{ color: 'red' }}>{error}</div>}
            <div style={{ marginTop: 12 }}>
              <button className="btn btn-primary btn-block">Register</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
