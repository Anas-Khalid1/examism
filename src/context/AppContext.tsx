import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { View } from '../types';

interface AppState {
  isSidebarOpen: boolean;
  isAISidebarOpen: boolean;
  currentView: View;
  activeTab: string;
}

interface AppContextType extends AppState {
  // Sidebar actions
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;

  // AI sidebar actions
  openAISidebar: () => void;
  closeAISidebar: () => void;
  toggleAISidebar: () => void;

  // Navigation
  navigateTo: (view: View) => void;
  setActiveTab: (tab: string) => void;

  // User info (mock)
  user: {
    name: string;
    role: string;
    avatar: string;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAISidebarOpen, setIsAISidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [activeTab, setActiveTab] = useState('Pearson PTE');

  const openSidebar = useCallback(() => setIsSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setIsSidebarOpen(false), []);
  const toggleSidebar = useCallback(() => setIsSidebarOpen(prev => !prev), []);

  const openAISidebar = useCallback(() => setIsAISidebarOpen(true), []);
  const closeAISidebar = useCallback(() => setIsAISidebarOpen(false), []);
  const toggleAISidebar = useCallback(() => setIsAISidebarOpen(prev => !prev), []);

  const navigateTo = useCallback((view: View) => {
    setCurrentView(view);
  }, []);

  const user = {
    name: 'User XYZ',
    role: 'Admin',
    avatar: 'https://picsum.photos/80/80?seed=dash',
  };

  return (
    <AppContext.Provider
      value={{
        isSidebarOpen,
        isAISidebarOpen,
        currentView,
        activeTab,
        openSidebar,
        closeSidebar,
        toggleSidebar,
        openAISidebar,
        closeAISidebar,
        toggleAISidebar,
        navigateTo,
        setActiveTab,
        user,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
