import { createContext, useEffect, useState, ReactNode } from 'react';
import { User, getProfileApi } from 'api/auth';
import Loader from 'ui-component/Loader';

export interface AuthContextType {
  isAuthenticated: boolean;
  isInitialized: boolean;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('serviceToken');
      if (token) {
        try {
          const userProfile = await getProfileApi();
          setUser(userProfile);
          setIsAuthenticated(true);
        } catch (error) {
          console.error(error);
          localStorage.removeItem('serviceToken');
        }
      }
      setIsInitialized(true);
    };
    init();
  }, []);

  const login = (token: string, userProfile: User) => {
    localStorage.setItem('serviceToken', token);
    setUser(userProfile);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('serviceToken');
    setUser(null);
    setIsAuthenticated(false);
  };

  if (!isInitialized) {
    return <Loader />;
  }

  return <AuthContext.Provider value={{ isAuthenticated, isInitialized, user, login, logout }}>{children}</AuthContext.Provider>;
};
