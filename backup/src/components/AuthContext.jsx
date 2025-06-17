import { createContext, useState, useEffect, useContext } from 'react';
import authService from '../api/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (authService.isLoggedIn()) {
      const token = authService.getDecodedToken();
      let role = token?.role || token?.authorities?.[0];
      if (role?.startsWith('ROLE_')) {
        role = role.replace('ROLE_', '').toUpperCase();
      }
      setUserRole(role);
    }
    setIsReady(true);
  }, []);

  const login = async (email, password) => {
    await authService.login(email, password);
    const token = authService.getDecodedToken();
    let role = token?.role || token?.authorities?.[0];
    if (role?.startsWith('ROLE_')) {
      role = role.replace('ROLE_', '').toUpperCase();
    }
    setUserRole(role);
  };

  const logout = () => {
    authService.logout();
    setUserRole(null);
  };

  return (
    <AuthContext.Provider value={{ userRole, login, logout, isReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
