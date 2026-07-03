import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, BriefcaseBusiness, FileText, LayoutDashboard, LogOut, MessageCircle, Moon, Newspaper, Settings, Shield, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  [LayoutDashboard, 'Dashboard', '/app'],
  [FileText, 'Resume Analysis', '/app/resume'],
  [BriefcaseBusiness, 'Job Matching', '/app/jobs'],
  [Newspaper, 'Business News', '/app/news'],
  [MessageCircle, 'CareerAI Chat', '/app/chat'],
  [User, 'Profile', '/app/profile'],
  [Settings, 'Settings', '/app/settings'],
  [Shield, 'Admin', '/app/admin']
];

export default function DashboardLayout() {
  const { user, logout, darkMode, toggleTheme } = useAuth();
  const navigate = useNavigate();
  const isTestName = ['test', 'user'].every((part) => user?.name?.toLowerCase().includes(part));
  const displayName = isTestName ? '' : user?.name || '';
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:block">
        <div className="flex items-center gap-3 text-xl font-bold">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white"><BarChart3 size={20} /></span>
          CareerAI Hub
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map(([Icon, label, to]) => (
            <NavLink key={to} end={to === '/app'} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-blue-50 text-brand-700 dark:bg-blue-950 dark:text-blue-200' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
              <Icon size={19} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/88">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
              <p className="font-bold">{displayName}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="rounded-lg border border-slate-200 p-2 dark:border-slate-700" onClick={toggleTheme} title="Toggle theme">
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300" onClick={() => { logout(); navigate('/'); }} title="Logout">
                <LogOut size={18} />
              </button>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto lg:hidden">
            {navItems.slice(0, 6).map(([Icon, label, to]) => (
              <NavLink key={to} end={to === '/app'} to={to} className="flex min-w-fit items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700">
                <Icon size={15} /> {label}
              </NavLink>
            ))}
          </div>
        </header>
        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
