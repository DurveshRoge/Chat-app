import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('auth');
      if (saved) {
        const parsed = JSON.parse(saved);
        setToken(parsed.token);
        setUser(parsed.user);
      }
      setLoading(false);
    })();
  }, []);

  const value = useMemo(() => ({
    token,
    user,
    loading,
    login: async (data) => {
      setToken(data.token);
      setUser(data.user);
      await AsyncStorage.setItem('auth', JSON.stringify(data));
    },
    logout: async () => {
      setToken(null);
      setUser(null);
      await AsyncStorage.removeItem('auth');
    }
  }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


