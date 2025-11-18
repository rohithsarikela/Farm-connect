import React, { useEffect, useState } from 'react';
import './MessagesPage.css';
import { useParams } from 'react-router-dom';
import api from '../api';
import { getUser } from '../utils/auth';

export default function MessagesPage() {
  const { jobId } = useParams();
  const [messages, setMessages] = useState([]);
  const [body, setBody] = useState('');
  const [recipient, setRecipient] = useState('');
  const [job, setJob] = useState(null);
  const user = getUser();

  useEffect(() => {
    const load = async () => {
      try {
        const [jobRes, messagesRes] = await Promise.all([api.get(`/jobs/${jobId}`), api.get(`/messages/${jobId}`)]);
        setJob(jobRes.data);
        setMessages(messagesRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [jobId]);

  // default recipient: if current user is farmer -> pick first applicant or allow picking
  useEffect(() => {
    if (job && job.createdBy && job.applicants) {
      if (user.role === 'farmer') {
        setRecipient(job.applicants.length > 0 ? job.applicants[0]._id : '');
      } else {
        setRecipient(job.createdBy._id);
      }
    }
  }, [job, user.role]);

  const send = async (e) => {
    e.preventDefault();
    if (!body || !recipient) return alert('Provide message and recipient');
    try {
      await api.post(`/messages/${jobId}`, { body, receiverId: recipient });
      setBody('');
      const res = await api.get(`/messages/${jobId}`);
      setMessages(res.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send');
    }
  };

  return (
    <div className="container">
      <h2>Messages for Job: {job?.title}</h2>
      <div className="grid grid-2">
        <div className="card">
          <h3>Thread</h3>
          {messages.length === 0 ? <div className="text-muted">No messages yet</div> : messages.map(m => (
            <div key={m._id} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: m.sender._id === user.id ? 700 : 600 }}>{m.sender.name} <span className="small">({m.sender.role})</span></div>
              <div>{m.body}</div>
              <div className="small">{new Date(m.createdAt).toLocaleString()}</div>
              <hr />
            </div>
          ))}
        </div>

        <div className="card">
          <h3>Send Message</h3>
          <form onSubmit={send}>
            <div className="form-row">
              <label>To</label>
              {user.role === 'farmer' ? (
                <select value={recipient} onChange={e => setRecipient(e.target.value)}>
                  <option value="">Select applicant</option>
                  {job?.applicants?.map(a => <option key={a._id} value={a._id}>{a.name} ({a.location || 'no-location'})</option>)}
                </select>
              ) : (
                <input value={recipient} readOnly />
              )}
            </div>
            <div className="form-row">
              <label>Message</label>
              <textarea value={body} onChange={e => setBody(e.target.value)} rows="4" />
            </div>
            <div>
              <button className="btn btn-primary">Send</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
