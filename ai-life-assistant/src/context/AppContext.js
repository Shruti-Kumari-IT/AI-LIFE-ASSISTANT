import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activePage, setActivePage] = useState('dashboard');
  const [apiKey, setApiKey] = useState('');
  const [showApiModal, setShowApiModal] = useState(false);
  const [userName, setUserName] = useState('Arjun');

  return (
    <AppContext.Provider value={{ activePage, setActivePage, apiKey, setApiKey, showApiModal, setShowApiModal, userName, setUserName }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
