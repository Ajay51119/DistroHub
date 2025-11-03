
// src/pages/Dashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import CollapsibleSidebar from '../components/Shared/CollapsibleSidebar';
import LabCard from '../components/Dashboard/LabCard';
import { useAuth } from '../AuthContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const labs = [
  {
    title: 'Web Server Exploitation',
    difficulty: 'Easy',
    description: 'Learn the basics of exploiting web server vulnerabilities.',
    progress: 20,
  },
  {
    title: 'Buffer Overflow 101',
    difficulty: 'Medium',
    description: 'A beginner-friendly guide to finding and exploiting buffer overflows.',
    progress: 50,
  },
  {
    title: 'Privilege Escalation on Linux',
    difficulty: 'Hard',
    description: 'Master the techniques to elevate privileges on a Linux machine.',
    progress: 75,
  },
];

const storageData = [
  { name: 'Used', value: 65 },
  { name: 'Free', value: 35 },
];

const computeData = [
  { name: 'CPU Used', value: 70 },
  { name: 'Available', value: 30 },
];

const nodeData = [
  { name: 'Ubuntu', count: 6 },
  { name: 'Kali Linux', count: 3 },
  { name: 'Parrot OS', count: 2 },
];

const COLORS = ['#00f7ff', '#39ff14', '#ff007f', '#ffae00'];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navigateToCreateMachine = () => {
    navigate('/create-machine');
  };

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <CollapsibleSidebar />

      <div className="flex-1 p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-lime-300">
              Dashboard
            </h1>
            <p className="text-text-muted mt-2 text-lg">
              Welcome back,{' '}
              <span className="text-neon-green font-semibold">
                {user?.username || 'Hacker'}
              </span>
              ! Manage and visualize your machines here.
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-dark-card/70 backdrop-blur-lg text-red-400 font-bold rounded-md border border-red-500
                         transition-all duration-300 hover:bg-gradient-to-r hover:from-red-500 hover:to-red-700
                         hover:text-white hover:shadow-lg hover:shadow-red-500/40"
          >
            Logout
          </button>
        </header>

        {/* Stats & Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Add Machine Card */}
          <div
            className="bg-dark-card/70 backdrop-blur-lg p-6 rounded-lg border border-border-color flex flex-col items-center justify-center text-center shadow-lg hover:shadow-neon-green/30 transition-all cursor-pointer"
            onClick={navigateToCreateMachine}
          >
            <span className="text-5xl mb-3">➕</span>
            <h2 className="text-xl font-bold">Add New Machine</h2>
            <p className="text-sm text-text-muted mt-2">
              Launch a new virtual machine and start hacking instantly.
            </p>
            <button className="mt-4 px-4 py-2 bg-neon-green text-dark-bg rounded-md font-bold transition hover:scale-105">
              Create Machine
            </button>
          </div>

          {/* Storage Usage */}
          <div className="bg-dark-card/70 backdrop-blur-lg p-6 rounded-lg border border-border-color shadow-lg">
            <h2 className="text-lg font-bold mb-4">Storage Usage</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={storageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label
                >
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Compute Usage */}
          <div className="bg-dark-card/70 backdrop-blur-lg p-6 rounded-lg border border-border-color shadow-lg">
            <h2 className="text-lg font-bold mb-4">Compute Usage</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={computeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  label
                >
                  {computeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index + 1]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Running Nodes Section */}
        <div className="bg-dark-card/70 backdrop-blur-lg p-6 rounded-lg border border-border-color mb-10 shadow-lg">
          <h2 className="text-xl font-bold mb-4">Running Nodes</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={nodeData}>
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Bar dataKey="count" fill="#00f7ff" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Available Labs */}
        <section>
          <h2 className="text-2xl font-bold mb-4">Available Labs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labs.map((lab, index) => (
              <div
                key={index}
                className="animate-fadeIn"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'both',
                }}
              >
                <LabCard {...lab} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;