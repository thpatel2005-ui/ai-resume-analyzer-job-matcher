import { useMemo, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { UploadCloud } from 'lucide-react';
import '../chartSetup.js';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';
import ProgressBar from '../components/ProgressBar.jsx';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!file) {
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append('resume', file);
    try {
      const { data } = await api.post('/resumes/analyze', formData);
      setAnalysis(data);
    } catch {
      setAnalysis(null);
    } finally {
      setLoading(false);
    }
  };

  const chartData = useMemo(() => {
    const skills = analysis?.skillDistribution || {};
    return {
      labels: Object.keys(skills),
      datasets: [{ label: 'Skills', data: Object.values(skills), backgroundColor: '#2563eb', borderRadius: 6 }]
    };
  }, [analysis]);

  return (
    <>
      <PageHeader eyebrow="AI Resume Analyzer" title="Upload resume and generate ATS insights">Supported formats: PDF, DOCX, and TXT. The analyzer extracts key sections, scores ATS quality, finds weak keywords, and recommends improvements.</PageHeader>
      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="panel">
          <label className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-blue-200 bg-blue-50/50 p-8 text-center dark:border-blue-900 dark:bg-blue-950/30">
            <UploadCloud className="mb-4 text-brand-600" size={42} />
            <span className="font-bold">{file ? file.name : 'Choose resume file'}</span>
            <span className="mt-2 text-sm text-slate-500 dark:text-slate-400">PDF, DOCX, or TXT up to 8MB</span>
            <input className="hidden" type="file" accept=".pdf,.docx,.txt" onChange={(e) => setFile(e.target.files[0])} />
          </label>
          <button className="btn-primary mt-5 w-full" onClick={submit} disabled={loading}>{loading ? 'Analyzing...' : 'Analyze Resume'}</button>
        </div>
        <div className="panel">
          <h2 className="text-lg font-bold">ATS Score</h2>
          <div className="mt-6 grid items-center gap-6 md:grid-cols-[220px_1fr]">
            <Doughnut data={{ labels: ['ATS Score', 'Gap'], datasets: [{ data: [analysis?.atsScore || 0, 100 - (analysis?.atsScore || 0)], backgroundColor: ['#2563eb', '#e2e8f0'], borderWidth: 0 }] }} />
            <div>
              <p className="text-5xl font-bold">{analysis?.atsScore || '--'}<span className="text-xl text-slate-400">/100</span></p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Experience level: {analysis?.experienceLevel || 'Pending analysis'}</p>
              {analysis && <ProgressBar label="Action Verb Usage" value={Math.min((analysis.actionVerbUsage?.count || 0) * 12, 100)} />}
            </div>
          </div>
        </div>
      </div>
      {analysis && (
        <div className="mt-6 grid gap-5 xl:grid-cols-2">
          <div className="panel">
            <h2 className="mb-5 text-lg font-bold">Extracted Information</h2>
            <div className="grid gap-3 text-sm">
              <p><b>Name:</b> {analysis.profile?.name || 'Not detected'}</p>
              <p><b>Email:</b> {analysis.profile?.email || 'Not detected'}</p>
              <p><b>Phone:</b> {analysis.profile?.phone || 'Not detected'}</p>
              <p><b>Skills:</b> {analysis.profile?.skills?.join(', ') || 'Not detected'}</p>
            </div>
          </div>
          <div className="panel">
            <h2 className="mb-5 text-lg font-bold">Skill Distribution</h2>
            <Bar data={chartData} />
          </div>
          <InsightList title="Missing Skills" items={analysis.missingSkills || []} />
          <InsightList title="AI Recommendations" items={analysis.recommendations || []} />
          <InsightList title="Formatting and Grammar" items={[...(analysis.formattingIssues || []), ...(analysis.grammarSuggestions || [])]} />
          <InsightList title="Weak Keywords" items={analysis.weakKeywords || []} />
        </div>
      )}
    </>
  );
}

function InsightList({ title, items }) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {items.length ? items.map((item) => <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800" key={item}>{item}</span>) : <span className="text-sm text-slate-500">No issues found.</span>}
      </div>
    </div>
  );
}
