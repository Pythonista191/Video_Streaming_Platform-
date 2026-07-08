import { createContext, useContext, useMemo, useState } from 'react';

type AuthContextValue = {
  isAuthenticated: boolean;
  token: string | null;
  setAuthenticated: (value: boolean) => void;
  setToken: (value: string | null) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.localStorage.getItem('streamcm-auth-token');
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return Boolean(window.localStorage.getItem('streamcm-auth-token'));
  });

  const setAuthenticated = (value: boolean) => {
    setIsAuthenticated(value);
    if (!value) {
      window.localStorage.removeItem('streamcm-auth-token');
      setTokenState(null);
    }
  };

  const setToken = (value: string | null) => {
    setTokenState(value);

    if (typeof window === 'undefined') {
      return;
    }

    if (value) {
      window.localStorage.setItem('streamcm-auth-token', value);
      setIsAuthenticated(true);
      return;
    }

    window.localStorage.removeItem('streamcm-auth-token');
    setIsAuthenticated(false);
  };

  const value = useMemo(() => ({ isAuthenticated, token, setAuthenticated, setToken }), [isAuthenticated, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
