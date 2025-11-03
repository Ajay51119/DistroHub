// src/pages/Progress.jsx
import React from 'react';
import Sidebar from '../components/Shared/Sidebar';

const completedLabs = [
  { title: 'SQL Injection Basics', date: 'July 14, 2025' },
  { title: 'OSINT Fundamentals', date: 'June 28, 2025' },
];

const Progress = () => {
  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold text-neon-green mb-8">My Progress</h1>
        <div className="bg-dark-card p-6 rounded-lg border border-border-color">
          <h2 className="text-2xl font-bold mb-4">Completed Labs</h2>
          <div className="space-y-4">
            {completedLabs.map((lab, index) => (
              <div key={index} className="flex justify-between items-center bg-border-color p-4 rounded-md">
                <span className="font-semibold">{lab.title}</span>
                <span className="text-sm text-text-muted">Completed: {lab.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;