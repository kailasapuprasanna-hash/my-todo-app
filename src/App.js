import React, { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TaskProvider } from './context/TaskContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { getTheme } from './utils/storage';
function AppContent() {
  const { user } = useAuth();
  useEffect(() => { document.documentElement.dataset.theme = getTheme(); }, []);
  return user ? <TaskProvider><DashboardPage /></TaskProvider> : <AuthPage />;
}
// Authentication controls which full page the user can access.
export default function App() { return <AuthProvider><AppContent /></AuthProvider>; }
