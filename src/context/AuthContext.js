import React, { createContext, useContext, useState } from 'react';
import { getSession, getUsers, saveSession, saveUsers } from '../utils/storage';
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession);
  const signUp = (name, email, password) => {
    const users = getUsers();
    if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) return 'An account with this email already exists.';
    const next = { id: `user_${Date.now()}`, name, email, password };
    saveUsers([...users, next]); const profile = { id: next.id, name: next.name, email: next.email };
    setUser(profile); saveSession(profile); return '';
  };
  const login = (email, password) => {
    const found = getUsers().find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!found) return 'Email or password is incorrect.';
    const profile = { id: found.id, name: found.name, email: found.email }; setUser(profile); saveSession(profile); return '';
  };
  const demoLogin = () => {
    const users = getUsers(); let found = users.find((item) => item.email === 'demo@taskflow.app');
    if (!found) { found = { id: 'demo-user', name: 'Alex Morgan', email: 'demo@taskflow.app', password: 'demo123' }; saveUsers([...users, found]); }
    const profile = { id: found.id, name: found.name, email: found.email }; setUser(profile); saveSession(profile);
  };
  const logout = () => { setUser(null); saveSession(null); };
  return <AuthContext.Provider value={{ user, login, signUp, demoLogin, logout }}>{children}</AuthContext.Provider>;
}
