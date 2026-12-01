import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('prikshita_admin_token');
    if (!token) {
      setAdmin(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get('/admin/auth/me');
      setAdmin(data.admin);
    } catch {
      localStorage.removeItem('prikshita_admin_token');
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    const { data } = await api.post('/admin/auth/login', { email, password });
    localStorage.setItem('prikshita_admin_token', data.token);
    setAdmin(data.admin);
    return data.admin;
  };

  const logout = async () => {
    try {
      await api.post('/admin/auth/logout');
    } catch {
      // ignore
    }
    localStorage.removeItem('prikshita_admin_token');
    setAdmin(null);
  };

  const canEdit = admin && ['super_admin', 'editor'].includes(admin.role);
  const isSuperAdmin = admin && admin.role === 'super_admin';

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, checkAuth, canEdit, isSuperAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
