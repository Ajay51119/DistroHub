// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import LabDetails from './pages/LabDetails';
import Progress from './pages/Progress';
import MyLabs from './pages/MyLabs';
import Settings from './pages/Settings';
import TerminalPage from './pages/TerminalPage';
import CreateNode from './pages/CreateNode';

// A private route component to protect authenticated pages
const PrivateRoute = ({ children, isSidebarCollapsed, toggleSidebar }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/" />;
  }
  return React.cloneElement(children, { isSidebarCollapsed, toggleSidebar });
};

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/lab/:id"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <LabDetails />
              </PrivateRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <Progress />
              </PrivateRoute>
            }
          />
          <Route
            path="/mylabs"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <MyLabs />
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <Settings />
              </PrivateRoute>
            }
          />
          <Route
            path="/terminal"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <TerminalPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/create-machine"
            element={
              <PrivateRoute isSidebarCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar}>
                <CreateNode />
              </PrivateRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;