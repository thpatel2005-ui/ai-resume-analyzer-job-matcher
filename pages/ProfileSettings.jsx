import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProfileSettings() {
  const { user, darkMode, toggleTheme } = useAuth();
  return (
    <>
      <PageHeader eyebrow="Profile" title="Account and settings">Manage your basic profile, dashboard preferences, and display mode.</PageHeader>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="panel">
          <h2 className="text-lg font-bold">Profile</h2>
          <div className="mt-5 grid gap-4">
            <input className="input" value={user?.name || ''} readOnly />
            <input className="input" value={user?.email || ''} readOnly />
          </div>
        </div>
        <div className="panel">
          <h2 className="text-lg font-bold">Preferences</h2>
          <button className="btn-secondary mt-5" onClick={toggleTheme}>{darkMode ? 'Use Light Mode' : 'Use Dark Mode'}</button>
        </div>
      </div>
    </>
  );
}
