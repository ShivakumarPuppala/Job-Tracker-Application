import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

export const getAllJobs    = ()          => API.get('/jobs');
export const getByStatus  = (status)    => API.get(`/jobs/status/${status}`);
export const searchJobs   = (name)      => API.get(`/jobs/search/${name}`);
export const createJob    = (job)       => API.post('/jobs', job);
export const updateJob    = (id, job)   => API.put(`/jobs/${id}`, job);
export const deleteJob    = (id)        => API.delete(`/jobs/${id}`);