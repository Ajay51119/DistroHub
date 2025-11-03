// src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa';
import { useAuth } from '../AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, createMockUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // In a real app, this would be an API call.
    // Here, we'll just check if the fields are filled.
    if (email === 'test@example.com' && password === 'password') {
      login({ email, username: 'cyber_ninja' });
      navigate('/dashboard');
    } else {
      setError('Invalid email or password.');
    }
  };

  const handleGoogleLogin = () => {
    console.log('Initiating Google login... (This would be an OAuth flow)');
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
          <h1 className="text-4xl font-bold mb-2 text-neon-green">Login</h1>
          <p className="text-text-muted mb-8">Access your labs and skills.</p>
          {error && <p className="text-red-500 mb-4">{error}</p>}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-blue"
                placeholder="test@example.com"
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
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-neon-green text-dark-bg font-bold rounded-md transition-all duration-300 hover:shadow-neon-green hover:bg-opacity-90"
            >
              Login
            </button>
          </form>

          <div className="my-6 flex items-center">
            <hr className="flex-grow border-border-color" />
            <span className="mx-4 text-sm text-text-muted">or</span>
            <hr className="flex-grow border-border-color" />
          </div>

          <button
            type="button"
            onClick={() => createMockUser()}
            className="w-full py-2 px-4 bg-dark-bg border border-border-color text-text-light font-bold rounded-md flex items-center justify-center space-x-2 transition-all duration-300 hover:bg-border-color"
          >
            Create Mock User
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;