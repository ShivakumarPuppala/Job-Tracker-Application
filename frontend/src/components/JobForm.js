import { useState } from 'react';
import { createJob } from '../Api'

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function JobForm({ onJobAdded }) {
  const [form, setForm] = useState({
    companyName: '', position: '', status: 'Applied',
    location: '', appliedDate: '', notes: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.companyName || !form.position) return alert('Company and Position required!');
    await createJob(form);
    setForm({ companyName: '', position: '', status: 'Applied', location: '', appliedDate: '', notes: '' });
    onJobAdded(); // refresh list
  };

  return (
    <div className="form-card">
      <h2>➕ Add Job Application</h2>
      <div className="form-grid">
        <input name="companyName" placeholder="Company Name *" value={form.companyName} onChange={handleChange} />
        <input name="position"    placeholder="Position *"     value={form.position}    onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
        <input name="location"    placeholder="Location"       value={form.location}    onChange={handleChange} />
        <input name="appliedDate" type="date"                  value={form.appliedDate} onChange={handleChange} />
        <input name="notes"       placeholder="Notes"          value={form.notes}       onChange={handleChange} />
      </div>
      <button className="btn-primary" onClick={handleSubmit}>Add Application</button>
    </div>
  );
}