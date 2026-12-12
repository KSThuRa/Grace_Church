"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "admin" | "member";
export type User = { name: string; email: string; role: Role };
type Stored = User & { password: string };

const SESSION = "grace_session";
const USERS = "grace_users";
const defaults: Stored[] = [
  { name: "Pastor Admin", email: "admin@grace.church", password: "admin123", role: "admin" },
  { name: "Mary Johnson", email: "member@grace.church", password: "member123", role: "member" },
];

const read = (): Stored[] => {
  try { return [...defaults, ...(JSON.parse(localStorage.getItem(USERS) || "[]") as Stored[])]; } catch { return defaults; }
};

type Ctx = {
  user: User | null; ready: boolean;
  login: (email: string, password: string) => User | null;
  register: (name: string, email: string, password: string) => string | null;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
};
const AuthCtx = createContext<Ctx>(null as unknown as Ctx);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const s = localStorage.getItem(SESSION); if (s) setUser(JSON.parse(s)); } catch {}
    setReady(true);
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    try { u ? localStorage.setItem(SESSION, JSON.stringify(u)) : localStorage.removeItem(SESSION); } catch {}
  };

  const login = useCallback((email: string, password: string) => {
    const f = read().find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!f) return null;
    const u = { name: f.name, email: f.email, role: f.role };
    persist(u);
    return u;
  }, []);

  const register = useCallback((name: string, email: string, password: string) => {
    if (read().some((u) => u.email.toLowerCase() === email.toLowerCase())) return "An account with this email already exists.";
    try {
      const extra = JSON.parse(localStorage.getItem(USERS) || "[]");
      extra.push({ name, email, password, role: "member" });
      localStorage.setItem(USERS, JSON.stringify(extra));
    } catch {}
    persist({ name, email, role: "member" });
    return null;
  }, []);

  const logout = useCallback(() => persist(null), []);
  const updateUser = useCallback((patch: Partial<User>) => setUser((u) => {
    if (!u) return u;
    const n = { ...u, ...patch };
    try { localStorage.setItem(SESSION, JSON.stringify(n)); } catch {}
    return n;
  }), []);

  return <AuthCtx.Provider value={{ user, ready, login, register, logout, updateUser }}>{children}</AuthCtx.Provider>;
}
