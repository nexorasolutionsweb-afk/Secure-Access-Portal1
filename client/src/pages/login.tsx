import React, { useState } from 'react';
import { useLocation, Link } from 'wouter';
import { AuthLayout } from '@/components/AuthLayout';
import { getUsers, saveSession } from '@/lib/storage';
import logoImage from '@/assets/images/logo.png';
import { AlertCircle } from 'lucide-react';

export default function Login() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate credentials from localStorage
    const users = getUsers();
    const user = users.find((u: any) => u.username === username && u.password === password);

    if (user) {
      // On successful login: save session and redirect to welcome
      saveSession(user);
      setLocation('/welcome');
    } else {
      // If incorrect, show error message without reloading page
      setError('Invalid username or password');
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col items-center mb-8">
        <img src={logoImage} alt="Logo" className="w-16 h-16 mb-4 object-contain" />
        <h1 className="text-3xl font-bold text-white tracking-wide">Welcome Back</h1>
        <p className="text-white/70 mt-2">Sign in to continue</p>
      </div>

      {error && (
        <div className="mb-[18px] p-3 rounded-lg bg-red-500/20 border border-red-500/50 flex items-center gap-2 text-red-100 text-sm animate-in fade-in slide-in-from-top-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="username">Username</label>
          <input 
            id="username"
            type="text" 
            className="glass-input rounded-lg px-4 py-3 w-full"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
            data-testid="input-username"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Password</label>
          <input 
            id="password"
            type="password" 
            className="glass-input rounded-lg px-4 py-3 w-full"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            data-testid="input-password"
          />
        </div>

        <div className="flex items-center gap-2 mb-[18px]">
          <input 
            type="checkbox" 
            id="remember" 
            className="w-4 h-4 rounded border-white/20 bg-white/10 text-indigo-500 focus:ring-white/50 focus:ring-offset-0 cursor-pointer" 
            data-testid="checkbox-remember"
          />
          <label htmlFor="remember" className="text-sm text-white/80 cursor-pointer">Remember me</label>
        </div>

        <button 
          type="submit" 
          className="glass-button w-full rounded-lg py-3 font-semibold text-white mt-4"
          data-testid="button-login"
        >
          Sign In
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-white/70">
        Don't have an account? <Link href="/register" className="text-white font-medium hover:underline">Register here</Link>
      </div>
    </AuthLayout>
  );
}