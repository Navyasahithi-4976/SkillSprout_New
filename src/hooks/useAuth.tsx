import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  grade?: number;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'student' | 'teacher') => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if we have a stored user
        const storedUser = localStorage.getItem('user');
        console.log('Stored user at startup:', storedUser);
        
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          console.log('Parsed user:', parsedUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } else {
          console.log('No stored user found');
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    // Uncomment to clear auth state for testing
    // localStorage.removeItem('user');
    
    checkAuth();
  }, []);

  // Login function that accepts email, password, and role
  const login = async (email: string, _password: string, role: 'student' | 'teacher'): Promise<void> => {
    return new Promise((resolve, reject) => {
      try {
        console.log('Login attempt with role:', role);
        // Mock user data - in a real app, this would come from your backend
        const mockUser: User = {
          id: `user-${Math.floor(Math.random() * 1000)}`,
          name: email.split('@')[0],
          email,
          role: role, // Use the provided role
          grade: role === 'student' ? 8 : undefined,
        };
        
        console.log('Setting user in auth context:', mockUser);
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('user', JSON.stringify(mockUser));
        console.log('User saved to localStorage');
        // Verify the saved user
        const savedUser = localStorage.getItem('user');
        console.log('User from localStorage:', savedUser ? JSON.parse(savedUser) : 'No user found');
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  };

  const logout = (): Promise<void> => {
    return new Promise((resolve) => {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('user');
      resolve();
    });
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated,
    isLoading,
  };

  // Using React.createElement to avoid JSX parsing issues
  return React.createElement(
    AuthContext.Provider,
    { value },
    children
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;
