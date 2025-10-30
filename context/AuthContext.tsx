
import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback } from 'react';
import { User } from '../types';
import { mockLogin, mockSignUp } from '../services/mockApi';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => Promise<boolean>;
  signup: (name: string, email: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an existing session
    try {
      const storedUser = localStorage.getItem('slot-swapper-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('slot-swapper-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await mockLogin(email);
      if (response) {
        setUser(response.user);
        localStorage.setItem('slot-swapper-user', JSON.stringify(response.user));
        localStorage.setItem('slot-swapper-token', response.token);
        return true;
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async (name: string, email: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await mockSignUp(name, email);
      if (response) {
        setUser(response.user);
        localStorage.setItem('slot-swapper-user', JSON.stringify(response.user));
        localStorage.setItem('slot-swapper-token', response.token);
        return true;
      }
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('slot-swapper-user');
    localStorage.removeItem('slot-swapper-token');
  }, []);

  if (loading && !user) {
    return <div className="flex items-center justify-center h-screen"><p>Loading...</p></div>;
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
