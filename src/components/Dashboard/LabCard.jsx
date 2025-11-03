// src/components/Dashboard/LabCard.jsx
import React from 'react';

const LabCard = ({ title, difficulty, description, progress }) => {
  const difficultyColors = {
    Easy: 'from-green-400 to-green-600 shadow-green-400/50',
    Medium: 'from-yellow-400 to-yellow-600 shadow-yellow-400/50',
    Hard: 'from-red-400 to-red-600 shadow-red-400/50',
  };

  return (
    <div className="bg-dark-card/70 backdrop-blur-lg rounded-xl p-6 border border-border-color 
                    transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/40
                    transform hover:-translate-y-1">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-text-light tracking-wide">{title}</h3>
        <span
          className={`px-4 py-1 text-sm font-semibold text-white rounded-full bg-gradient-to-r ${difficultyColors[difficulty]} 
                     shadow-md transition-transform duration-300 hover:scale-110`}
        >
          {difficulty}
        </span>
      </div>

      {/* Description */}
      <p className="text-text-muted text-sm leading-relaxed mb-5">{description}</p>

      {/* Progress Bar */}
      {progress !== undefined && (
        <div className="mb-5">
          <div className="w-full bg-border-color/40 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-neon-blue to-purple-500 h-2.5 rounded-full animate-pulse"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-xs text-text-muted block mt-1">{progress}% Completed</span>
        </div>
      )}

      {/* Start Lab Button */}
      <button
        className="w-full py-2.5 bg-gradient-to-r from-neon-green to-lime-400 text-dark-bg font-bold 
                   rounded-lg shadow-md shadow-neon-green/40 transition-all duration-300 
                   hover:shadow-lg hover:shadow-neon-green/60 hover:scale-105 hover:animate-pulse"
      >
        🚀 Start Lab
      </button>
    </div>
  );
};

export default LabCard;
