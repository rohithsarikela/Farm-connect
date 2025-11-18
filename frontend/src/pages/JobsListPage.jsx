import React, { useEffect, useState } from 'react';
import './JobsListPage.css';
import api from '../api';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';


export default function JobsListPage() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ location: '', status: 'open', minWage: '', maxWage: '' });

  const load = async () => {
    try {
      const res = await api.get('/jobs', { params: { location: filters.location, status: filters.status === 'all' ? undefined : filters.status, minWage: filters.minWage, maxWage: filters.maxWage } });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, []);

  const applyFilters = () => load();

  return (
    <div className="container">
      <div className="page-hero" />
      <h2>Jobs</h2>
      <div className="grid mb-8">
        <div className="card">
          <h3>Filters</h3>
          <div className="form-row"><label>Location</label><input value={filters.location} onChange={e => setFilters({ ...filters, location: e.target.value })} /></div>
          <div className="form-row"><label>Status</label>
            <select value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}>
              <option value="open">Open</option>
              <option value="in-progress">In-Progress</option>
              <option value="completed">Completed</option>
              <option value="all">All</option>
            </select>
          </div>
          <div className="form-row"><label>Min Wage</label><input type="number" value={filters.minWage} onChange={e => setFilters({ ...filters, minWage: e.target.value })} /></div>
          <div className="form-row"><label>Max Wage</label><input type="number" value={filters.maxWage} onChange={e => setFilters({ ...filters, maxWage: e.target.value })} /></div>
          <div style={{ marginTop: 8 }}>
            <button className="btn btn-primary" onClick={applyFilters}>Apply</button>
            <Link to="/jobs/new" className="btn btn-ghost" style={{ marginLeft: 8 }}>Create Job</Link>
          </div>
        </div>

        <div>
          <div className="card">
            {jobs.length === 0 ? <div className="text-muted">No jobs found.</div> : jobs.map(job => <div key={job._id} style={{ marginBottom: 12 }}><JobCard job={job} /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
