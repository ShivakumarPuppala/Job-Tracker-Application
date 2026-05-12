import { deleteJob, updateJob } from '../Api';

const STATUS_COLORS = {
  Applied:   '#3b82f6',
  Interview: '#f59e0b',
  Offer:     '#10b981',
  Rejected:  '#ef4444'
};

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function JobCard({ job, onRefresh }) {

  const handleStatusChange = async (e) => {
    await updateJob(job.id, { ...job, status: e.target.value });
    onRefresh();
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this application?')) {
      await deleteJob(job.id);
      onRefresh();
    }
  };

  return (
    <div className="job-card">
      <div className="card-header">
        <div>
          <h3>{job.companyName}</h3>
          <p>{job.position}</p>
          {job.location && <p className="meta">📍 {job.location}</p>}
          {job.appliedDate && <p className="meta">📅 {job.appliedDate}</p>}
          {job.notes && <p className="meta">📝 {job.notes}</p>}
        </div>
        <div className="card-actions">
          <select
            value={job.status}
            onChange={handleStatusChange}
            style={{ borderColor: STATUS_COLORS[job.status] }}
          >
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="btn-delete" onClick={handleDelete}>🗑 Delete</button>
        </div>
      </div>
    </div>
  );
}