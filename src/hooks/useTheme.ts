import { useEffect } from 'react';
import { storage } from '@/utils/storage';

export const useTheme = () => {
  useEffect(() => {
    const theme = storage.getTheme();
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  const toggleTheme = (): void => {
    const currentTheme = storage.getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    storage.setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const setTheme = (theme: 'light' | 'dark'): void => {
    storage.setTheme(theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  };

  const getTheme = (): 'light' | 'dark' => {
    return storage.getTheme();
  };

  return { toggleTheme, setTheme, getTheme };
};

