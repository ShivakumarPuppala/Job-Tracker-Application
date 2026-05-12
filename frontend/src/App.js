import { useState, useEffect } from 'react';
import { getAllJobs, getByStatus, searchJobs } from './Api';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import './App.css';

const STATUSES = ['All', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [jobs, setJobs]           = useState([]);
  const [filter, setFilter]       = useState('All');
  const [search, setSearch]       = useState('');
  const [showForm, setShowForm]   = useState(false);

  useEffect(() => { fetchJobs(); }, [filter]);

  const fetchJobs = async () => {
    const res = filter === 'All' ? await getAllJobs() : await getByStatus(filter);
    setJobs(res.data);
  };

  const handleSearch = async () => {
    if (!search.trim()) return fetchJobs();
    const res = await searchJobs(search);
    setJobs(res.data);
  };

  // Summary counts
  const counts = jobs.reduce((acc, job) => {
    acc[job.status] = (acc[job.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="app">
      <header>
        <h1>🎯 Job Application Tracker</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Close Form' : '➕ Add Application'}
        </button>
      </header>

      {/* Summary Dashboard */}
      <div className="summary">
        {['Applied','Interview','Offer','Rejected'].map(s => (
          <div key={s} className="summary-card">
            <span className="count">{counts[s] || 0}</span>
            <span>{s}</span>
          </div>
        ))}
      </div>

      {/* Add Form */}
      {showForm && <JobForm onJobAdded={() => { fetchJobs(); setShowForm(false); }} />}

      {/* Search + Filter */}
      <div className="controls">
        <div className="search-box">
          <input
            placeholder="Search by company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
        <div className="filters">
          {STATUSES.map(s => (
            <button
              key={s}
              className={filter === s ? 'active' : ''}
              onClick={() => { setFilter(s); setSearch(''); }}
            >{s}</button>
          ))}
        </div>
      </div>

      {/* Job List */}
      <JobList jobs={jobs} onRefresh={fetchJobs} />
    </div>
  );
}