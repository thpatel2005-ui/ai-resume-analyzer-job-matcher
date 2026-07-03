import { useEffect, useMemo, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

export default function JobMatching() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ title: '', location: '', experience: '', salary: '' });

  useEffect(() => {
    api.get('/jobs/matches').then((res) => setJobs(res.data)).catch(() => setJobs([]));
  }, []);

  const filtered = useMemo(() => jobs.filter((job) =>
    job.title.toLowerCase().includes(filters.title.toLowerCase()) &&
    job.location.toLowerCase().includes(filters.location.toLowerCase())
  ), [jobs, filters]);

  return (
    <>
      <PageHeader eyebrow="AI Job Matching" title="Recommended jobs based on your resume">Filter roles, compare skill fit, review missing skills, and decide where to apply with confidence.</PageHeader>
      <div className="panel mb-6 grid gap-3 md:grid-cols-4">
        <input className="input" placeholder="Job Title" value={filters.title} onChange={(e) => setFilters({ ...filters, title: e.target.value })} />
        <input className="input" placeholder="Location" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
        <input className="input" placeholder="Experience" value={filters.experience} onChange={(e) => setFilters({ ...filters, experience: e.target.value })} />
        <input className="input" placeholder="Salary Range" value={filters.salary} onChange={(e) => setFilters({ ...filters, salary: e.target.value })} />
      </div>
      <div className="grid gap-5">
        {filtered.map((job) => (
          <article key={job.id} className="panel">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-700 dark:text-blue-300">{job.company}</p>
                <h2 className="mt-1 text-2xl font-bold">{job.title}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500"><MapPin size={16} /> {job.location} · {job.salary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(job.requiredSkills || []).map((skill) => <span key={skill} className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-brand-700 dark:bg-blue-950 dark:text-blue-200">{skill}</span>)}
                </div>
              </div>
              <div className="min-w-64 rounded-lg bg-slate-50 p-5 dark:bg-slate-800">
                <p className="text-4xl font-bold text-brand-600">{job.matchScore}%</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">Match Percentage</p>
                <button className="btn-primary mt-4 w-full"><Search size={16} /> Apply</button>
              </div>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <ProgressBar label="Skill Match Score" value={job.skillMatchScore} />
              <ProgressBar label="Experience Match Score" value={job.experienceMatchScore} />
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <SkillBox title="Missing Skills" items={job.missingSkills || []} />
              <SkillBox title="Learning Recommendations" items={job.learningRecommendations || []} />
            </div>
          </article>
        ))}
        {!filtered.length && <p className="text-sm text-slate-500">No job matches loaded.</p>}
      </div>
    </>
  );
}

function SkillBox({ title, items }) {
  return (
    <div className="rounded-lg border border-slate-100 p-4 dark:border-slate-800">
      <h3 className="font-bold">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.length ? items.map((item) => <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800" key={item}>{item}</span>) : <span className="text-sm text-slate-500">No gaps found.</span>}
      </div>
    </div>
  );
}
