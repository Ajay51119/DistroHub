// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // A real app would send this to a backend.
    // For this demo, we'll "register" and log them in immediately.
    login({ email, username: email.split('@')[0] });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg text-text-light">
      <div className="relative w-full max-w-md p-8 bg-dark-card rounded-xl shadow-lg border border-border-color backdrop-blur-sm">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#00c8ff" d="M49.6,-49.6C62.5,-34.5,69.5,-17.2,66.1,-2.6C62.8,12.1,49,24.2,36.5,37.1C24.1,49.9,12.1,63.4,-1.6,65.3C-15.3,67.1,-30.5,57.3,-41.8,45.4C-53.1,33.5,-60.5,19.5,-60.8,4.7C-61.1,-10.1,-54.3,-24.1,-43.6,-36.5C-32.9,-48.9,-16.5,-59.7,0.7,-60.1C17.8,-60.4,35.6,-50.3,49.6,-35.1" transform="translate(100 100)" />
          </svg>
        </div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold mb-2 text-neon-green">Register</h1>
          <p className="text-text-muted mb-8">Create your account to start hacking.</p>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form className="space-y-6" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-blue"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-blue"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="confirm-password">Confirm Password</label>
              <input
                id="confirm-password"
                type="password"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-blue"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-neon-green text-dark-bg font-bold rounded-md transition-all duration-300 hover:shadow-neon-green hover:bg-opacity-90"
            >
              Register
            </button>
          </form>
          <div className="mt-6 text-sm text-text-muted">
            Already have an account?{' '}
            <a href="/" className="text-neon-blue hover:underline">Login</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;