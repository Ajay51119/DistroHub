// src/components/Shared/CollapsibleSidebar.jsx
import React, { useState, useEffect } from 'react';
import { FaLaptopCode, FaChartBar, FaTrophy, FaCog, FaTerminal, FaChevronRight, FaChevronLeft, FaPlusCircle } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

const CollapsibleSidebar = () => {
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };
  
  if (!user) {
    return null;
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: FaLaptopCode },
    { name: 'My Labs', path: '/mylabs', icon: FaTrophy },
    { name: 'My Progress', path: '/progress', icon: FaChartBar },
    { name: 'Terminal', path: '/terminal', icon: FaTerminal },
    { name: 'Create Machine', path: '/create-machine', icon: FaPlusCircle },
    { name: 'Settings', path: '/settings', icon: FaCog },
  ];

  return (
    <div className={`transition-all duration-300 ${isCollapsed ? 'w-20' : 'w-64'} min-h-screen bg-dark-card border-r border-border-color p-4 flex flex-col`}>
      {/* Logo and App Name with Collapsible Button */}
      <div className={`flex items-center space-x-2 mb-8 ${isCollapsed ? 'justify-center flex-col space-x-0' : ''}`}>
        <FaLaptopCode className="text-neon-green text-3xl" />
        <h2 className={`text-2xl font-bold text-text-light transition-opacity duration-300 ${isCollapsed ? 'opacity-0 w-0 h-0 overflow-hidden' : 'opacity-100'}`}>
          Penetrate
        </h2>
        <button
          onClick={toggleSidebar}
          className={`p-2 bg-dark-bg text-text-light rounded-full border border-border-color transition-colors duration-300 hover:bg-border-color ${isCollapsed ? 'mt-2' : ''}`}
        >
          {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1">
        <ul className="space-y-4">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 transition-colors duration-200 p-2 rounded-md ${
                    isActive
                      ? 'bg-neon-green text-dark-bg font-bold'
                      : 'text-text-muted hover:text-neon-green'
                  } ${isCollapsed ? 'justify-center' : ''}`
                }
              >
                <item.icon className={`text-xl ${isCollapsed ? '' : 'min-w-[20px]'}`} />
                <span className={`transition-opacity duration-300 ${isCollapsed ? 'opacity-0 w-0 h-0 overflow-hidden' : 'opacity-100'}`}>
                  {item.name}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default CollapsibleSidebar;