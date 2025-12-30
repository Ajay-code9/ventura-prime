import React, { createContext, useContext, useState } from 'react';
import { User } from '../types';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (email) => {
    // Simulate login
    setUser({
      id: 'VP-882391',
      firstName: 'Alex',
      lastName: 'Mercer',
      email,
      accountStatus: 'Active',
      kycStatus: 'Verified',
      balance: 14250.55,
      equity: 14450.20,
      margin: 1200.00,
      accountNumber: '20019482',
    });
  };

  const register = (details) => {
    // Simulate registration login
    setUser({
      id: 'VP-999999',
      firstName: details.firstName || 'New',
      lastName: details.lastName || 'User',
      email: details.email || 'user@example.com',
      accountStatus: 'Pending',
      kycStatus: 'Unverified',
      balance: 0.00,
      equity: 0.00,
      margin: 0.00,
      accountNumber: 'PENDING',
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
