import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);
const VALID_EMAIL = 'eve.holt@reqres.in';
const VALID_PASSWORD = 'cityslicka';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setError(null);

    if (!email || !password) {
      const message = 'Please fill in all fields';
      setError(message);
      return { success: false, message };
    }

    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      const userToken = 'wanderlog-demo-token';
      localStorage.setItem('token', userToken);
      setToken(userToken);
      return { success: true };
    }

    const message = 'Invalid email or password';
    setError(message);
    return { success: false, message };
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);