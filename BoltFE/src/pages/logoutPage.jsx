import { useEffect } from 'react';
import authService from '../api/authService';

const Logout = () => {
  useEffect(() => {
    authService.logout();
    window.location.href = '/login'; // refresh page
  }, []);

  return null;
};

export default Logout;