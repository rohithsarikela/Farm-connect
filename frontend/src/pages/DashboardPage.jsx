import React, { useEffect, useState } from 'react';
import './DashboardPage.css';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { getUser } from '../utils/auth';
import JobCard from '../components/JobCard';






export default function DashboardPage() {
  const user = getUser();
  const nav = useNavigate();
  const [myJobs, setMyJobs] = useState([]);
  const [openJobs, setOpenJobs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        if (user.role === 'farmer') {
          const res = await api.get('/jobs/my-jobs');
          setMyJobs(res.data);
        } else {
          const res = await api.get('/jobs');
          setOpenJobs(res.data.filter(j => j.status === 'open'));
        }
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [user.role]);

  return (
    <div className="container">
      <div className="site-bg" />
      <h2>Dashboard</h2>
      <div className="grid grid-2">
        <div>
          <div className="card mb-8">
            <h3>Quick Actions</h3>
            {user.role === 'farmer' ? (
              <>
                <button className="btn btn-primary" style={{ marginRight: 8 }} onClick={() => nav('/jobs/new')}>Create Job</button>
                <Link to="/my-jobs" className="btn btn-ghost">Manage My Jobs</Link>
              </>
            ) : (
              <>
                <Link to="/jobs" className="btn btn-primary" style={{ marginRight: 8 }}>Browse Jobs</Link>
                <Link to="/my-applications" className="btn btn-ghost">Jobs I Applied To</Link>
              </>
            )}
          </div>

          <div className="card">
            <h3>Profile</h3>
            <div><strong>{user.name}</strong></div>
            <div className="small">{user.role} • {user.location || 'No location'}</div>
            <div className="small">{user.email}</div>
          </div>
        </div>

        <div>
          {user.role === 'farmer' ? (
            <div className="card">
              <h3>My Jobs</h3>
              {myJobs.length === 0 ? <div className="text-muted">No jobs yet</div> : myJobs.map(j => (
                <div key={j._id} style={{ marginBottom: 8 }}>
                  <h4 style={{ margin: 0 }}>{j.title}</h4>
                  <div className="small">{j.applicants?.length || 0} applicants • {j.status}</div>
                  <Link to={`/jobs/${j._id}`} className="btn btn-ghost" style={{ marginTop: 8 }}>View</Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="card">
              <h3>Open Jobs</h3>
              {openJobs.length === 0 ? <div className="text-muted">No open jobs currently</div> : openJobs.slice(0,6).map(j => <JobCard key={j._id} job={j} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
