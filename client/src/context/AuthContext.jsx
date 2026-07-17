import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/auth/verify', { withCredentials: true });
      if (res.data.success) {
        setAdmin(res.data.admin);
      } else {
        setAdmin(null);
      }
    } catch (err) {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password, rememberMe) => {
    try {
      const res = await axios.post('/api/auth/login', { username, password, rememberMe }, { withCredentials: true });
      if (res.data.success) {
        setAdmin(res.data.admin);
        return { success: true };
      }
      return { success: false, message: res.data.message || 'Login failed' };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'Server connection error. Please verify backend status.' 
      };
    }
  };

  const logout = async () => {
    try {
      const res = await axios.post('/api/auth/logout', {}, { withCredentials: true });
      if (res.data.success) {
        setAdmin(null);
        return { success: true };
      }
      return { success: false, message: 'Logout rejected' };
    } catch (err) {
      return { success: false, message: 'Connection error during logout' };
    }
  };

  const updateCredentials = async (username, password) => {
    try {
      const data = { username };
      if (password) data.password = password;
      
      const res = await axios.put('/api/auth/settings', data, { withCredentials: true });
      if (res.data.success) {
        setAdmin(res.data.admin);
        return { success: true };
      }
      return { success: false, message: res.data.message || 'Operation failed' };
    } catch (err) {
      return { 
        success: false, 
        message: err.response?.data?.message || 'Connection error updating credentials' 
      };
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, updateCredentials, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
