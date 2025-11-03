// src/components/Shared/Layout.jsx
import React, { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="flex min-h-screen bg-dark-bg text-text-light">
      <Sidebar isCollapsed={isCollapsed} onToggle={toggleSidebar} />
      <main
        className={`flex-1 p-8 transition-all duration-300 ${
          isCollapsed ? 'ml-20' : 'ml-64'
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;