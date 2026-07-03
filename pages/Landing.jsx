import { Link } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, FileText, Newspaper, ShieldCheck, Sparkles, Star, TrendingUp } from 'lucide-react';

const stats = [
  ['0', 'Resumes Analyzed'],
  ['0', 'Job Matches'],
  ['0', 'Daily News Articles']
];

const features = [
  [FileText, 'Resume Analysis', 'Extract skills, education, experience, projects, certifications, and ATS readiness.'],
  [BriefcaseBusiness, 'Job Recommendations', 'Match candidates to roles using NLP-backed skill and experience scoring.'],
  [Newspaper, 'Business News', 'Track finance, technology, market, economy, startup, and AI updates.'],
  [TrendingUp, 'Skill Gap Detection', 'Identify missing role keywords and get learning recommendations.'],
  [BarChart3, 'ATS Score', 'Visual charts show resume strength, skill distribution, and experience level.'],
  [ShieldCheck, 'Career Assistant', 'Generate interview questions, roadmaps, and resume improvement advice.']
];

export default function Landing() {
  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="gradient-mesh relative overflow-hidden px-6 pb-16 pt-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white"><Sparkles size={20} /></span>
            CareerAI Hub
          </Link>
          <div className="flex items-center gap-3">
            <Link className="text-sm font-semibold text-slate-600 hover:text-brand-700 dark:text-slate-300" to="/login">Login</Link>
            <Link className="btn-primary py-2.5" to="/signup">Get Started</Link>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-10 py-20 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <span className="inline-flex rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-semibold text-brand-700 dark:border-blue-900 dark:bg-slate-900/70 dark:text-blue-200">
              AI-powered career intelligence platform
            </span>
            <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-tight tracking-normal md:text-6xl">
              Build a stronger resume, find better jobs, and follow business trends in one hub.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              CareerAI Hub combines ATS resume scoring, NLP job matching, skill gap analysis, business news, and interview preparation for ambitious job seekers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn-primary" to="/signup">Analyze My Resume</Link>
              <Link className="btn-secondary" to="/login">Open Dashboard</Link>
            </div>
          </div>

          <div className="glass rounded-lg p-5 shadow-soft">
            <div className="rounded-lg bg-white p-5 shadow-sm dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Resume Intelligence</p>
                  <p className="text-2xl font-bold">ATS Score --</p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3 text-brand-700 dark:bg-blue-950 dark:text-blue-200"><FileText /></div>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="rounded-lg border border-slate-100 p-4 dark:border-slate-800">
                    <div className="mb-3 flex items-center justify-between text-sm font-semibold">
                      <span>Skill</span><span>0%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className="h-2 rounded-full bg-brand-600" style={{ width: '0%' }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg bg-slate-950 p-5 text-white">
                <p className="text-sm text-slate-300">Recommended role</p>
                <p className="mt-1 text-xl font-bold">No role loaded</p>
                <p className="mt-3 text-sm text-slate-300">Match percentage: --</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="glass rounded-lg p-6">
              <p className="text-3xl font-bold">{value}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-bold">Career tools that feel like a professional command center</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map(([Icon, title, text]) => (
              <div key={title} className="rounded-lg border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800">
                <Icon className="text-brand-600" />
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 dark:bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {['No testimonial loaded.', 'No testimonial loaded.', 'No testimonial loaded.'].map((quote, index) => (
            <div key={index} className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-950">
              <div className="mb-4 flex text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{quote}</p>
              <p className="mt-5 font-semibold">No name loaded</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-10 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold text-slate-700 dark:text-slate-200">CareerAI Hub</p>
          <div className="flex flex-wrap gap-5">
            <a>About</a><a>Contact</a><a>Privacy Policy</a><a>LinkedIn</a><a>Twitter</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
