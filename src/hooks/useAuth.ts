import { useState, useEffect } from 'react';
import { storage } from '@/utils/storage';

export const useAuth = () => {
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = storage.getAuth();
    setUser(auth);
    setLoading(false);
  }, []);

  const login = (email: string, password: string): Promise<boolean> => {
    return new Promise((resolve) => {
      // Demo credentials
      if (email === 'admin@feedback.com' && password === 'admin123') {
        const userData = { email, name: 'Administrateur' };
        storage.setAuth(userData);
        setUser(userData);
        resolve(true);
      } else {
        resolve(false);
      }
    });
  };

  const logout = (): void => {
    storage.clearAuth();
    setUser(null);
  };

  return { user, loading, login, logout };
};

