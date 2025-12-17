import React, { createContext, useContext, useState, useEffect } from 'react';
import { customerAuth, CustomerUser } from '../lib/customerAuth';

interface AuthContextType {
  user: CustomerUser | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, mobile?: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const storedUser = localStorage.getItem('customerUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const customerUser = await customerAuth.login(email, password);
      
      if (customerUser) {
        setUser(customerUser);
        localStorage.setItem('customerUser', JSON.stringify(customerUser));
      } else {
        throw new Error('Login failed');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const signup = async (name: string, email: string, password: string, mobile?: string) => {
    try {
      const customerUser = await customerAuth.signup(name, email, password, mobile);
      setUser(customerUser);
      localStorage.setItem('customerUser', JSON.stringify(customerUser));
    } catch (error: any) {
      console.error('Signup failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('customerUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};