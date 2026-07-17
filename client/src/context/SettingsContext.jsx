import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    // Get initial theme from cookies or matchMedia
    const cookies = document.cookie.split(';');
    const themeCookie = cookies.find(c => c.trim().startsWith('theme='));
    if (themeCookie) {
      return themeCookie.split('=')[1].trim();
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/settings');
      if (res.data.success) {
        setSettings(res.data.data);
        
        // Dynamically apply primary/secondary theme colors to documentElement
        if (res.data.data.themePrimaryColor) {
          document.documentElement.style.setProperty('--primary', res.data.data.themePrimaryColor);
          document.documentElement.style.setProperty('--primary-hover', res.data.data.themePrimaryColor + 'cc');
          document.documentElement.style.setProperty('--primary-glow', res.data.data.themePrimaryColor + '26');
        }
      }
    } catch (err) {
      console.error('Failed to fetch school settings from server:', err);
      setError('Could not connect to CMS settings database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // Sync theme to document body class and cookie
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.cookie = `theme=${theme}; path=/; max-age=31536000; SameSite=Lax`;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const openAdmissionModal = () => setIsAdmissionModalOpen(true);
  const closeAdmissionModal = () => setIsAdmissionModalOpen(false);

  return (
    <SettingsContext.Provider value={{ 
      settings, 
      loading, 
      error, 
      theme, 
      toggleTheme, 
      refreshSettings: fetchSettings,
      isAdmissionModalOpen,
      openAdmissionModal,
      closeAdmissionModal
    }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
