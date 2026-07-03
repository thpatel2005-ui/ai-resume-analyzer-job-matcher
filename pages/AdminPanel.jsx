import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import '../chartSetup.js';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';

export default function AdminPanel() {
  const [analytics, setAnalytics] = useState({ totalUsers: 0, resumesUploaded: 0, jobsPosted: 0, newsArticles: 0 });
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [news, setNews] = useState([]);
  const emptyJobForm = { title: '', company: '', location: '', salary: '', experience: '', skills_required: '', description: '' };
  const emptyNewsForm = { title: '', category: '', content: '', image: '', source: '' };
  const [jobForm, setJobForm] = useState(emptyJobForm);
  const [newsForm, setNewsForm] = useState(emptyNewsForm);

  const load = () => {
    api.get('/admin/analytics').then((res) => setAnalytics(res.data)).catch(() => setAnalytics({ totalUsers: 0, resumesUploaded: 0, jobsPosted: 0, newsArticles: 0 }));
    api.get('/admin/users').then((res) => setUsers(res.data)).catch(() => setUsers([]));
    api.get('/admin/jobs').then((res) => setJobs(res.data)).catch(() => setJobs([]));
    api.get('/admin/news').then((res) => setNews(res.data)).catch(() => setNews([]));
  };

  useEffect(load, []);

  const createJob = async (event) => {
    event.preventDefault();
    await api.post('/admin/jobs', jobForm).catch(() => null);
    setJobForm(emptyJobForm);
    load();
  };

  const createNews = async (event) => {
    event.preventDefault();
    await api.post('/admin/news', newsForm).catch(() => null);
    setNewsForm(emptyNewsForm);
    load();
  };

  return (
    <>
      <PageHeader eyebrow="Admin Panel" title="Manage users, jobs, news, and analytics">Administrative tools for maintaining the platform content and tracking project usage.</PageHeader>
      <div className="grid gap-5 md:grid-cols-4">
        {Object.entries(analytics).map(([key, value]) => <div className="panel" key={key}><p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm capitalize text-slate-500">{key.replace(/([A-Z])/g, ' $1')}</p></div>)}
      </div>
      <div className="mt-6 panel">
        <h2 className="mb-5 text-lg font-bold">Analytics</h2>
        <Bar data={{ labels: ['Users', 'Resumes', 'Jobs', 'News'], datasets: [{ label: 'Total', data: [analytics.totalUsers, analytics.resumesUploaded, analytics.jobsPosted, analytics.newsArticles], backgroundColor: '#2563eb', borderRadius: 6 }] }} />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <form className="panel" onSubmit={createJob}>
          <h2 className="text-lg font-bold">Add Job</h2>
          <div className="mt-4 grid gap-3">
            {['title', 'company', 'location', 'salary', 'experience', 'skills_required'].map((field) => <input key={field} className="input" placeholder={field.replace('_', ' ')} value={jobForm[field]} onChange={(e) => setJobForm({ ...jobForm, [field]: e.target.value })} required={field !== 'salary'} />)}
            <textarea className="input min-h-28" placeholder="Description" value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} />
          </div>
          <button className="btn-primary mt-4">Add Job</button>
        </form>
        <form className="panel" onSubmit={createNews}>
          <h2 className="text-lg font-bold">Add News</h2>
          <div className="mt-4 grid gap-3">
            {['title', 'category', 'source', 'image'].map((field) => <input key={field} className="input" placeholder={field} value={newsForm[field]} onChange={(e) => setNewsForm({ ...newsForm, [field]: e.target.value })} required={field !== 'image'} />)}
            <textarea className="input min-h-28" placeholder="Content" value={newsForm.content} onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })} required />
          </div>
          <button className="btn-primary mt-4">Add News</button>
        </form>
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <AdminList title="Users" rows={users} fields={['name', 'email', 'role']} />
        <AdminList title="Jobs" rows={jobs} fields={['title', 'company', 'location']} />
        <AdminList title="News" rows={news} fields={['title', 'category', 'source']} />
      </div>
    </>
  );
}

function AdminList({ title, rows, fields }) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <div className="space-y-3">
        {rows.slice(0, 8).map((row) => <div className="rounded-lg border border-slate-100 p-3 text-sm dark:border-slate-800" key={row.id}>{fields.map((field) => <p key={field}><b>{field}:</b> {row[field]}</p>)}</div>)}
        {!rows.length && <p className="text-sm text-slate-500">No records loaded.</p>}
      </div>
    </div>
  );
}
