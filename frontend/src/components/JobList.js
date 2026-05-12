import JobCard from './JobCard';

export default function JobList({ jobs, onRefresh }) {
  if (jobs.length === 0) return <p className="empty">No applications found.</p>;

  return (
    <div className="job-list">
      {jobs.map(job => (
        <JobCard key={job.id} job={job} onRefresh={onRefresh} />
      ))}
    </div>
  );
}