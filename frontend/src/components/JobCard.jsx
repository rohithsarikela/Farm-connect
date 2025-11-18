import React from 'react';
import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  return (
    <div className="card job-card">
      <div>
        <h3 style={{ margin: 0 }}>{job.title}</h3>
        <div className="job-meta">
          {job.location} • ₹{job.wagePerDay}/day • {job.status}
        </div>
        <div className="small">{job.description?.slice(0, 120)}{job.description?.length > 120 ? '...' : ''}</div>
      </div>
      <div>
        <Link to={`/jobs/${job._id}`} className="btn btn-ghost">View</Link>
      </div>
    </div>
  );
}
