import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('stylesense_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('stylesense_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const me = await authService.getCurrentUser();
          setUser(me);
          localStorage.setItem('stylesense_user', JSON.stringify(me));
        } catch (error) {
          console.error("Auth validation failed", error);
          logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    setToken(data.access_token);
    setUser(data.user);
    return data;
  };

  const register = async (userData) => {
    await authService.register(userData);
    return await login(userData.email, userData.password);
  };

  const googleLogin = async (idToken, email, name, picture) => {
    const data = await authService.googleLogin(idToken, email, name, picture);
    setToken(data.access_token);
    setUser(data.user);
    return data;
  };

  const forgotPassword = async (email) => {
    return await authService.forgotPassword(email);
  };

  const resetPassword = async (resetToken, newPassword) => {
    return await authService.resetPassword(resetToken, newPassword);
  };

  const updateProfile = async (profileData) => {
    const updated = await authService.updateProfile(profileData);
    setUser(updated);
    return updated;
  };

  const completeProfile = async (profileData) => {
    const updated = await authService.updateProfile({
      ...profileData,
      is_profile_completed: true
    });
    setUser(updated);
    return updated;
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      isAuthenticated: !!token && !!user,
      login,
      register,
      googleLogin,
      forgotPassword,
      resetPassword,
      updateProfile,
      completeProfile,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
