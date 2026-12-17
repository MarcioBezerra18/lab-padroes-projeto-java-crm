import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { api } from '../api';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  pending: boolean;
  error: string | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  register(email: string, name: string, password: string): Promise<void>;
  setUser(user: User): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api.getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Não foi possível validar sua sessão.');
      })
      .finally(() => {
        if (active) setPending(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function signIn(email: string, password: string): Promise<void> {
    setError(null);
    try {
      setUser(await api.login(email, password));
    } catch (cause: unknown) {
      const message = cause instanceof Error ? cause.message : 'Não foi possível entrar.';
      setError(message);
      throw new Error(message);
    }
  }

  async function signOut(): Promise<void> {
    await api.logout();
    setUser(null);
    setError(null);
  }

  async function register(email: string, name: string, password: string): Promise<void> {
    setError(null);
    try {
      setUser(await api.createAccount({ email, name, password }));
    } catch (cause: unknown) {
      const message = cause instanceof Error ? cause.message : 'Não foi possível criar a conta.';
      setError(message);
      throw new Error(message);
    }
  }

  return (
    <AuthContext.Provider value={{ user, pending, error, signIn, signOut, register, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider.');
  return value;
}
