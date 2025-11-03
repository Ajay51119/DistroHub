// src/pages/Leaderboard.jsx
import React from 'react';
import Sidebar from '../components/Shared/Sidebar';

const leaderboardData = [
  { rank: 1, username: 'cyber_ninja', points: 1540 },
  { rank: 2, username: 'net-runner', points: 1420 },
  { rank: 3, username: 'ghost_hacker', points: 1380 },
  { rank: 4, username: 'pawn_star', points: 1250 },
  { rank: 5, username: 'hacker_one', points: 1100 },
];

const Leaderboard = () => {
  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold text-neon-blue mb-8">Leaderboard</h1>
        <div className="bg-dark-card p-6 rounded-lg border border-border-color">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-border-color">
                <th className="px-4 py-2 text-left text-text-muted">Rank</th>
                <th className="px-4 py-2 text-left text-text-muted">Username</th>
                <th className="px-4 py-2 text-left text-text-muted">Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardData.map((user, index) => (
                <tr key={index} className="border-t border-border-color hover:bg-border-color transition-colors duration-200">
                  <td className="px-4 py-2 font-bold text-neon-purple">{user.rank}</td>
                  <td className="px-4 py-2">{user.username}</td>
                  <td className="px-4 py-2 font-bold">{user.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;