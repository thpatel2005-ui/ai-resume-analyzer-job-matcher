import { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { BriefcaseBusiness, FileCheck2, Newspaper, Send } from 'lucide-react';
import '../chartSetup.js';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

export default function DashboardHome() {
  const [data, setData] = useState(null);
  useEffect(() => {
    api.get('/dashboard').then((res) => setData(res.data)).catch(() => setData({
      atsScore: 0,
      totalApplications: 0,
      recommendedJobs: 0,
      newsFeed: [],
      skillTracker: []
    }));
  }, []);

  const widgets = data || { atsScore: 0, totalApplications: 0, recommendedJobs: 0, skillTracker: [], newsFeed: [] };
  const hasSkills = widgets.skillTracker.length > 0;
  const hasNews = widgets.newsFeed.length > 0;
  return (
    <>
      <PageHeader eyebrow="Dashboard" title="Career intelligence overview">Track resume health, job recommendations, applications, news, and skill growth from one professional workspace.</PageHeader>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FileCheck2} label="ATS Score" value={`${widgets.atsScore}/100`} />
        <StatCard icon={Send} label="Total Applications" value={widgets.totalApplications} tone="sky" />
        <StatCard icon={BriefcaseBusiness} label="Recommended Jobs" value={widgets.recommendedJobs} />
        <StatCard icon={Newspaper} label="News Feed Items" value={widgets.newsFeed.length} tone="slate" />
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="panel">
          <h2 className="mb-5 text-lg font-bold">Skill Improvement Tracker</h2>
          <div className="space-y-5">
            {hasSkills ? widgets.skillTracker.map((item) => <ProgressBar key={item.skill} label={item.skill} value={item.progress} />) : <p className="text-sm text-slate-500">No skill data loaded.</p>}
          </div>
        </div>
        <div className="panel">
          <h2 className="mb-5 text-lg font-bold">ATS Distribution</h2>
          <Doughnut data={{ labels: ['Score', 'Remaining'], datasets: [{ data: [widgets.atsScore, 100 - widgets.atsScore], backgroundColor: ['#2563eb', '#e2e8f0'], borderWidth: 0 }] }} />
        </div>
      </div>
      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <div className="panel">
          <h2 className="mb-5 text-lg font-bold">Weekly Applications</h2>
          <Bar data={{ labels: [], datasets: [{ label: 'Applications', data: [], backgroundColor: '#2563eb', borderRadius: 6 }] }} />
        </div>
        <div className="panel">
          <h2 className="mb-4 text-lg font-bold">Latest Business News</h2>
          <div className="space-y-4">
            {hasNews ? widgets.newsFeed.map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-100 p-4 dark:border-slate-800">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.source}</p>
              </div>
            )) : <p className="text-sm text-slate-500">No news items loaded.</p>}
          </div>
        </div>
      </div>
    </>
  );
}
