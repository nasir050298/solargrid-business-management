import React, { createContext, useContext, useMemo, useState } from 'react';
import { login as apiLogin } from '../lib/api';

type User = { id: string; name: string; email: string; role: string };
type AuthContextValue = {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('solargrid_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('solargrid_token'));

  async function doLogin(email: string, password: string) {
    const data = await apiLogin(email, password);
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('solargrid_user', JSON.stringify(data.user));
    localStorage.setItem('solargrid_token', data.token);
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem('solargrid_user');
    localStorage.removeItem('solargrid_token');
  }

  const value = useMemo(() => ({ user, token, login: doLogin, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
