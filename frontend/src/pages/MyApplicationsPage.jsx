import React, { useEffect, useState } from 'react';
import './MyApplicationsPage.css';
import api from '../api';
import JobCard from '../components/JobCard';

export default function MyApplicationsPage() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/jobs/my-applied');
        setJobs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div className="container">
      <h2>Jobs I Applied To</h2>
      <div className="card">
        {jobs.length === 0 ? <div className="text-muted">No applications yet.</div> : jobs.map(job => <div key={job._id} style={{ marginBottom: 12 }}><JobCard job={job} /></div>)}
      </div>
    </div>
  );
}
