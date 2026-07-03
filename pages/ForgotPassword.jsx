import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const submit = async (event) => {
    event.preventDefault();
    await api.post('/auth/forgot-password', { email });
    setMessage('Password reset instructions have been queued.');
  };
  return (
    <main className="gradient-mesh flex min-h-screen items-center justify-center px-6 py-12">
      <form onSubmit={submit} className="glass w-full max-w-md rounded-lg p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-slate-950 dark:text-white">Forgot Password</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Enter your email to receive reset instructions.</p>
        <input className="input mt-7" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button className="btn-primary mt-5 w-full" type="submit">Send Reset Link</button>
        {message && <p className="mt-4 text-sm font-medium text-green-600">{message}</p>}
        <Link className="mt-5 block text-sm text-brand-700 dark:text-blue-300" to="/login">Back to login</Link>
      </form>
    </main>
  );
}
