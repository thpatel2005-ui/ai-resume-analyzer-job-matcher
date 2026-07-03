import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      await signup(form);
      navigate('/app');
    } catch {
      setError('Could not create account. Check your details and try again.');
    }
  };

  return (
    <main className="gradient-mesh flex min-h-screen items-center justify-center px-6 py-12">
      <form onSubmit={submit} className="glass w-full max-w-lg rounded-lg p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Create your CareerAI account</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Start analyzing resumes and matching jobs in minutes.</p>
        <div className="mt-7 grid gap-4">
          <input className="input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <input className="input" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required />
        </div>
        {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
        <button className="btn-primary mt-6 w-full" type="submit">Signup</button>
        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">Already registered? <Link className="font-semibold text-brand-700 dark:text-blue-300" to="/login">Login</Link></p>
      </form>
    </main>
  );
}
