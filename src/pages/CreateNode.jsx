// src/pages/CreateNode.jsx
import React, { useState } from 'react';
import Sidebar from '../components/Shared/Sidebar';

const CreateNode = ({ isSidebarCollapsed, toggleSidebar }) => {
  const [os, setOs] = useState('Kali Linux');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleCreateMachine = (e) => {
    e.preventDefault();
    console.log('Creating machine with:', { os, username, password });
    // In a real application, you would send this data to your backend API
    // to start the machine creation process.
    alert(`Starting ${os} machine for user: ${username}`);
  };

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      <div className={`flex-1 p-8 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <h1 className="text-4xl font-bold text-neon-blue mb-8">Create New Machine</h1>
        <div className="bg-dark-card p-6 rounded-lg border border-border-color max-w-lg mx-auto">
          <form onSubmit={handleCreateMachine} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="os">
                Operating System
              </label>
              <select
                id="os"
                value={os}
                onChange={(e) => setOs(e.target.value)}
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
              >
                <option value="Kali Linux">Kali Linux</option>
                <option value="Ubuntu Server">Ubuntu Server</option>
                <option value="Windows Server">Windows Server</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="username">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                placeholder="e.g., hacker"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-neon-green text-dark-bg font-bold rounded-md transition-all duration-300 hover:shadow-neon-green hover:bg-opacity-90"
            >
              Create Machine
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateNode;