import React, { useState } from 'react';
import './NewJobPage.css';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function NewJobPage() {
  const [form, setForm] = useState({ title: '', description: '', location: '', wagePerDay: '', startDate: '', endDate: '' });
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/jobs', {
        title: form.title,
        description: form.description,
        location: form.location,
        wagePerDay: Number(form.wagePerDay),
        startDate: form.startDate || undefined,
        endDate: form.endDate || undefined
      });
      nav('/my-jobs');
    } catch (err) {
      setErr(err.response?.data?.message || 'Failed to create job');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 700, margin: '0 auto' }}>
        <h2>Create Job</h2>
        <form onSubmit={submit}>
          <div className="form-row"><label>Title</label><input name="title" value={form.title} onChange={onChange} /></div>
          <div className="form-row"><label>Description</label><textarea name="description" value={form.description} onChange={onChange} rows="5" /></div>
          <div className="form-row"><label>Location</label><input name="location" value={form.location} onChange={onChange} /></div>
          <div className="form-row"><label>Wage per day (₹)</label><input name="wagePerDay" type="number" value={form.wagePerDay} onChange={onChange} /></div>
          <div className="form-row"><label>Start Date</label><input name="startDate" type="date" value={form.startDate} onChange={onChange} /></div>
          <div className="form-row"><label>End Date</label><input name="endDate" type="date" value={form.endDate} onChange={onChange} /></div>
          {err && <div style={{ color: 'red' }}>{err}</div>}
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary">Create</button>
          </div>
        </form>
      </div>
    </div>
  );
}
