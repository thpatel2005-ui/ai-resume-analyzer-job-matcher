import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      await login(form);
      navigate('/app');
    } catch {
      setError('Invalid email or password.');
    }
  };

  return (
    <main className="gradient-mesh flex min-h-screen items-center justify-center px-6 py-12">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-lg p-8 shadow-soft">
        <Link to="/" className="mb-8 flex items-center gap-2 text-xl font-bold text-slate-950 dark:text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white"><Sparkles size={20} /></span>
          CareerAI Hub
        </Link>
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Log in to access your dashboard.</p>
        <div className="mt-7 space-y-4">
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
        <button className="btn-primary mt-6 w-full" type="submit">Login</button>
        <div className="mt-5 flex justify-between text-sm">
          <Link className="text-brand-700 dark:text-blue-300" to="/forgot-password">Forgot Password?</Link>
          <Link className="text-slate-600 dark:text-slate-300" to="/signup">Create account</Link>
        </div>
      </form>
    </main>
  );
}
