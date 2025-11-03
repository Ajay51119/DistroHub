// src/pages/Settings.jsx
import React, { useState } from 'react';
import Sidebar from '../components/Shared/Sidebar';
import { useAuth } from '../AuthContext';

const Settings = () => {
  const { user } = useAuth();
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    console.log('Updating profile:', { username, email });
    // In a real app, you would send this data to a backend API.
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    console.log('Changing password:', { currentPassword, newPassword });
    // In a real app, this would be an API call to change the password.
  };

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold text-neon-blue mb-8">Settings</h1>
        
        {/* Profile Settings Section */}
        <div className="bg-dark-card p-6 rounded-lg mb-8 border border-border-color">
          <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
          <form className="space-y-4" onSubmit={handleProfileUpdate}>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled
              />
              <p className="text-xs text-text-muted mt-1">Email cannot be changed.</p>
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-neon-green text-dark-bg font-bold rounded-md transition-all duration-300 hover:shadow-neon-green hover:bg-opacity-90"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Change Password Section */}
        <div className="bg-dark-card p-6 rounded-lg border border-border-color">
          <h2 className="text-2xl font-bold mb-4">Change Password</h2>
          <form className="space-y-4" onSubmit={handleChangePassword}>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="current-password">Current Password</label>
              <input
                id="current-password"
                type="password"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-left" htmlFor="new-password">New Password</label>
              <input
                id="new-password"
                type="password"
                className="w-full px-4 py-2 bg-dark-bg border border-border-color rounded-md focus:outline-none focus:ring-1 focus:ring-neon-green"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2 bg-neon-green text-dark-bg font-bold rounded-md transition-all duration-300 hover:shadow-neon-green hover:bg-opacity-90"
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;