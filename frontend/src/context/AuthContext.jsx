import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => setUser(null)).finally(() => setLoading(false));
  }, []);
  const login = async (email, password) => setUser(await api('/auth/login', { method: 'POST', body: { email, password } }));
  const register = async (name, email, password) => setUser(await api('/auth/register', { method: 'POST', body: { name, email, password } }));
  const logout = async () => { await api('/auth/logout', { method: 'POST' }); setUser(null); };
  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}
