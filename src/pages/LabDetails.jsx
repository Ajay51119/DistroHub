// src/pages/LabDetails.jsx
import React from 'react';
import { FaPlay, FaStop, FaRedo } from 'react-icons/fa';
import Terminal from '../components/Shared/Terminal'; // <-- Add this import

const LabDetails = () => {
  const labStatus = 'Running'; // 'Stopped', 'Running'
  const isRunning = labStatus === 'Running';

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <div className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-neon-green">Web Server Exploitation</h1>
          <div className="flex items-center space-x-4 mt-2">
            <span className="px-3 py-1 text-sm font-semibold text-white rounded-full bg-green-500">Easy</span>
            <p className="text-text-muted">Learn the basics of exploiting web server vulnerabilities.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Instructions</h2>
            <div className="space-y-4">
              <div className="bg-dark-card p-4 rounded-lg border border-border-color">
                <h3 className="text-lg font-semibold mb-2">Task 1: Reconnaissance</h3>
                <p className="text-sm text-text-muted">Use `nmap` to scan the target machine for open ports and services.</p>
              </div>
              <div className="bg-dark-card p-4 rounded-lg border border-border-color">
                <h3 className="text-lg font-semibold mb-2">Task 2: Finding Vulnerabilities</h3>
                <p className="text-sm text-text-muted">Analyze the service versions and search for public exploits.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-dark-card p-4 rounded-lg border border-border-color h-full flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Lab Terminal</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-muted">Status:</span>
                  <span className={`text-sm font-semibold ${isRunning ? 'text-neon-green' : 'text-red-500'}`}>
                    {isRunning ? 'Running' : 'Stopped'}
                  </span>
                  <span className="text-sm text-text-muted">|</span>
                  <span className="text-sm text-text-muted">Time: 02:34:12</span>
                  <button className="p-2 rounded-md bg-border-color hover:bg-red-500 transition-colors duration-200">
                    <FaStop />
                  </button>
                  <button className="p-2 rounded-md bg-border-color hover:bg-neon-blue transition-colors duration-200">
                    <FaRedo />
                  </button>
                </div>
              </div>
              <div className="flex-1">
                {/* Replace the placeholder with the new Terminal component */}
                <Terminal />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabDetails;