import React, { ReactNode } from 'react';
import Sidebar from '../Sidebar';
import AIAssistant from '../AIAssistant';
import Header from './Header';
import { useApp } from '../../context';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isSidebarOpen, closeSidebar, isAISidebarOpen } = useApp();

  return (
    <div className="min-h-screen bg-gray-50/50 flex overflow-hidden">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AIAssistant isOpen={isAISidebarOpen} />
        <Header />
        <main className="flex-1 overflow-y-auto pb-12">
          <div className="max-w-[1440px] mx-auto px-6 pt-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
