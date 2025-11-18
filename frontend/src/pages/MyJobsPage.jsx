import React, { useEffect, useState } from 'react';
import './MyJobsPage.css';
import api from '../api';
import { Link } from 'react-router-dom';

export default function MyJobsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/jobs/my-jobs');
        setJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="container">
      <h2>My Jobs</h2>
      <div className="card">
        {jobs.length === 0 ? <div className="text-muted">You haven't posted any jobs yet.</div> : jobs.map(j => (
          <div key={j._id} style={{ marginBottom: 12 }}>
            <h4 style={{ margin: 0 }}>{j.title}</h4>
            <div className="small">{j.applicants?.length || 0} applicants • {j.status}</div>
            <div style={{ marginTop: 8 }}>
              <Link to={`/jobs/${j._id}`} className="btn btn-ghost">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
