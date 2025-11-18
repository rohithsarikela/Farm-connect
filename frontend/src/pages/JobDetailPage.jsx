import React, { useEffect, useState } from 'react';
import './JobDetailPage.css';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { getUser } from '../utils/auth';


export default function JobDetailPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const user = getUser();

  const load = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data);
      if (user && res.data.applicants && res.data.applicants.find(a => a._id === user.id)) {
        setApplied(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { load(); }, [id]);

  const apply = async () => {
    try {
      await api.post(`/jobs/${id}/apply`);
      setApplied(true);
      load();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not apply');
    }
  };

  if (!job) return <div className="container"><div className="card">Loading...</div></div>;

  const canApply = user && user.role === 'worker' && !applied && job.status === 'open';

  return (
    <div className="container">
      <div className="page-hero" />
      <div className="card">
        <h2>{job.title}</h2>
        <div className="small">By: {job.createdBy?.name} • {job.location}</div>
        <p>{job.description}</p>
        <div className="job-meta">Wage: ₹{job.wagePerDay}/day • {job.startDate ? new Date(job.startDate).toLocaleDateString() : 'Any'} - {job.endDate ? new Date(job.endDate).toLocaleDateString() : 'Any'}</div>

        <div style={{ marginTop: 12 }}>
          {canApply ? <button className="btn btn-primary" onClick={apply}>Apply</button> : (
            <>
              {applied ? <button className="btn btn-ghost" disabled>Applied</button> : <div className="text-muted">Only workers can apply</div>}
            </>
          )}
          <Link to={`/messages/${job._id}`} className="btn btn-ghost" style={{ marginLeft: 8 }}>Messages</Link>
        </div>
      </div>
    </div>
  );
}
