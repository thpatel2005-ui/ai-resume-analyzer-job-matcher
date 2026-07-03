import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('careerai_token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('careerai_user');
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      localStorage.removeItem('careerai_user');
      localStorage.removeItem('careerai_token');
      return null;
    }
  });
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('careerai_theme') === 'dark');

  const persistSession = (payload) => {
    localStorage.setItem('careerai_token', payload.token);
    localStorage.setItem('careerai_user', JSON.stringify(payload.user));
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (credentials) => {
    const { data } = await api.post('/auth/login', credentials);
    persistSession(data);
  };

  const signup = async (details) => {
    const { data } = await api.post('/auth/signup', details);
    persistSession(data);
  };

  const logout = () => {
    localStorage.removeItem('careerai_token');
    localStorage.removeItem('careerai_user');
    setToken(null);
    setUser(null);
  };

  const toggleTheme = () => {
    const next = !darkMode;
    localStorage.setItem('careerai_theme', next ? 'dark' : 'light');
    setDarkMode(next);
  };

  const value = useMemo(() => ({ token, user, darkMode, login, signup, logout, toggleTheme }), [token, user, darkMode]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
