import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import getUrl from './config/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (userData) => {
    console.log('-----------------user data----------------', userData);
    const response = await axios.post(
      getUrl('user'),
      { ...userData }
    );

    userData.lastLogin = response?.data?.lastLogin;
    userData.exchanges = response?.data?.exchanges || [];

    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};